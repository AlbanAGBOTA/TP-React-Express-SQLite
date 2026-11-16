import "./App.css";
import { Route, Routes } from "react-router";
import Layout from "./layouts/Layout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages publiques
import Accueil from "./pages/frontoffice/Accueil/Accueil";
import Connexion from "./pages/auth/Connexion/Connexion";
import Inscription from "./pages/auth/Inscription/Inscription";
import CataloguePublic from "./pages/frontoffice/Catalogue/CataloguePublic";

// Pages client
import Panier from "./pages/frontoffice/Panier/Panier";

// Pages administrateur
import Catalogue from "./pages/backoffice/Produits/Catalogue";
import Produit from "./pages/backoffice/Produits/Produit";
import Dashboard from "./pages/backoffice/Dashboard/Dashboard";
import Categorie from "./pages/backoffice/Categorie/Categorie";
import Commande from "./pages/backoffice/Commande/Commande";
import Utilisateurs from "./pages/backoffice/Utilisateurs/Utilisateurs";
import Roles from "./pages/backoffice/Roles/Roles";
import Clients from "./pages/backoffice/Clients/Clients";

function App() {
  return (
    <Routes>
      {/* FrontOffice */}
      <Route
        element={
          <div className="layout">
            {" "}
            <Layout />{" "}
          </div>
        }
      >
        <Route path="/" element={<Accueil />} />
        <Route path="/catalogue" element={<CataloguePublic />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />

        {/* Espace client */}
        <Route element={<ProtectedRoute roleRequis="client" />}>
          <Route path="/panier" element={<Panier />} />
        </Route>
      </Route>

      {/* BackOffice */}
      <Route element={<ProtectedRoute roleRequis="admin" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/produits" element={<Catalogue />} />
          <Route path="/admin/produits/nouveau" element={<Produit />} />
          <Route path="/admin/categories" element={<Categorie />} />
          <Route path="/admin/commandes" element={<Commande />} />
          <Route path="/admin/utilisateurs" element={<Utilisateurs />} />
          <Route path="/admin/roles" element={<Roles />} />
          <Route path="/admin/clients" element={<Clients />} />
        </Route>
      </Route>
    </Routes>
  );
}
export default App;
