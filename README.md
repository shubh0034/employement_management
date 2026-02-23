# Employee Management Backend

Node + Express + MongoDB backend for employee management.

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. Install dependencies:

```bash
npm install
```

3. Run in development:

```bash
npm run dev
```

API endpoints (base path `/employees`)

- `POST /employees` - create employee
- `GET /employees` - list all employees
- `GET /employees/:id` - get by id (Mongo \_id or employeeId)
- `PUT /employees/:id` - update
- `DELETE /employees/:id` - delete
- `GET /employees/search?name=xyz&department=IT` - search
