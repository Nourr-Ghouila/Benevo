//elle accepte plusieurs roles
export function authorize(...roles) {
  //verif si authentifié
  return (req, res, next) => {
    if (!req.utilisateur) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    const roleUser = req.utilisateur.role;

    // si role non autorisé 
    if (!roles.includes(roleUser)) {
      return res.status(403).json({ message: "Accès interdit : rôle insuffisant" });
    }

    next();
  };
}
