<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="150" alt="Vector Logo" />

<h1>Vector DB Benchmark</h1>

<p><strong>The Strategic Foundation for Enterprise Vector Database Performance Evaluation, Accuracy Profiling, and AI Infrastructure Cost Optimization using Infrastructure as Code.</strong></p>

[![Standard: AI-Infra-Excellence](https://img.shields.io/badge/Standard-AI--Infra--Excellence-blue.svg?style=for-the-badge&labelColor=000000)]()
[![Status: Production--Ready](https://img.shields.io/badge/Status-Production--Ready-emerald.svg?style=for-the-badge&labelColor=000000)]()
[![Focus: Vector--Database--Benchmarking](https://img.shields.io/badge/Focus-Vector--Database--Benchmarking-indigo.svg?style=for-the-badge&labelColor=000000)]()

<br/>

> **"Scale is the ultimate benchmark for AI."** 
> The **Vector DB Benchmark (Vector-Bench)** is an institutional-grade platform designed to provide a secure, measurable, and highly automated foundation for evaluating AI search infrastructure. It orchestrates the entire benchmarking lifecycle—from synthetic data generation to high-dimensional indexing and real-time latency profiling.

</div>

---

## 🏛️ Executive Summary

AI workloads are increasingly dependent on vector databases; however, a lack of visibility into search performance and infrastructure cost is a primary architectural risk. Organizations often fail to scale AI applications because of fragmented benchmarking standards and an inability to model TCO with operational precision.

This platform provides the **AI Performance Intelligence Plane**. It implements a complete **Enterprise Vector Benchmarking Framework**, enabling data teams to validate latency (p99), recall accuracy, and cost-efficiency as primary architectural pillars. By treating benchmarking as code, we ensure that every AI stack is continuously optimized for strategic performance.

---

## 📐 Principal Architecture: AI Performance Intelligence Plane

This reference architecture illustrates the end-to-end benchmarking flow, from dataset orchestration to high-fidelity metric visualization in a multi-cloud AI environment.

```mermaid
graph LR
    %% Subgraph Definitions
    subgraph Identity["Identity & Security"]
        direction TB
        IDP[Microsoft Entra ID / AWS IAM]
        RBAC[Fine-grained Experiment Control]
        Vault[HashiCorp Vault / Key Vault]
    end

    subgraph DataOrchestration["Dataset Orchestration Layer"]
        direction TB
        Gen[Synthetic Vector Generator]
        HF[Hugging Face / S3 Loader]
        Clean[Data Normalization Engine]
    end

    subgraph IntelligencePlane["Benchmark Intelligence Plane (Hub)"]
        direction TB
        API[FastAPI Benchmark Gateway]
        Engine[recall & Latency Profiler]
        CostEngine[Infrastructure Cost Modeler]
        DB[(Postgres: Experiment State)]
        Cache[(Redis: Real-time Metrics)]
    end

    subgraph WorkerLayer["Distributed Benchmark Runners"]
        direction TB
        K8s[EKS / AKS GPU Clusters]
        Runner[Vector Search Runner]
        Profiler[P99 Latency Tailing]
    end

    subgraph TargetDBs["Target Vector Database Layer"]
        direction TB
        Milvus[Milvus / Qdrant Clusters]
        Pinecone[Pinecone / Weaviate]
        Chroma[Chroma / PGVector]
    end

    subgraph DevOps["DevOps & AI Infrastructure"]
        direction TB
        GH[GitHub Actions Pipelines]
        TF[Terraform AI Modules]
        Helm[Helm Chart Registry]
    end

    subgraph Observability["Performance Observability"]
        direction TB
        Prom[Prometheus / OpenTelemetry]
        Grafana[Grafana AI Dashboards]
        Audit[Immutable Experiment Logs]
    end

    %% Flow Arrows
    Users((ML Engineers)) -->|HTTPS/TLS| API
    API -->|1. Define Experiment| Gen
    Gen -->|2. Stream Vectors| Runner
    Runner -->|3. Query| TargetDBs
    TargetDBs -->|4. Results| Runner
    Runner -->|5. Metrics| Cache
    Cache -->|6. Store| DB
    
    API -->|7. Analyze| CostEngine
    GH -->|8. Provision Infra| TF
    TF -->|9. Deploy DBs| TargetDBs
    
    TargetDBs -->|Telemetery| Prom
    Prom -->|Visualize| Grafana
    Grafana -->|Audit Trail| Audit

    %% Styling
    classDef identity fill:#e1f5fe,stroke:#01579b,stroke-width:2px;
    classDef data fill:#f5f5f5,stroke:#616161,stroke-width:2px;
    classDef intel fill:#ede7f6,stroke:#311b92,stroke-width:2px;
    classDef worker fill:#fff3e0,stroke:#e65100,stroke-width:2px;
    classDef target fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px;
    classDef devops fill:#fffde7,stroke:#f57f17,stroke-width:2px;
    classDef ops fill:#fce4ec,stroke:#880e4f,stroke-width:2px;

    class Identity identity;
    class DataOrchestration data;
    class IntelligencePlane intel;
    class WorkerLayer worker;
    class TargetDBs target;
    class DevOps devops;
    class Observability ops;
```

---

## 🏛️ Core Platform Pillars

1.  **Synthetic Data Engine**: High-performance generation of high-dimensional vector datasets with configurable distributions (Normal, Zipfian) and scales (1M to 1B+ vectors).
2.  **Indexing Profiler Hub**: Carrier-grade engine for evaluating build time, memory footprint, and index size for HNSW, IVF, and Flat indices.
3.  **Latency & Throughput Monitor**: Real-time measurement of p95/p99 search latency and Queries-Per-Second (QPS) under varying concurrency levels.
4.  **Recall & Accuracy Validator**: Intelligent validation of search accuracy (k-NN recall) against brute-force ground truths for mission-critical RAG applications.
5.  **Infrastructure Cost Modeler**: Advanced orchestration of compute, storage, and throughput costs across different cloud providers.
6.  **Unified Experiment Dashboard**: Deep observability into benchmark history, comparative performance matrices, and cost-efficiency scoring.

---

## 🔄 Detailed Benchmarking Flows

### 1. The Benchmark-as-Code Lifecycle
The lifecycle from experiment configuration to actionable AI performance intelligence.

```mermaid
graph TD
    subgraph Config["1. Define"]
        Spec[Experiment Spec] --> Env[Infra Provisioning]
    end

    subgraph Data["2. Prepare"]
        VectorGen[Vector Generation] --> IndexBuild[Target DB Indexing]
    end

    subgraph Run["3. Execute"]
        LoadGen[Query Load Generation] --> Metrics[p99 Latency Tailing]
    end

    subgraph Report["4. Analyze"]
        Recall[Recall Validation] --> ROI[Cost-Efficiency Scoring]
    end

    Env --> VectorGen
    IndexBuild --> LoadGen
    Metrics --> Recall
```

### 2. Cost-Performance Tradeoff Framework
The architectural logic for selecting the optimal Vector DB configuration.

```mermaid
graph LR
    subgraph Input["Requirements"]
        Latency[Latency Goal]
        Accuracy[Recall Goal]
        Budget[Budget Constraint]
    end

    subgraph Evaluator["Vector-Bench Engine"]
        Match{Evaluation}
    end

    subgraph Result["Recommendation"]
        HNSW[HNSW: High Performance]
        IVF[IVF: Balanced Scale]
        Disk[DiskANN: Low Cost]
    end

    Latency --> Match
    Accuracy --> Match
    Budget --> Match
    Match -->|Fastest| HNSW
    Match -->|Scalable| IVF
    Match -->|Economic| Disk
```

---

## 🛠️ Technical Stack & Implementation

### Platform Engine & APIs
*   **Framework**: Python 3.11+ / FastAPI.
*   **Vector Engine**: High-performance evaluation of vector search latency and recall using NumPy and specialized graph traversals.
*   **Data Generation**: Multi-threaded synthetic vector generation for high-dimensional evaluation.
*   **Cost Engine**: Intelligent estimation of infrastructure costs based on resource usage.
*   **State Management**: PostgreSQL (Metadata) and Redis (Real-time Result Cache).

### Performance Dashboard
*   **Framework**: React 18 / Vite.
*   **Visualization**: Recharts for latency trends, recall heatmaps, and cost-efficiency scoring.
*   **Theme**: Violet / Cyan (Modern AI & Data aesthetic).

### Infrastructure
*   **Runtime**: AWS EKS (Kubernetes) with support for NVIDIA GPU clusters.
*   **Deployment**: Helm charts for benchmark runners and API services.
*   **IaC**: Modular Terraform for AI infrastructure provisioning.

---

## 🏗️ IaC Mapping (Module Structure)

| Module | Purpose | Real Services |
| :--- | :--- | :--- |
| **`infrastructure/ai-hub`** | The Benchmark Control Plane | EKS, PostgreSQL, Redis |
| **`infrastructure/datasets`** | High-throughput data storage | S3, EBS (High IOPS) |
| **`infrastructure/target-dbs`** | Target databases for evaluation | Milvus, Qdrant, Pinecone |
| **`infrastructure/monitoring`** | Performance observability | Prometheus, Grafana |

---

## 🚀 Deployment Guide

### Local Principal Environment
```bash
# Clone the repository
git clone https://github.com/devopstrio/vectordb-benchmark.git
cd vectordb-benchmark

# Configure environment
cp .env.example .env

# Launch the Benchmark stack
make up

# Generate vector datasets
make generate

# Run the performance suite
make benchmark
```

Access the AI Performance Dashboard at `http://localhost:3000`.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <p>© 2026 Devopstrio. All rights reserved.</p>
</div>
