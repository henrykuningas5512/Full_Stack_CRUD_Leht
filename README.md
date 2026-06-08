# Game Collection CRUD App

Full-stack CRUD rakendus mängukollektsiooni haldamiseks.

## Funktsioonid

- Mängude kuvamine
- Uue mängu lisamine
- Mängu muutmine
- Mängu kustutamine
- Sisendi valideerimine
- Veateadete ja õnnestumise teadete kuvamine
- Andmed salvestatakse SQL Server andmebaasi

## Tehnoloogiad

- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- React
- TypeScript
- Axios

## Andmebaasi tabel

Tabel: `Games`

Väljad:

- Id
- Title
- Genre
- Platform
- ReleaseYear
- Rating
- Price

## Käivitamine

### Backend

Mine backend kausta:

```bash
cd backend
dotnet restore
dotnet run
```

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

Vaikimisi connection string:

```txt
Server=localhost;Database=GameCollectionDb;Trusted_Connection=True;TrustServerCertificate=True;
```

Kui kasutad SQL Server Expressi, võid muuta selle näiteks nii:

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

## Git commitide näited

```txt
Initial project setup
Create Game model
Add database context
Add CRUD API endpoints
Add React game list
Add create and edit form
Add delete functionality
Add validation messages
Update README
```
