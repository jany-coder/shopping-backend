import { app } from '../server/app.mjs'
import { connectDb } from '../server/config/db.mjs'
import { seedProductsIfEmpty } from '../server/seedProducts.mjs'

let readyPromise

function ensureReady() {
  if (!readyPromise) {
    readyPromise = (async () => {
      await connectDb()
      await seedProductsIfEmpty()
    })().catch((error) => {
      readyPromise = undefined
      throw error
    })
  }
  return readyPromise
}

export default async function handler(req, res) {
  try {
    await ensureReady()
    return app(req, res)
  } catch (error) {
    console.error('Vercel bootstrap failed', error)
    return res.status(500).json({ error: 'Backend bootstrap failed' })
  }
}
