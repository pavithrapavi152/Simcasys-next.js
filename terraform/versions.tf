terraform {
  required_version = ">= 1.6.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }

  # Remote state prevents duplicate resource creation across local & CI/CD runs.
  # Pass values via -backend-config flags or a backend.hcl file during `terraform init`.
  backend "azurerm" {}
}

provider "azurerm" {
  features {}
}
