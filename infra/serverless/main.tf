terraform {
  required_version = "~> 1.16.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "nuraprep"
      Environment = "portfolio"
      ManagedBy   = "Terraform"
      CostProfile = "scale-to-zero"
      Repository  = "Ishan-Wakade/nuraprep"
    }
  }
}

data "aws_caller_identity" "current" {}
data "aws_partition" "current" {}

locals {
  name                  = "nuraprep-portfolio"
  runtime_parameter_arn = "arn:${data.aws_partition.current.partition}:ssm:${var.aws_region}:${data.aws_caller_identity.current.account_id}:parameter${var.runtime_parameter_name}"
}

resource "terraform_data" "guardrails" {
  lifecycle {
    precondition {
      condition     = !var.cloudfront_enabled || var.deployment_enabled
      error_message = "CloudFront requires deployment_enabled."
    }

    precondition {
      condition     = !var.maintenance_schedule_enabled || (var.deployment_enabled && var.maintenance_image_uri != null)
      error_message = "Scheduled maintenance requires deployment_enabled and a digest-pinned maintenance_image_uri."
    }

    precondition {
      condition     = !var.deployment_enabled || var.app_image_uri != null
      error_message = "deployment_enabled requires a digest-pinned app_image_uri."
    }

    precondition {
      condition     = var.monthly_budget_usd <= 5
      error_message = "The scale-to-zero portfolio stack refuses a monthly budget above $5."
    }
  }
}

resource "aws_ecr_repository" "app" {
  name                 = "${local.name}-app"
  image_tag_mutability = "IMMUTABLE"

  encryption_configuration {
    encryption_type = "AES256"
  }

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecr_lifecycle_policy" "app" {
  repository = aws_ecr_repository.app.name
  policy = jsonencode({
    rules = [
      {
        rulePriority = 1
        description  = "Retain only the configured number of newest release images"
        selection = {
          tagStatus   = "any"
          countType   = "imageCountMoreThan"
          countNumber = var.ecr_max_image_count
        }
        action = { type = "expire" }
      }
    ]
  })
}

resource "aws_iam_role" "app" {
  count = var.deployment_enabled ? 1 : 0
  name  = "${local.name}-lambda"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy" "app" {
  count = var.deployment_enabled ? 1 : 0
  name  = "runtime-and-logs"
  role  = aws_iam_role.app[0].id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "ReadOnlyExactRuntimeParameter"
        Effect   = "Allow"
        Action   = ["ssm:GetParameter"]
        Resource = local.runtime_parameter_arn
      },
      {
        Sid      = "WriteOwnLogs"
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.app[0].arn}:*"
      }
    ]
  })
}

resource "aws_cloudwatch_log_group" "app" {
  count             = var.deployment_enabled ? 1 : 0
  name              = "/aws/lambda/${local.name}"
  retention_in_days = 7
}

resource "aws_lambda_function" "app" {
  count         = var.deployment_enabled ? 1 : 0
  function_name = local.name
  package_type  = "Image"
  image_uri     = var.app_image_uri
  role          = aws_iam_role.app[0].arn
  architectures = ["x86_64"]
  memory_size   = 1024
  timeout       = 30

  # New Free plan accounts can have a regional concurrency quota of 10 and
  # AWS requires all 10 executions to remain unreserved. A null value keeps
  # provisioned concurrency disabled and lets that account-wide quota remain
  # the hard ceiling. Operators with a larger quota may opt into a lower,
  # explicit per-function reservation through reserved_concurrency.
  reserved_concurrent_executions = var.reserved_concurrency

  environment {
    variables = {
      NURAPREP_RUNTIME_PARAMETER                   = var.runtime_parameter_name
      AWS_LWA_READINESS_CHECK_PATH                 = "/icon.svg"
      AWS_LWA_READINESS_CHECK_MIN_UNHEALTHY_STATUS = "400"
    }
  }

  depends_on = [
    aws_cloudwatch_log_group.app,
    aws_iam_role_policy.app,
    terraform_data.guardrails,
  ]
}

resource "aws_lambda_function_url" "app" {
  count              = var.deployment_enabled ? 1 : 0
  function_name      = aws_lambda_function.app[0].function_name
  authorization_type = "NONE"
  invoke_mode        = "BUFFERED"
}

resource "aws_cloudwatch_metric_alarm" "errors" {
  count               = var.deployment_enabled ? 1 : 0
  alarm_name          = "${local.name}-errors"
  alarm_description   = "The scale-to-zero NuraPrep Lambda returned an error."
  comparison_operator = "GreaterThanOrEqualToThreshold"
  evaluation_periods  = 1
  threshold           = 1
  metric_name         = "Errors"
  namespace           = "AWS/Lambda"
  period              = 300
  statistic           = "Sum"
  treat_missing_data  = "notBreaching"

  dimensions = {
    FunctionName = aws_lambda_function.app[0].function_name
  }
}

resource "aws_budgets_budget" "monthly" {
  count        = var.alert_email == null ? 0 : 1
  name         = "${local.name}-monthly"
  budget_type  = "COST"
  limit_amount = tostring(var.monthly_budget_usd)
  limit_unit   = "USD"
  time_unit    = "MONTHLY"

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "FORECASTED"
    subscriber_email_addresses = [var.alert_email]
  }
}

output "ecr_repository_url" {
  description = "Push the Lambda application image to this repository."
  value       = aws_ecr_repository.app.repository_url
}

output "application_url" {
  description = "Generated public HTTPS URL; null until deployment_enabled is true."
  value       = try(aws_lambda_function_url.app[0].function_url, null)
}

output "runtime_parameter_name" {
  description = "Create this exact SecureString outside Terraform so no secret enters state."
  value       = var.runtime_parameter_name
}

locals {
  all_methods            = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
  caching_disabled       = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
  all_viewer_except_host = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
}

# Lambda needs its origin Host, but Next.js checks Server Action origins
# against the viewer host. Overwrite any client-supplied forwarded value.
resource "aws_cloudfront_function" "viewer_host" {
  count   = var.cloudfront_enabled && var.deployment_enabled ? 1 : 0
  name    = "${local.name}-viewer-host"
  runtime = "cloudfront-js-2.0"
  publish = true
  code    = <<-JS
    function handler(event) {
      var request = event.request;
      request.headers['x-forwarded-host'] = { value: request.headers.host.value };
      return request;
    }
  JS
}

resource "aws_cloudfront_distribution" "app" {
  count        = var.cloudfront_enabled && var.deployment_enabled ? 1 : 0
  enabled      = true
  price_class  = "PriceClass_100"
  http_version = "http2and3"

  origin {
    origin_id   = local.name
    domain_name = trimsuffix(replace(aws_lambda_function_url.app[0].function_url, "https://", ""), "/")

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    target_origin_id         = local.name
    viewer_protocol_policy   = "redirect-to-https"
    allowed_methods          = local.all_methods
    cached_methods           = ["GET", "HEAD"]
    cache_policy_id          = local.caching_disabled
    origin_request_policy_id = local.all_viewer_except_host

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.viewer_host[0].arn
    }
  }

  ordered_cache_behavior {
    path_pattern             = "/api/*"
    target_origin_id         = local.name
    viewer_protocol_policy   = "redirect-to-https"
    allowed_methods          = local.all_methods
    cached_methods           = ["GET", "HEAD"]
    cache_policy_id          = local.caching_disabled
    origin_request_policy_id = local.all_viewer_except_host

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.viewer_host[0].arn
    }
  }

  dynamic "ordered_cache_behavior" {
    for_each = ["/_next/static/*", "/icon.svg"]
    content {
      path_pattern           = ordered_cache_behavior.value
      target_origin_id       = local.name
      viewer_protocol_policy = "redirect-to-https"
      allowed_methods        = ["GET", "HEAD"]
      cached_methods         = ["GET", "HEAD"]
      cache_policy_id        = "658327ea-f89d-4fab-a63d-7e88639e58f6"
      compress               = true
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}

output "cloudfront_url" {
  value = var.cloudfront_enabled && var.deployment_enabled ? "https://${aws_cloudfront_distribution.app[0].domain_name}" : null
}
