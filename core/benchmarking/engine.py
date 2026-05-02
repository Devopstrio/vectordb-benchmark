import numpy as np
import time
import uuid

class VectorEngine:
    def __init__(self, dimensions=128):
        self.dimensions = dimensions
        self.data = None
        self.ids = []

    def generate_dataset(self, num_vectors=10000):
        self.data = np.random.randn(num_vectors, self.dimensions).astype('float32')
        self.ids = [str(uuid.uuid4()) for _ in range(num_vectors)]
        return len(self.ids)

    def brute_force_search(self, query_vector, k=10):
        if self.data is None:
            return []
        
        start_time = time.time()
        # Simulated cosine similarity
        norm_data = self.data / np.linalg.norm(self.data, axis=1, keepdims=True)
        norm_query = query_vector / np.linalg.norm(query_vector)
        scores = np.dot(norm_data, norm_query)
        
        top_indices = np.argsort(scores)[-k:][::-1]
        results = [
            {"id": self.ids[i], "score": float(scores[i])} 
            for i in top_indices
        ]
        
        return results, time.time() - start_time

class BenchmarkEngine:
    def __init__(self, engine):
        self.engine = engine
        self.results = []

    def run_latency_test(self, num_queries=100, k=10):
        latencies = []
        for _ in range(num_queries):
            query = np.random.randn(self.engine.dimensions).astype('float32')
            _, latency = self.engine.brute_force_search(query, k=k)
            latencies.append(latency)
        
        return {
            "avg_latency_ms": np.mean(latencies) * 1000,
            "p95_latency_ms": np.percentile(latencies, 95) * 1000,
            "p99_latency_ms": np.percentile(latencies, 99) * 1000,
            "qps": 1.0 / np.mean(latencies)
        }

    def estimate_cost(self, num_vectors, instance_type="m5.large"):
        # Simulated cost modeling
        storage_gb = (num_vectors * self.engine.dimensions * 4) / (1024**3)
        monthly_cost = storage_gb * 0.1 # $0.1 per GB
        return {
            "instance": instance_type,
            "monthly_storage_cost": monthly_cost,
            "monthly_compute_cost": 72.0, # Fixed mock
            "total_monthly": monthly_cost + 72.0
        }
