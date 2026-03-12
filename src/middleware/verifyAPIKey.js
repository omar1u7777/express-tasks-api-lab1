// LAB 2 - API-nyckel-mellanvara
// Kontrollerar API-nyckeln i query-strängen (?apikey=...)
// eller i request-headern (x-api-key).

const VALID_API_KEY = process.env.API_KEY || 'my-secret-api-key'

export const verifyAPIKey = (req, res, next) => {
  const key = req.query.apikey || req.headers['x-api-key']

  if (key === VALID_API_KEY) {
    return next()
  }

  return res.status(401).json({ status: 401, message: 'Ogiltig eller saknad API-nyckel' })
}
