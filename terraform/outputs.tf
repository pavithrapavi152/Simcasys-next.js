output "resource_group_name" {
  value = azurerm_resource_group.main.name
}

output "acr_login_server" {
  value = azurerm_container_registry.acr.login_server
}

output "container_app_url" {
  value = "https://${azurerm_container_app.web.ingress[0].fqdn}"
}

output "storage_account_name" {
  value = azurerm_storage_account.storage.name
}

output "sql_server_fqdn" {
  value = azurerm_mssql_server.sql.fully_qualified_domain_name
}

