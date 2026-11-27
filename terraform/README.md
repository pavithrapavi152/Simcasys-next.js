# Simcasys Web — Azure Infrastructure (Terraform)

This Terraform configuration provisions:
- **Azure Container Registry (ACR)** for the Next.js Docker image
- **Azure Container Apps** + Log Analytics Environment with `/api/health` probes
- **Azure Blob Storage** with two containers:
  - `images` (`blob` public read for CMS blog images)
  - `resumes` (`private` access for candidate PDF resumes, served only via authenticated `/api/resumes/[id]/download`)
- **Azure SQL Server & Free-Tier Database** (`GP_S_Gen5_2` serverless with `free_limit_enabled = true` and `AutoPause`)

## Preventing Duplicate Resources (Remote State)

Terraform stores state in an Azure Storage Account (`backend "azurerm" {}` in `versions.tf`). Because state is shared between local runs and GitHub Actions, running `terraform apply` **updates existing resources in-place** instead of creating duplicates.

### 1. One-Time Remote State Bootstrap
Create a small storage account & container to hold `simcasys.tfstate`:
```bash
az group create -n rg-simcasys-tfstate -l centralindia
az storage account create -n simcasystfstate01 -g rg-simcasys-tfstate -l centralindia --sku Standard_LRS
az storage container create -n tfstate --account-name simcasystfstate01
```

### 2. Initialize & Apply
```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your passwords/secrets

terraform init \
  -backend-config="resource_group_name=rg-simcasys-tfstate" \
  -backend-config="storage_account_name=simcasystfstate01" \
  -backend-config="container_name=tfstate" \
  -backend-config="key=simcasys.tfstate"

terraform apply
```

### 3. If You Already Created Resources Manually
Import them into state before running `terraform apply` so Terraform adopts them instead of failing or duplicating:
```bash
terraform import azurerm_resource_group.main /subscriptions/<SUB_ID>/resourceGroups/rg-simcasys-prod
terraform import azurerm_container_registry.acr /subscriptions/<SUB_ID>/resourceGroups/rg-simcasys-prod/providers/Microsoft.ContainerRegistry/registries/simcasysprodacr
```

### 4. Push Prisma Schema to Azure SQL
```bash
npx prisma db push
```
