import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import styles from "./TopbarAdmin.module.css";

function TopbarAdmin() {
    const { utilisateur, deconnecter } = useAuth();
    const navigate = useNavigate();

    // useLocation() permet de connaître l'adresse actuelle et d'adapter le titre.
    const location = useLocation();

    // Déterminer le titre selon la page actuelle
    const titres = {
        "/admin": "Tableau de bord",
        "/admin/produits": "Gestion des produits",
        "/admin/produits/nouveau": "Ajouter un produit",
        "/admin/categories": "Listes des catégories",
        "/admin/commandes": "Les commandes",
        "/admin/utilisateurs": "Listes des utilisateurs",
        "/admin/roles": "Les Roles",
        "/admin/clients": "Listes des clients",
    };

    const titre = titres[location.pathname] || "Administration";

    // Déconnexion de l'administrateur
    const handleDeconnexion = () => {
        deconnecter();
        navigate("/connexion", { replace: true });
    };

    return (
        <header className={styles.topbar}>
            {/* Partie gauche */}
            <div className={styles.informationsPage}>
                <h1>{titre}</h1>
                <p>Espace d'administration / {titre}</p>
            </div>

            {/* Partie droite */}
            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.boutonNotification}
                    aria-label="Notifications"
                >
                    ♧
                </button>

                <div className={styles.profil}>
                    <div className={styles.avatar}>
                        {(utilisateur?.prenom || "A").charAt(0).toUpperCase()}
                    </div>

                    <div className={styles.informationsProfil}>
                        <strong>
                            {utilisateur?.prenom || "Administrateur"}
                        </strong>
                        <span>Administrateur</span>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={handleDeconnexion}
                    className={styles.boutonDeconnexion}
                >
                    Déconnexion
                </button>
            </div>
        </header>
    );
}
export default TopbarAdmin;
