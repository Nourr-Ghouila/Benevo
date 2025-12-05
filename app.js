//mongoose: bibliothèque ODM (Object DataModeling) pour MongoDB et NodeJS
//il gère les schemas, les relations, validation du schema (required,etc)

//mappage d'objets et crud
//MongoDB base de données NoSQL
//pas de structure , schema-less

//dotenv : module qui lit variables secrètes (mdp base)  à partir de fichier .env
//.env caché , n'est jamais sur github  grace à .gitignore
//mot de passe caché etc

//.gitignore : fichier spécial utilisé par Git
//il dit à git les fichiers qu'on doit ignorer pour ne pas les voir dans Github

//nodemon: module qui relance le serveur automatiquement quand on modifie le code


import express from "express";
import expressLayout from "express-ejs-layouts";
import methodOverride from "method-override";
import session from "express-session";   

import authRoutesWeb from "./src/routes/web/authRoutes.js";
import authRoutesMobile from "./src/routes/mobile/authRoutes.js";

import missionRoutes from "./src/routes/web/missionRoutes.js";
import candidatureRoutes from "./src/routes/web/candidatureRoutes.js";
import utilisateurRoutes from "./src/routes/web/utilisateurRoutes.js";
import participationRoutes from "./src/routes/web/participationRoutes.js";
import dashboardRoutes from "./src/routes/web/dashboardRoutes.js";
import missionRoutesMobile from "./src/routes/mobile/missionRoutes.js";
import candidatureRoutesMobile from "./src/routes/mobile/candidatureRoutes.js";
import utilisateurRoutesMobile from "./src/routes/mobile/utilisateurRoutes.js";
import participationRoutesMobile from "./src/routes/mobile/participationRoutes.js";

import { isLoggedIn, isAdmin } from "./src/middlewares/isLoggedIn.js";
import "./src/listeners/notificationListener.js";

import path from "path";
import { fileURLToPath } from "url";
import { runMissionStatutsCron } from "./src/cron/updateMissionStatuts.js";

import notificationRoutes from "./src/routes/web/notificationRoutes.js";
import notificationRoutesMobile from "./src/routes/mobile/notificationRoutes.js";
import { getUnreadCount } from "./src/controllers/web/notificationController.js";
import swaggerDocs from "./src/swagger/swaggerConfig.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));//pour donner l url du fichier


const app = express(); //pour créer une app express
//if we publish project online on utilise le port par défaut
//l'hebergeur lui meme choisit un port libre
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

//public folder for js/ css/ imgs
//pour rendre les images/css accessibles via le navigateur
//http://localhost:5000/img/logo.png
app.use(express.static("public"))
swaggerDocs(app);
app.set("views", path.join(__dirname, "src", "views"));

app.set("view engine", "ejs"); //indique d'utiliser ejs pour vues
app.set("view cache", false);

app.set("layout", "layouts/main");

app.use(expressLayout); //active le systeme de layout

/*Dans une application web classique (pas API),
on ne garde pas le token dans le header comme en mobile.
On garde l’état de connexion dans une session serveur.
*/
//express-session: il nya pas de localstorage comme mobile et SPApplications. donc jwt n'est pas util dans les EJS

//À chaque nouvelle page, le navigateur envoie automatiquement le cookie de session
app.use(session({
  secret: "superSecretSession",
  resave: false,
  saveUninitialized: false
}));

//pour que utilisateur soit accessible dans toutes les vues
app.use((req, res, next) => {
  res.locals.utilisateur = req.session.user || null;
  next();
});


// page d'accueil redirige vers login web
app.get("/", (req, res) => {
  return res.redirect("/auth/web/login");
});
runMissionStatutsCron();

//auth mobile

app.use("/auth/mobile", authRoutesMobile);

// routes mobile
app.use("/missions/mobile", missionRoutesMobile);
app.use("/candidatures/mobile", candidatureRoutesMobile);
app.use("/participations/mobile", participationRoutesMobile);
app.use("/utilisateurs/mobile", utilisateurRoutesMobile);
app.use("/notifications/mobile", notificationRoutesMobile);

// routes web
app.use("/auth/web", authRoutesWeb);
app.use("/dashboard", isLoggedIn, isAdmin, dashboardRoutes);
app.use("/missions", isLoggedIn, isAdmin, missionRoutes);
app.use("/candidatures", isLoggedIn, isAdmin, candidatureRoutes);
app.use("/utilisateurs", isLoggedIn, isAdmin, utilisateurRoutes);
app.use("/participations", isLoggedIn, isAdmin, participationRoutes);

app.use("/notifications", isLoggedIn, isAdmin, notificationRoutes);


// 404
app.use((req, res) => {
  res.status(404).render("error", {
    message: "Page non trouvée",
  });
});


export default app;
