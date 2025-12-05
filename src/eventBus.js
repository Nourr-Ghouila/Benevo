import { EventEmitter } from "events";
//système central qui gère les évènements
//il PERMET aux services de publier et s'abonner à un évènement


//système de notifications automatique reposant sur un modèle événementiel de type Publish/Subscribe, également appelé Observer Pattern.

//c pas lui qui crée l'evenement, c'est les services

//Sans Observer Pattern

//Ton contrôleur d’inscription devrait directement faire :

//créer un utilisateur

//créer une notification

//envoyer un email

//mettre à jour un log

//etc.
//Avec Observer Pattern: eventBus.emit("nouvelleInscription", user); il ne siat pas qui écoute , ce qu'ils font



const eventBus = new EventEmitter();

export default eventBus;
