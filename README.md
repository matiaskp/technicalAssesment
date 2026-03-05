# Sales Performance Dashboard & ETL Pipeline

This project consists of a Python backend for data ingestion and a React frontend for data visualization and management.

## WGetting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm

### Installation & Setup
1. **Clone the repository**
2. **Setup Backend:**
   ```bash
   cd salesEtlPipeline
   python -m venv venv
   source venv/bin/activate # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python etl_pipeline.py # IMPORTANT: Initializes database and loads data
   ```
3. **Setup Frontend:**
   ```bash
   cd sales-dashboard
   npm install
   ```

### Running the App
If you have `make` installed:
- `make setup`: Installs dependencies and initializes the database.
- `make run`: Starts both backend (Flask) and frontend (Vite) locally.

Otherwise, follow the manual steps:

**Backend:**
```bash
cd salesEtlPipeline
# Activate your virtual environment if you have one
python api.py
```

**Frontend:**
```bash
cd sales-dashboard
npm run dev
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## 🛠 Architecture Overview

### Backend (Flask & SQLAlchemy)
- **ETL Pipeline**: Processes `sales_transactions.csv`, handles cleaning (currency, dates, nulls), and loads into a normalized SQLite database.
- **REST API**: Exposes endpoints for KPIs, paginated transactions, filtering, and CRUD operations.
- **Database**: 3 normalized tables (`transactions`, `products`, `salespersons`) with optimized indexes.

### Frontend (React & TypeScript)
- **State Management**: React Query (TanStack Query) for server state and optimistic UI updates.
- **Data Visualization**: Recharts for interactive charts.
- **Forms**: React Hook Form + Zod for client-side validation.
- **Styling**: Tailwind CSS (via CDN) for responsive design.

##  Testing
- **Backend**: Unit tests for transformation logic and Integration tests for API endpoints.
- **Frontend**: Component testing with Vitest and React Testing Library.
