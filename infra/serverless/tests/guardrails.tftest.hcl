mock_provider "aws" {}

run "bootstrap_creates_only_repository" {
  command = plan

  assert {
    condition     = var.ecr_max_image_count == 1 && jsondecode(aws_ecr_lifecycle_policy.app.policy).rules[0].selection.countNumber == 1
    error_message = "Retain only the newest image by default."
  }

  assert {
    condition     = output.cloudfront_url == null && length(aws_ecr_repository.maintenance) == 0 && length(aws_scheduler_schedule.maintenance) == 0
    error_message = "Optional services must remain disabled during bootstrap."
  }

  assert {
    condition     = length(aws_lambda_function.app) == 0
    error_message = "The bootstrap plan must not create a Lambda before an image is supplied."
  }

  assert {
    condition     = aws_ecr_repository.app.image_tag_mutability == "IMMUTABLE"
    error_message = "Release image tags must be immutable."
  }
}

run "public_runtime_is_bounded" {
  command = plan

  variables {
    deployment_enabled = true
    app_image_uri      = "123456789012.dkr.ecr.us-east-1.amazonaws.com/nuraprep-portfolio-app@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
  }

  assert {
    condition     = aws_lambda_function.app[0].reserved_concurrent_executions == null
    error_message = "The Free plan deployment must not request reserved or provisioned concurrency."
  }

  assert {
    condition     = var.reserved_concurrency == null
    error_message = "The default must preserve the new-account regional concurrency ceiling."
  }

  assert {
    condition     = aws_lambda_function_url.app[0].authorization_type == "NONE"
    error_message = "The portfolio endpoint must be intentionally public."
  }

  assert {
    condition     = aws_lambda_function.app[0].environment[0].variables.NURAPREP_RUNTIME_PARAMETER == "/nuraprep/portfolio/runtime"
    error_message = "The application must receive only the configured runtime parameter name."
  }

  assert {
    condition     = aws_lambda_function.app[0].environment[0].variables.AWS_LWA_READINESS_CHECK_PATH == "/icon.svg"
    error_message = "Lambda startup readiness must not depend on a sleeping database."
  }
}

run "optional_services" {
  command = plan

  variables {
    deployment_enabled           = true
    app_image_uri                = "123456789012.dkr.ecr.us-east-1.amazonaws.com/nuraprep-portfolio-app@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    cloudfront_enabled           = true
    maintenance_schedule_enabled = true
    maintenance_image_uri        = "123456789012.dkr.ecr.us-east-1.amazonaws.com/nuraprep-portfolio-maintenance@sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }

  assert {
    condition = (
      aws_cloudfront_distribution.app[0].price_class == "PriceClass_100" &&
      aws_cloudfront_distribution.app[0].default_cache_behavior[0].viewer_protocol_policy == "redirect-to-https" &&
      aws_cloudfront_distribution.app[0].default_cache_behavior[0].cache_policy_id == "4135ea2d-6df8-44a3-9df3-4b5a84be39ad" &&
      aws_cloudfront_distribution.app[0].ordered_cache_behavior[0].path_pattern == "/api/*" &&
      aws_cloudfront_distribution.app[0].ordered_cache_behavior[0].cache_policy_id == "4135ea2d-6df8-44a3-9df3-4b5a84be39ad" &&
      aws_cloudfront_distribution.app[0].ordered_cache_behavior[0].origin_request_policy_id == "b689b0a8-53d0-40ab-baf2-68738e2966ac"
    )
    error_message = "CloudFront must redirect to HTTPS, disable dynamic caching and forward API requests without the viewer Host."
  }

  assert {
    condition = (
      aws_lambda_function.maintenance[0].reserved_concurrent_executions == null &&
      aws_lambda_function.maintenance[0].environment[0].variables.NURAPREP_RUNTIME_PARAMETER == var.runtime_parameter_name &&
      aws_scheduler_schedule.maintenance[0].schedule_expression == "rate(15 minutes)" &&
      aws_scheduler_schedule.maintenance[0].flexible_time_window[0].mode == "OFF"
    )
    error_message = "Maintenance must use the shared parameter, no reservation and a fixed 15-minute schedule."
  }
}

run "reject_cloudfront_without_app" {
  command = plan
  variables {
    cloudfront_enabled = true
  }
  expect_failures = [terraform_data.guardrails]
}

run "reject_schedule_without_image" {
  command = plan
  variables {
    deployment_enabled           = true
    app_image_uri                = "123456789012.dkr.ecr.us-east-1.amazonaws.com/nuraprep-portfolio-app@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    maintenance_schedule_enabled = true
  }
  expect_failures = [terraform_data.guardrails]
}

run "reject_fractional_retention" {
  command = plan
  variables {
    ecr_max_image_count = 1.5
  }
  expect_failures = [var.ecr_max_image_count]
}
