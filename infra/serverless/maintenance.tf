locals {
  maintenance_name = "${local.name}-maintenance"
}

# Create the repository with the app so an image can be pushed before the
# maintenance function and schedule are enabled.
resource "aws_ecr_repository" "maintenance" {
  count                = var.deployment_enabled ? 1 : 0
  name                 = local.maintenance_name
  image_tag_mutability = "IMMUTABLE"

  encryption_configuration {
    encryption_type = "AES256"
  }

  image_scanning_configuration {
    scan_on_push = true
  }
}

resource "aws_ecr_lifecycle_policy" "maintenance" {
  count      = var.deployment_enabled ? 1 : 0
  repository = aws_ecr_repository.maintenance[0].name
  policy = jsonencode({
    rules = [{
      rulePriority = 1
      description  = "Retain only the configured number of newest release images"
      selection = {
        tagStatus   = "any"
        countType   = "imageCountMoreThan"
        countNumber = var.ecr_max_image_count
      }
      action = { type = "expire" }
    }]
  })
}

resource "aws_cloudwatch_log_group" "maintenance" {
  count             = var.maintenance_schedule_enabled ? 1 : 0
  name              = "/aws/lambda/${local.maintenance_name}"
  retention_in_days = 7
}

resource "aws_iam_role" "maintenance" {
  count = var.maintenance_schedule_enabled ? 1 : 0
  name  = "${local.maintenance_name}-lambda"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy" "maintenance" {
  count = var.maintenance_schedule_enabled ? 1 : 0
  name  = "runtime-and-logs"
  role  = aws_iam_role.maintenance[0].id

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
        Resource = "${aws_cloudwatch_log_group.maintenance[0].arn}:*"
      }
    ]
  })
}

resource "aws_lambda_function" "maintenance" {
  count         = var.maintenance_schedule_enabled ? 1 : 0
  function_name = local.maintenance_name
  package_type  = "Image"
  image_uri     = var.maintenance_image_uri
  role          = aws_iam_role.maintenance[0].arn
  architectures = ["x86_64"]
  memory_size   = 256
  timeout       = 60

  reserved_concurrent_executions = var.reserved_concurrency

  environment {
    variables = {
      NURAPREP_RUNTIME_PARAMETER = var.runtime_parameter_name
    }
  }

  depends_on = [
    aws_iam_role_policy.maintenance,
    terraform_data.guardrails,
  ]
}

resource "aws_scheduler_schedule_group" "maintenance" {
  count = var.maintenance_schedule_enabled ? 1 : 0
  name  = local.maintenance_name
}

resource "aws_iam_role" "maintenance_scheduler" {
  count = var.maintenance_schedule_enabled ? 1 : 0
  name  = "${local.maintenance_name}-scheduler"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "scheduler.amazonaws.com" }
      Action    = "sts:AssumeRole"
      Condition = {
        StringEquals = {
          "aws:SourceAccount" = data.aws_caller_identity.current.account_id
          "aws:SourceArn"     = aws_scheduler_schedule_group.maintenance[0].arn
        }
      }
    }]
  })
}

resource "aws_iam_role_policy" "maintenance_scheduler" {
  count = var.maintenance_schedule_enabled ? 1 : 0
  name  = "invoke-maintenance"
  role  = aws_iam_role.maintenance_scheduler[0].id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = "lambda:InvokeFunction"
      Resource = aws_lambda_function.maintenance[0].arn
    }]
  })
}

resource "aws_scheduler_schedule" "maintenance" {
  count               = var.maintenance_schedule_enabled ? 1 : 0
  name                = local.maintenance_name
  group_name          = aws_scheduler_schedule_group.maintenance[0].name
  schedule_expression = "rate(15 minutes)"

  flexible_time_window {
    mode = "OFF"
  }

  target {
    arn      = aws_lambda_function.maintenance[0].arn
    role_arn = aws_iam_role.maintenance_scheduler[0].arn

    retry_policy {
      maximum_event_age_in_seconds = 900
      maximum_retry_attempts       = 0
    }
  }

  depends_on = [aws_iam_role_policy.maintenance_scheduler]
}

output "maintenance_ecr_repository_url" {
  description = "Push the SSM-compatible maintenance image to this repository after enabling the app deployment."
  value       = try(aws_ecr_repository.maintenance[0].repository_url, null)
}
