variable "project_name" {
  description = "Short lowercase prefix used for Azure resources"
  type        = string
  default     = "simcasys"
}

variable "environment" {
  description = "Deployment environment (e.g., dev, staging, prod)"
  type        = string
  default     = "prod"
}

variable "location" {
  description = "Azure region"
  type        = string
  default     = "centralindia"
}

variable "image_tag" {
  description = "Container image tag in ACR"
  type        = string
  default     = "latest"
}

variable "sql_admin_username" {
  description = "Azure SQL administrator login"
  type        = string
  default     = "simcasysadmin"
}

variable "sql_admin_password" {
  description = "Azure SQL administrator password"
  type        = string
  sensitive   = true
}

variable "jwt_secret" {
  description = "Secret key for signing admin session cookies"
  type        = string
  sensitive   = true
}

variable "admin_registration_secret" {
  description = "Secret required to register new admin accounts"
  type        = string
  sensitive   = true
}

