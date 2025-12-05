import jwt from "jsonwebtoken";
// pour le mobile
//cle secrète pour verifier le token

//node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

//proteger les rouutes et verif acces
export function authenticate(req, res, next) {
  //token envoyeé sous forme de Authorization: Bearer <token>
  //on extrait le header

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Accès refusé : token manquant" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Vérifie et décode token et renvoie payload 
    const decoded = jwt.verify(token, JWT_SECRET);

    // On attache l'utilisateur décodé à la requête payload
    //on cree objet utilisateur accessible dans controllers
    req.utilisateur = {
      _id: decoded._id || decoded.id,
      id: decoded.id,
      role: decoded.role,
      email: decoded.email,
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalide" });
  }
}
