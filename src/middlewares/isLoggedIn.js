//pour web (ejs)
export function isLoggedIn(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/auth/web/login");
  }
  next();
}
export function isAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role != "Admin") {
    return res.status(403).render("error", { message: "Accès interdit" });
  }
  next();
}
