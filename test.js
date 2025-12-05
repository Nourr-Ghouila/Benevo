import bcrypt from "bcryptjs";

const motDePasse = "admin123";

bcrypt.hash(motDePasse, 10).then(hash => {
  console.log("Hash généré :", hash);
});
