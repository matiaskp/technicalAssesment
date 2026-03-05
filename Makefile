run:
	@echo "Starting backend..."
	cd salesEtlPipeline && python api.py &
	@echo "Starting frontend..."
	cd sales-dashboard && npm run dev

test:
	@echo "Running backend tests..."
	cd salesEtlPipeline && pytest
	@echo "Running frontend tests..."
	cd sales-dashboard && npm test

lint:
	@echo "Linting backend..."
	cd salesEtlPipeline && ruff check .
	@echo "Linting frontend..."
	cd sales-dashboard && npm run lint

setup:
	@echo "Installing backend dependencies..."
	cd salesEtlPipeline && pip install -r requirements.txt
	@echo "Initializing database..."
	cd salesEtlPipeline && python etl_pipeline.py
	@echo "Installing frontend dependencies..."
	cd sales-dashboard && npm install
