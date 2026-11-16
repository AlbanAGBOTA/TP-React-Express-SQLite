import { useEffect, useMemo, useState } from "react";
import styles from "./Dashboard.module.css";
function Dashboard() {
    const [produits, setProduits] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");
    const [totalUtilisateurs, setTotalUtilisateurs] = useState(0);
    const [chargementUtilisateurs, setChargementUtilisateurs] = useState(true);

    // useEffect lance la requête au chargement du tableau de bord.
    useEffect(() => {
        const chargerProduits = async () => {
            try {
                //recperation des produits
                const reponse = await fetch("/api/produits");
                if (!reponse.ok) {
                    throw new Error("Impossible de récupérer les produits.");
                }
                const donnees = await reponse.json();
                setProduits(donnees);
            } catch (err) {
                console.error("Erreur de chargement :", err);
                setErreur(err.message);
            } finally {
                setChargement(false);
            }
        };
        chargerProduits();
    }, []);

    // Récupérer le nombre d'utilisateurs
    useEffect(() => {
        const chargerUtilisateurs = async () => {
            try {
                const reponse = await fetch("/api/utilisateurs/nombre");
                if (!reponse.ok) {
                    throw new Error(
                        "Impossible de récupérer les utilisateurs.",
                    );
                }
                const donnees = await reponse.json();
                setTotalUtilisateurs(donnees.total);
            } catch (err) {
                console.error("Erreur de chargement des utilisateurs :", err);
            } finally {
                setChargementUtilisateurs(false);
            }
        };
        chargerUtilisateurs();
    }, []);

    // Nombre total de produits
    const totalProduits = produits.length;

    // Nombre de produits dont le stock est faible (entre 1 et 5)
    const stockFaible = useMemo(() => {
        return produits.filter(
            (produit) =>
                Number(produit.stock) > 0 && Number(produit.stock) <= 5,
        ).length;
    }, [produits]);

    // Valeur totale du stock
    const valeurStock = useMemo(() => {
        // reduce() additionne la valeur de chaque stock : prix multiplié par quantité.
        return produits.reduce(
            (total, produit) =>
                total + Number(produit.prix) * Number(produit.stock),
            0,
        );
    }, [produits]);

    return (
        <main className={styles.page}>
            {/* En-tête */}
            <div className={styles.entete}>
                <div>
                    <p>
                        Bienvenue dans votre espace d'administration TechStore.
                    </p>
                </div>
            </div>

            {/* Cartes statistiques */}
            <section className={styles.statistiques}>
                <article className={styles.carte}>
                    <div className={styles.icone}>▣</div>
                    <div>
                        <p>Total produits</p>
                        <h2>{chargement ? "..." : totalProduits}</h2>
                        <span>Produits enregistrés</span>
                    </div>
                </article>

                <article className={styles.carte}>
                    <div className={styles.icone}>⚠</div>
                    <div>
                        <p>Stock faible</p>
                        <h2>{chargement ? "..." : stockFaible}</h2>
                        <span>Produits à réapprovisionner</span>
                    </div>
                </article>

                <article className={styles.carte}>
                    <div className={styles.icone}>♙</div>
                    <div>
                        <p>Nombre d'utilisateurs</p>
                        <h2>
                            {chargementUtilisateurs ? "..." : totalUtilisateurs}
                        </h2>{" "}
                        <span>Comptes enregistrés</span>
                    </div>
                </article>

                <article className={styles.carte}>
                    <div className={styles.icone}>€</div>
                    <div>
                        <p>Valeur du stock</p>
                        <h2>
                            {chargement
                                ? "..."
                                : valeurStock.toLocaleString("fr-FR", {
                                      style: "currency",
                                      currency: "EUR",
                                  })}
                        </h2>{" "}
                        <span>Valeur totale estimée</span>
                    </div>
                </article>
            </section>
        </main>
    );
}
export default Dashboard;
