# Visitor Registration System

A web application for registering visitors and managing daily visit records. The system allows operators to register, view, search, edit, and delete visitor records through a simple and responsive interface.

## Features

- Register visitors with their full name, document number, and visit reason.
- Automatically record the registration date and time.
- Display visits registered on the current day.
- Search visits by visitor name, document number, or visit reason.
- Filter visits by category.
- Edit existing visitor records.
- Delete records with a confirmation dialog.
- Validate form data on both frontend and backend.
- Display registration and operation feedback.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- CSS

**Backend**
- Python
- FastAPI
- SQLAlchemy
- PyMySQL
- Pydantic

**Database**
- MySQL
- Stored Procedures

## Project Structure

```text
visitor-registration-system/
│
├── .github/
├── .vscode/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   │   ├── __init__.py
│   │   │   └── connection.py
│   │   │
│   │   ├── repositories/
│   │   │   ├── __init__.py
│   │   │   └── visit_repository.py
│   │   │
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   └── visit_routes.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── visit.py
│   │   │
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   └── visit_service.py
│   │   │
│   │   ├── __init__.py
│   │   └── main.py
│   │
│   ├── Procfile
│   └── requirements.txt
│
├── docs/
│   ├── conversations/
│   │   ├── 00-AI-ASSISTANCE.md
│   │   ├── 01-analysis-and-design.md
│   │   ├── 02-environment-configuration.md
│   │   ├── 03-backend.md
│   │   ├── 04-frontend.md
│   │   ├── 05-frontend-continuation.md
│   │   ├── 06-documentation.md
│   │   ├── 07-deployment.md
│   │   ├── 08-final-adjustments-project-closure.md
│   │   ├── 09-final-adjustments-project-closure.md
│   │   ├── 10-readme-review-and-railway-setup.md
│   │   └── 11-deliverables-audit-and-v0-notes.md
│   │
│   ├── database/
│   │   └── database-setup.sql
│   │
│   ├── database-model.md
│   ├── sequence-create-visit.md
│   ├── sequence-get-visits.md
│   └── visitor-registration-mockup.png
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   │   ├── Clock.tsx
│   │   │   ├── DayHeading.tsx
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── VisitForm.tsx
│   │   │   ├── VisitSearch.tsx
│   │   │   └── VisitTable.tsx
│   │   │
│   │   ├── services/
│   │   │   └── visitService.ts
│   │   │
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Database Configuration

The project uses MySQL as its relational database.

### Database Initialization

Execute the SQL script located at:

`docs/database/database-setup.sql`

This script creates:

- The `visitor_registration` database.
- The `visits` table.
- The `sp_create_visit` stored procedure.
- The `sp_get_visits` stored procedure.
- The `sp_update_visit` stored procedure.
- The `sp_delete_visit` stored procedure.

The script automatically creates the visitor_registration database if it does not already exist. This configuration is intended for local development. In Railway, the database is provided by the MySQL service and must be initialized using the appropriate database configuration.

You can execute the script using MySQL Workbench.

### Database Structure

The application uses a `visits` table with the following fields:

| Column | Type | Description |
|---|---|---|
| id | INT | Primary key |
| full_name | VARCHAR(150) | Visitor's full name |
| document_number | VARCHAR(20) | Visitor's document number |
| visit_reason | VARCHAR(50) | Reason for the visit |
| created_at | DATETIME | Registration timestamp |
| updated_at | DATETIME | Last modification timestamp |

See `docs/database-model.md` for the database model.


## Installation and Execution

### 1. Clone the repository

```bash
git clone https://github.com/sevenjpg8/visitor-registration-system
cd visitor-registration-system
```

### 2. Configure the backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```powershell
python -m venv .venv
```

Alternatively, if `python` is not recognized, use:

```powershell
py -m venv .venv
```

Activate the virtual environment:

```powershell
.venv\Scripts\activate
```

Create a `.env` file inside the `backend/` directory with the following configuration:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=visitor_registration
```

Replace `your_password` with your local MySQL password.

Install dependencies:

```bash
pip install -r requirements.txt
```

Initialize the MySQL database and stored procedures using the SQL script described in the Database Configuration section.

Start the API:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Configure the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend `.env` file.

```bash
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

## API Endpoints

Base URL: `/api/visits`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/visits` | Register a new visit |
| GET | `/api/visits` | Retrieve today's visits |
| PUT | `/api/visits/{id}` | Update an existing visit |
| DELETE | `/api/visits/{id}` | Delete a visit |

## Business Rules

- Visitor information fields are mandatory.
- Names accept letters, spaces, hyphens, and apostrophes.
- Document numbers accept alphanumeric characters.
- Registration timestamps are generated automatically.
- Only visits registered on the current day are displayed.
- Visits are ordered from newest to oldest.
- Visit reasons must belong to the predefined categories.
- The application uses the `America/Lima` time zone.

## Documentation

Additional technical documentation is available in the `docs/` directory:

- [Create Visit Sequence](docs/sequence-create-visit.md): Visit registration sequence diagram.
- [Get Visits Sequence](docs/sequence-get-visits.md): Daily visits retrieval sequence diagram.
- [Database Model](docs/database-model.md): Database structure and stored procedures.
- [Database Setup Script](docs/database/database-setup.sql): SQL script to initialize the database, table, and stored procedures.
- [Application Mockup](docs/visitor-registration-mockup.png): Application interface mockup.

This project was developed with assistance from ChatGPT. The AI usage overview and links to the actual development conversations are available in [AI-ASSISTANCE.md](docs/conversations/00-AI-ASSISTANCE.md)

## License

This project was developed as part of a technical assessment for FRACTAL.