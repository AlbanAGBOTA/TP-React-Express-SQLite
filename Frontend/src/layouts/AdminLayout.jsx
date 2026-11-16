import { Outlet } from "react-router";
import SidebarAdmin from "../components/navigation/SidebarAdmin";
import styles from "./AdminLayout.module.css";
import TopbarAdmin from "../components/navigation/TopbarAdmin";

function AdminLayout() {
    return (
        <div className={styles.adminLayout}>
            {/* Sidebar fixe */}
            <SidebarAdmin />

            {/* Zone principale */}
            <div className={styles.zonePrincipale}>
                {/* Barre supérieure */}
                <header className={styles.topbar}>
                    <TopbarAdmin/>
                    </header>

                {/* Contenu des pages administratives */}
                <main className={styles.contenu}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
export default AdminLayout;
