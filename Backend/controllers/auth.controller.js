import { db } from "../db.js";
import bcrypt from "bcrypt";

// Fonction appelée par POST /api/inscription
export async function inscription(req, res) {
  // Récupération des données envoyées par React
  const { nom, prenom, email, password } = req.body;

  // Validation des champs
  if (!nom || !prenom || !email || !password || password.length < 12) {
    return res.status(400).json({ message: "Données invalides" });
  }

  try {
    // Hachage du mot de passe avant son enregistrement
    const motDePasseHash = await bcrypt.hash(password, 10);

    // Création du compte avec le rôle client imposé par le serveur
    db.prepare(
      `INSERT INTO utilisateurs
       (nom, prenom, email, mot_de_passe, role)
       VALUES (?, ?, ?, ?, 'client')`,
    ).run(nom, prenom, email, motDePasseHash);
    res.status(201).json({ message: "Compte créé" });
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({ message: "Email déjà utilisé" });
    }
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// Fonction appelée par POST /api/connexion
export async function connexion(req, res) {
  const { email, password } = req.body;

  try {
    // Recherche du compte uniquement à partir de son email
    const user = db
      .prepare(
        "SELECT id, prenom, mot_de_passe, role FROM utilisateurs WHERE email = ?",
      )
      .get(email);

    // Vérification de l'existence du compte
    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }
    // Comparaison du mot de passe reçu avec son hash enregistré
    const motDePasseValide = await bcrypt.compare(password, user.mot_de_passe);
    if (!motDePasseValide) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    // Connexion réussie : on ne renvoie jamais le hash au frontend
    res.json({
      id: user.id,
      prenom: user.prenom,
      role: user.role,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// Fonction appelée par GET /api/utilisateurs/nombre
export function compterUtilisateurs(req, res) {
  try {
    const resultat = db
      .prepare("SELECT COUNT(*) AS total FROM utilisateurs")
      .get();

    res.json({ total: resultat.total });
  } catch (err) {
    console.error("Erreur lors du comptage des utilisateurs :", err);
    res.status(500).json({
      message: "Impossible de récupérer le nombre d'utilisateurs.",
    });
  }
}
