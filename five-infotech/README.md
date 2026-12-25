# Five Infotech

Run each app in a separate terminal from this directory.

## Frontend

```sh
cd frontend
npm ci
npm run dev
```

Use `npm run build` to create the production files in `frontend/dist`.

## Backend

Set `MONGO_URI` in `backend/.env`. The optional `PORT` defaults to 5000.

```sh
cd backend
npm ci
npm start
```

Use `npm run dev` to restart automatically on changes.
