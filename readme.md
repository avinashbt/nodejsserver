# Node.js Server

A basic Node.js server project with a native HTTP server and an optional Express/MongoDB server.

## Prerequisites

- Node.js 18 or later
- MongoDB running locally (only required for the Express server)

## Native HTTP server

Start the server:

```bash
npm start
```

The server runs at `http://localhost:3000`.

Endpoints:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns a welcome message |
| `GET` | `/users` | Returns a list of users |

Example:

```bash
curl http://localhost:3000/
curl http://localhost:3000/users
```

## Express and MongoDB server

Install the server dependencies:

```bash
npm install express mongoose
```

Start the server:

```bash
npm run express
```

By default, MongoDB is read from `mongodb://127.0.0.1:27017/myapp`. Configure a different database by setting `MONGODB_URI`:

```bash
# Windows PowerShell
$env:MONGODB_URI="mongodb://127.0.0.1:27017/myapp"
npm run express
```

Endpoints:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/users` | Returns users saved in MongoDB |
| `POST` | `/users` | Creates a user |

Create a user:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Avinash\",\"role\":\"Software Engineer\"}"
```

## Scripts

- `npm start` - Start `index.js`
- `npm run dev` - Start `index.js` with Node.js watch mode
- `npm run express` - Start the Express/MongoDB server