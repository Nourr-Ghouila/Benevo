import bcrypt from "bcryptjs"; //bibliotheque de hashage de mdp
import jwt from "jsonwebtoken"; //standard pou créer des tokens côté serveur
import { findByEmail, saveUser } from "../repositories/authRepository.js";

const JWT_SECRET = process.env.JWT_SECRET || "secret123"; //dans .env
// cle de securite , sert à verifier authenticite token (si falsifié ou non)

//generé avec commande : node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"


// login web + mobile
export async function login(email, motDePasse) {

  if (!email || !motDePasse) {
    throw new Error("Email et mot de passe obligatoires");
  }

  const utilisateur = await findByEmail(email);
  if (!utilisateur) return null;

  //comparer mot de passe avec le hash stocké en base: hash -> compare -> return true/false
  const isMatch = await bcrypt.compare(motDePasse, utilisateur.motDePasse);

  if (!isMatch) return null;

  // generer token 
  const token = jwt.sign(
    { id: utilisateur._id, role: utilisateur.role },
    JWT_SECRET,
    { expiresIn: "30d" }
  );

  return { utilisateur, token };
}


// signup mobile seulement (pour eviter qu'un utilisateur s'autoproclame admin)
export async function register(utilisateurInstance) {

//verif si email deja utilisé
  const exist = await findByEmail(utilisateurInstance.email);
  if (exist) {
    throw new Error("Email déjà utilisé");
  }
  //salt suite d'octets aleatoires ajoutée au mdp 
  utilisateurInstance.motDePasse = await bcrypt.hash(utilisateurInstance.motDePasse, 10); //nb fois le salt est appliqué

  return saveUser(utilisateurInstance);
}
