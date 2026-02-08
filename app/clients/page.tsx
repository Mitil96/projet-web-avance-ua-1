"use client";
import { useEffect, useState } from "react";
import Header from "@/app/components/Header";
import Sidebar from "@/app/components/Sidebar";
import Footer from "@/app/components/Footer";

export default function PageClients() {
  useEffect(() => {
    document.title = "Clients | Médic";
  })
  const [estConnecte, setEstConnecte] = useState(false);
  const [identifiants, setIdentifiants] = useState({ utilisateur: "", motDePasse: "" });
  const [erreur, setErreur] = useState(false);

  const clients = [
    {
      id: 1,
      nom: "Alice Martin",
      age: 28,
      telephone: "06 12 34 56 78",
      dernierRdv: "2024-02-15",
      statut: "Suivi régulier"
    },
    {
      id: 2,
      nom: "Jean Dupont",
      age: 54,
      telephone: "06 98 76 54 32",
      dernierRdv: "2024-03-01",
      statut: "Urgent"
    },
    {
      id: 3,
      nom: "Marc Leroy",
      age: 42,
      telephone: "07 45 67 89 01",
      dernierRdv: "2023-11-20",
      statut: "En attente de résultats"
    },
    {
      id: 4,
      nom: "Florie Jean",
      age: 16,
      telephone: "07 52 84 87 74",
      dernierRdv: "2025-11-06",
      statut: "En attente de résultats"
    }
  ];


  const gererConnexion = (e: any) => {
    e.preventDefault();
    if (identifiants.utilisateur === "admin" && identifiants.motDePasse === "admin") {
      setEstConnecte(true);
      setErreur(false);
    } else {
      setErreur(true);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0">
        <Header />

        <div className="p-8 flex-1">
          <div className="max-w-5xl mx-auto">

            {!estConnecte ? (
              /* Formulaire d'authentification */
              <div className="mt-12 max-w-md mx-auto animate-in fade-in zoom-in duration-500">
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/60">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Espace Administrateur</h2>
                    <p className="text-sm text-slate-400 mt-2 font-medium">Identifiez-vous pour accéder à la liste des clients</p>
                  </div>

                  <form onSubmit={gererConnexion} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Identifiant"
                        className={`w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 transition-all outline-none ${erreur ? 'ring-2 ring-red-100' : 'focus:ring-blue-500'}`}
                        value={identifiants.utilisateur}
                        onChange={(e) => setIdentifiants({ ...identifiants, utilisateur: e.target.value })}
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        placeholder="Mot de passe"
                        className={`w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 transition-all outline-none ${erreur ? 'ring-2 ring-red-100' : 'focus:ring-blue-500'}`}
                        value={identifiants.motDePasse}
                        onChange={(e) => setIdentifiants({ ...identifiants, motDePasse: e.target.value })}
                      />
                    </div>

                    {erreur && (
                      <p className="text-[11px] text-red-500 font-bold text-center tracking-wider">
                        Votre identifiant ou votre mot de passe n'est pas correct
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 active:scale-[0.98]"
                    >
                      Connecter
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              /* Liste des clients */
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex justify-between items-end mb-10">
                  <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900">Liste de vos clients</h1>
                    <p className="text-sm text-slate-500 font-medium mt-1">{clients.length} contacts</p>
                  </div>
                  <button
                    onClick={() => { setEstConnecte(false); setIdentifiants({ utilisateur: "", motDePasse: "" }) }}
                    className="px-6 py-2 bg-white border border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all"
                  >
                    Déconnexion
                  </button>
                </div>

                <div className="max-w-2xl mx-auto py-8">
                  <div className="divide-y divide-slate-100">
                    {clients.map((client) => (
                      <div key={client.id} className="flex items-center justify-between py-4 group">
                        <div className="flex items-center gap-4">

                          {/* Infos principales */}
                          <div>
                            <h3 className="font-medium text-slate-900">{client.nom}</h3>
                            <p className="text-sm text-slate-400">{client.telephone}</p>
                          </div>
                        </div>

                        {/* Statut épuré */}
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium text-slate-500">{client.statut}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}