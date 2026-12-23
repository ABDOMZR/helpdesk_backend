export function notFound(req, res) {
  return res.status(404).json({ message: 'Route introuvable' });
}

export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'JSON invalide' });
  }
  if (err.name === 'CastError' || err.name === 'ValidationError') {
    return res.status(400).json({ message: 'RequÃªte invalide' });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Valeur dÃ©jÃ  utilisÃ©e' });
  }
  if (err.status) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  return res.status(500).json({ message: 'Erreur serveur' });
}
