# CloudFront only accepts certificates from us-east-1, the region of this project.
resource "aws_acm_certificate" "site" {
  domain_name               = "mzmiguel.com"
  subject_alternative_names = ["www.mzmiguel.com"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

# CloudFront waits for this: a certificate only works after AWS validates it.
resource "aws_acm_certificate_validation" "site" {
  certificate_arn = aws_acm_certificate.site.arn
}

output "certificate_records" {
  description = "DNS records that prove the domain is mine. Keep them in Porkbun, because AWS checks them to renew the certificate."
  value = [
    for option in aws_acm_certificate.site.domain_validation_options : {
      type  = option.resource_record_type
      host  = option.resource_record_name
      value = option.resource_record_value
    }
  ]
}
