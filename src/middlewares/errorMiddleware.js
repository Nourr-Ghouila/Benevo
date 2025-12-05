export const errorHandler = (err, req, res, next) => {
  console.error("Erreur :", err.stack);
  res.status(500).json({
    message: "Erreur interne du serveur",
    details: err.message
  });
};
