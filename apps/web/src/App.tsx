import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import BenchmarkDashboard from './pages/BenchmarkDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-center">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400 max-w-md mx-auto">The benchmark engine is currently processing high-dimensional vector datasets and performance profiling runs. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<BenchmarkDashboard />} />
          <Route path="/datasets" element={<Placeholder name="Vector Dataset Management" />} />
          <Route path="/indexing" element={<Placeholder name="Index Build & Profile Engine" />} />
          <Route path="/latency" element={<Placeholder name="Latent Search Analysis" />} />
          <Route path="/throughput" element={<Placeholder name="QPS & Load Analysis" />} />
          <Route path="/cost" element={<Placeholder name="Cloud Infrastructure Cost Estimator" />} />
          <Route path="/history" element={<Placeholder name="Historical Benchmark Run Archive" />} />
          <Route path="/reports" element={<Placeholder name="Executive Performance Reports" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
