from fastapi import FastAPI, Body, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from core.benchmarking.engine import VectorEngine, BenchmarkEngine
import numpy as np

app = FastAPI(title="Vector DB Benchmark API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

vector_engine = VectorEngine(dimensions=1536) # Default to OpenAI embedding dims
benchmark_engine = BenchmarkEngine(vector_engine)

@app.get("/health")
def health():
    return {"status": "ok", "service": "vectordb-benchmark"}

@app.post("/data/generate")
def generate_data(data: dict = Body(...)):
    num_vectors = data.get("num_vectors", 1000)
    count = vector_engine.generate_dataset(num_vectors)
    return {"status": "GENERATED", "count": count, "dimensions": vector_engine.dimensions}

@app.post("/query")
def run_query(data: dict = Body(...)):
    k = data.get("k", 5)
    query_vec = np.random.randn(vector_engine.dimensions).astype('float32')
    results, latency = vector_engine.brute_force_search(query_vec, k=k)
    return {"results": results, "latency_ms": latency * 1000}

@app.get("/benchmark")
def get_benchmark_report():
    metrics = benchmark_engine.run_latency_test(num_queries=50)
    cost = benchmark_engine.estimate_cost(num_vectors=len(vector_engine.ids))
    return {
        "performance": metrics,
        "infrastructure": cost,
        "dataset": {
            "vectors": len(vector_engine.ids),
            "dimensions": vector_engine.dimensions
        }
    }

@app.get("/metrics")
def get_system_metrics():
    return {
        "cpu_usage": 42.5,
        "memory_usage_gb": 4.8,
        "index_size_mb": 156.2,
        "active_threads": 8
    }

@app.get("/reports")
def list_reports():
    return {
        "reports": [
            {"id": "rpt-101", "name": "Large Scale HNSW vs Flat", "date": "2024-05-02"},
            {"id": "rpt-102", "name": "High QPS Load Test", "date": "2024-05-01"}
        ]
    }
