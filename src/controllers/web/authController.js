import Utilisateur from "../../models/utilisateur.js";
import * as authService from "../../services/authService.js";

export async function loginWeb(req, res) {
  try {
    const result = await authService.login(req.body.email, req.body.motDePasse);

    if (!result) {
      return res.render("auth/login", { 
        error: "Email ou mot de passe incorrect",
        layout: false
      });
    }
      //pour empecher non admin 
    if (result.utilisateur.role != "Admin") {
      return res.render("auth/login", {
        error: "Accès réservé à l'administrateur",
        layout: false
      });
    }

    req.session.token = result.token;
    req.session.user = result.utilisateur;

    return res.redirect("/dashboard");

  } catch (err) {
    console.error(err);
    res.status(500).render("auth/login", { 
      error: "Erreur interne",
      layout: false
    });
  }
}

export function showLoginForm(req, res) {
  res.render("auth/login", { 
    error: null, 
    layout: false 
  });
}

export function logoutWeb(req, res) {
  req.session.destroy(() => {
    res.redirect("/auth/web/login");
  });
}
