import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import styles from "./SidebarAdmin.module.css";

const SidebarAdmin = () => {
    const location = useLocation();

    const estDansEquipe = [
        "/admin/utilisateurs",
        "/admin/roles",
        "/admin/clients",
    ].some((chemin) => location.pathname.startsWith(chemin));

    const [menuEquipeOuvert, setMenuEquipeOuvert] = useState(estDansEquipe);

    useEffect(() => {
        setMenuEquipeOuvert(estDansEquipe);
    }, [location.pathname]);

    return (
        <aside className={styles.sidebar}>
            {/* Logo */}
            <div className={styles.logo}>
                <h2>TechStore</h2>
                <span>ADMINISTRATION</span>
            </div>

            {/* Navigation */}
            <nav className={styles.navigation}>
                <p className={styles.titreMenu}>MENU PRINCIPAL</p>

                <NavLink
                    to="/admin"
                    end
                    className={({ isActive }) =>
                        isActive ? styles.lienActif : styles.lien
                    }
                >
                    <span>▦</span>
                    Tableau de bord
                </NavLink>

                <NavLink
                    to="/admin/produits"
                    className={({ isActive }) =>
                        isActive ? styles.lienActif : styles.lien
                    }
                >
                    <span>▣</span>
                    Produits
                </NavLink>

                <NavLink
                    to="/admin/categories"
                    className={({ isActive }) =>
                        isActive ? styles.lienActif : styles.lien
                    }
                >
                    <span>▤</span>
                    Catégories
                </NavLink>

                <NavLink
                    to="/admin/commandes"
                    className={({ isActive }) =>
                        isActive ? styles.lienActif : styles.lien
                    }
                >
                    <span>▧</span>
                    Commandes
                </NavLink>

                {/* Équipe & Clients */}
                <button
                    type="button"
                    className={styles.boutonSousMenu}
                    onClick={() => setMenuEquipeOuvert(!menuEquipeOuvert)}
                >
                    <span>♙</span>
                    Équipe & Clients
                    <span className={styles.chevron}>
                        {menuEquipeOuvert ? "⌃" : "⌄"}
                    </span>
                </button>

                {menuEquipeOuvert && (
                    <div className={styles.sousMenu}>
                        <NavLink
                            to="/admin/utilisateurs"
                            className={({ isActive }) =>
                                isActive
                                    ? styles.lienSousMenuActif
                                    : styles.lienSousMenu
                            }
                        >
                            Utilisateurs
                        </NavLink>

                        <NavLink
                            to="/admin/roles"
                            className={({ isActive }) =>
                                isActive
                                    ? styles.lienSousMenuActif
                                    : styles.lienSousMenu
                            }
                        >
                            Rôles
                        </NavLink>

                        <NavLink
                            to="/admin/clients"
                            className={({ isActive }) =>
                                isActive
                                    ? styles.lienSousMenuActif
                                    : styles.lienSousMenu
                            }
                        >
                            Clients
                        </NavLink>
                    </div>
                )}
            </nav>

            {/* Paramètres */}
            <div className={styles.basSidebar}>
                <NavLink
                    to="/admin/parametres"
                    className={({ isActive }) =>
                        isActive ? styles.lienActif : styles.lien
                    }
                >
                    <span>⚙</span>
                    Paramètres
                </NavLink>
            </div>
        </aside>
    );
};

export default SidebarAdmin;
