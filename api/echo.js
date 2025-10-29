import { withCors } from './_cors.js';
export default withCors(function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  res.status(200).json({ received: req.body ?? null });
});
