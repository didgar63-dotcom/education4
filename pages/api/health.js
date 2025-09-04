export default function handler(req, res) {
  res.status(200).json({ ok: true, service: "didgar-mvp-fixed", timestamp: Date.now() })
}
