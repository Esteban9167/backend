import { withCors } from './_cors.js';
export default withCors(function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method Not Allowed' });
  res.status(200).json({ ok: true, ts: Date.now() });
});
