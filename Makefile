.PHONY: help build up down seed test

help:
	@echo "Vector DB Benchmark - Management Commands"
	@echo "----------------------------------------"
	@echo "build     : Build all containers"
	@echo "up        : Start all services"
	@echo "down      : Stop all services"
	@echo "generate  : Generate synthetic vector datasets"
	@echo "benchmark : Run performance benchmark scenarios"
	@echo "test      : Run system tests"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

generate:
	python scripts/generate/gen_vectors.py

benchmark:
	python scripts/benchmark/run_suites.py

test:
	pytest tests/
