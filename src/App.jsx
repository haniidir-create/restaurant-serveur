import { useMemo, useState } from "react";

const commandesInitiales = [
  {
    id: 1,
    table: 3,
    heure: "12:15",
    statut: "En attente",
    remarque: "Sans oignons, s'il vous plaît.",
    plats: [
      { nom: "Pizza Margherita", quantite: 2 },
      { nom: "Jus d'orange", quantite: 1 }
    ]
  },
  {
    id: 2,
    table: 5,
    heure: "12:22",
    statut: "En attente",
    remarque: "Bien cuire le burger.",
    plats: [
      { nom: "Burger maison", quantite: 1 },
      { nom: "Eau minérale", quantite: 2 }
    ]
  },
  {
    id: 3,
    table: 1,
    heure: "12:05",
    statut: "Confirmée",
    remarque: "Aucune remarque.",
    plats: [{ nom: "Salade César", quantite: 1 }]
  }
];

export default function App() {
  const [commandes, setCommandes] = useState(commandesInitiales);
  const [filtre, setFiltre] = useState("Toutes");
  const [recherche, setRecherche] = useState("");

  // Confirme une commande et met à jour son statut.
  function confirmerCommande(id) {
    setCommandes((anciennesCommandes) =>
      anciennesCommandes.map((commande) =>
        commande.id === id && commande.statut === "En attente"
          ? { ...commande, statut: "Confirmée" }
          : commande
      )
    );
  }

  const commandesAffichees = useMemo(() => {
    return commandes.filter((commande) => {
      const correspondAuStatut =
        filtre === "Toutes" || commande.statut === filtre;
      const correspondALaRecherche =
        String(commande.table).includes(recherche) ||
        String(commande.id).includes(recherche);
      return correspondAuStatut && correspondALaRecherche;
    });
  }, [commandes, filtre, recherche]);

  const enAttente = commandes.filter((c) => c.statut === "En attente").length;
  const confirmees = commandes.filter((c) => c.statut === "Confirmée").length;

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <div>
            <strong>RestoFlow</strong>
            <span>Espace personnel</span>
          </div>
        </div>
        <div className="user">
          <div className="avatar">S</div>
          <div><strong>Serveur</strong><span>Employé</span></div>
        </div>
      </header>

      <section className="intro">
        <p className="eyebrow">GESTION DU RESTAURANT</p>
        <h1>Bonjour, Serveur !</h1>
        <p>Consulte les commandes des clients et confirme leur prise en charge.</p>
      </section>

      <section className="stats" aria-label="Résumé des commandes">
        <article className="stat-card">
          <span className="stat-icon waiting">◷</span>
          <div><strong>{enAttente}</strong><span>En attente</span></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon confirmed">✓</span>
          <div><strong>{confirmees}</strong><span>Confirmées</span></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon total">▤</span>
          <div><strong>{commandes.length}</strong><span>Total commandes</span></div>
        </article>
      </section>

      <section className="orders-section">
        <div className="section-heading">
          <div>
            <h2>Commandes</h2>
            <p>Vérifie les détails avant de confirmer.</p>
          </div>
          <label className="search">
            <span>⌕</span>
            <input
              aria-label="Rechercher une table ou une commande"
              placeholder="Table ou numéro..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </label>
        </div>

        <div className="filters" aria-label="Filtrer les commandes">
          {["Toutes", "En attente", "Confirmée"].map((nom) => (
            <button
              key={nom}
              className={filtre === nom ? "filter active" : "filter"}
              onClick={() => setFiltre(nom)}
              type="button"
            >
              {nom}
            </button>
          ))}
        </div>

        {commandesAffichees.length === 0 ? (
          <div className="empty">
            <div>✓</div>
            <h3>Aucune commande trouvée</h3>
            <p>Essaie un autre filtre ou une autre recherche.</p>
          </div>
        ) : (
          <div className="orders-grid">
            {commandesAffichees.map((commande) => (
              <article className="order-card" key={commande.id}>
                <div className="order-head">
                  <div>
                    <span className="order-number">COMMANDE #{String(commande.id).padStart(3, "0")}</span>
                    <h3>Table {commande.table}</h3>
                  </div>
                  <span className={`status ${commande.statut === "Confirmée" ? "done" : "pending"}`}>
                    {commande.statut}
                  </span>
                </div>
                <p className="time">Heure : {commande.heure}</p>
                <div className="items">
                  <h4>Plats commandés</h4>
                  {commande.plats.map((plat, index) => (
                    <div className="food-row" key={`${plat.nom}-${index}`}>
                      <span>{plat.nom}</span>
                      <strong>× {plat.quantite}</strong>
                    </div>
                  ))}
                </div>
                <div className="note">
                  <strong>Remarque du client</strong>
                  <p>{commande.remarque || "Aucune remarque."}</p>
                </div>
                <button
                  className={commande.statut === "Confirmée" ? "confirm-button completed" : "confirm-button"}
                  onClick={() => confirmerCommande(commande.id)}
                  disabled={commande.statut === "Confirmée"}
                  type="button"
                >
                  {commande.statut === "Confirmée" ? "✓ Commande confirmée" : "Confirmer la commande"}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
      <footer>RestoFlow · Interface de démonstration pour le rôle Serveur</footer>
    </main>
  );
}