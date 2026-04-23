# Shopping Backend

Standalone Express + Mongoose API for the Shopping app.

## Run locally

```bash
npm install
cp .env.example .env   # optional helper; env is loaded from shell/runtime
MONGODB_URI=mongodb://127.0.0.1:27017 MONGODB_DB=fcs_mart npm run dev
```

## Endpoints

- `GET /api/health`
- `GET /api/products`
- `POST /api/newsletter`
- `GET /api/admin/subscribers`
- `DELETE /api/admin/subscribers`
- `GET /api/admin/users`

## Notes

- Products are seeded once from `server/data/products.json` when the products collection is empty.
- Subscribers are stored in MongoDB with unique lowercase emails.

## Deploy on Vercel

This repo is configured for Vercel serverless functions via `api/[...all].mjs`.

### Required environment variables (Vercel Project -> Settings -> Environment Variables)

- `MONGODB_URI` = your Mongo connection string
- `MONGODB_DB` = database name (example: `fcs_mart`)  
- `JWT_SECRET` = long random secret for auth token signing

### Deploy steps

1. Import `shopping-backend` repo into Vercel as a new project.
2. Keep default framework setting (`Other`) and root at repository root.
3. Add the environment variables above for Production (and Preview if needed).
4. Deploy.

After deploy, test:

- `https://<your-backend-domain>/api/health`
