# Task 3 - Books REST API

Simple REST API for managing a list of books stored in memory.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

Server runs at `http://localhost:3000`.

## Endpoints

- `GET /books` - List all books
- `POST /books` - Add a book
- `PUT /books/:id` - Update a book by id
- `DELETE /books/:id` - Delete a book by id

### Example JSON

```json
{
  "title": "Deep Work",
  "author": "Cal Newport"
}
```

## Testing with Postman

1. Open Postman.
2. Create requests using the endpoints above.
3. Use `Body` -> `raw` -> `JSON` for POST/PUT.

## Notes

- Data is stored in memory, so it resets when the server restarts.
- Status codes: 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found).
