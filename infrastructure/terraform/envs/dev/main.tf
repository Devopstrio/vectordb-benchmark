module "benchmark_networking" {
  source = "./modules/networking"

  vpc_cidr = "10.20.0.0/16"
}

module "ai_compute_cluster" {
  source = "./modules/compute"

  instance_type = "g4dn.2xlarge"
  node_count    = 2
}

module "vector_storage" {
  source = "./modules/storage"

  storage_type = "gp3"
  iops         = 3000
}

resource "kubernetes_namespace" "ai_bench" {
  metadata {
    name = "vectordb-benchmark"
  }
}

resource "aws_prometheus_workspace" "vector_metrics" {
  alias = "vectordb-performance-metrics"
}

resource "aws_grafana_workspace" "ai_dashboard" {
  name                     = "ai-benchmark-viz"
  account_access_type      = "CURRENT_ACCOUNT"
  authentication_providers = ["AWS_SSO"]
  permission_type          = "CUSTOMER_MANAGED"
}
