# Game Collection CRUD App

Full-stack CRUD rakendus mängukollektsiooni haldamiseks.

## Käivitamine

### Backend

Mine backend kausta:

```bash
cd backend
dotnet restore
dotnet run
````

Backend töötab aadressil:

```txt
http://localhost:5000
```

Swagger avaneb aadressil:

```txt
http://localhost:5000/swagger
```

### Frontend

Mine frontend kausta:

```bash
cd frontend
npm install
npm run dev
```

Frontend töötab aadressil:

```txt
http://localhost:5173
```

## SQL Server ühendus

Ühendus on failis:

```txt
backend/appsettings.json
```

Kui kasutad SQL Server Expressi, peab connection string olema:

```txt
Server=localhost\\SQLEXPRESS;Database=GameCollectionDb;Trusted_Connection=True;TrustServerCertificate=True;
```

## API endpointid

```txt
GET /api/games
GET /api/games/{id}
POST /api/games
PUT /api/games/{id}
DELETE /api/games/{id}
```
