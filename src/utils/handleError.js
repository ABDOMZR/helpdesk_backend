export function handleError(res, error) {
  if (error.status) {
    return res.status(error.status).json({ message: error.message });
  }
  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Requête invalide' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Valeur déjà utilisée' });
  }
  console.error(error);
  return res.status(500).json({ message: 'Erreur serveur' });
}