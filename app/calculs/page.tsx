"use client";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";

export default function PageCalculs() {
  useEffect(() => {
    document.title = "Calculs | Médic."
  })

  const [valeur1, setValeur1] = useState("");
  const [valeur2, setValeur2] = useState("");
  
  const v1 = Number(valeur1);
  const v2 = Number(valeur2);
  const estNombre = !isNaN(v1) && !isNaN(v2) && valeur1 !== "" && valeur2 !== "";

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <div className="p-8 flex-1">
          <div className="max-w-2xl mx-auto">
            {/* Header de la section */}
            <div className="mb-10">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Espace De Calcul
              </h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                Saisissez vos valeurs pour une addition précise et rapide.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  {/* Champ 1 */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                      Valeur A
                    </label>
                    <input
                      type="text"
                      value={valeur1}
                      onChange={(e) => setValeur1(e.target.value)}
                      className="w-full bg-slate-50 p-4 text-lg font-semibold"
                    />
                  </div>

                  {/* Champ 2 */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                      Valeur B
                    </label>
                    <input
                      type="text"
                      value={valeur2}
                      onChange={(e) => setValeur2(e.target.value)}
                      className="w-full bg-slate-50 p-4 text-lg font-semibold"
                    />
                  </div>
                </div>

                {/* Zone de Résultat */}
                <div className="relative">
                  {estNombre ? (
                    <div className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col items-center justify-center transform transition-all">
                      <span className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                        Somme
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black tracking-tighter text-white">{v1} + {v2} =</span>
                        <span className="text-5xl font-black tracking-tighter text-white">
                          {v1 + v2}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-10 text-center">
                      <p className="text-slate-400 text-sm font-medium">
                        Veuillez saisir des valeurs numériques
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Petit détail discret en bas de carte */}
              <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-center items-center">
                <button 
                  onClick={() => {setValeur1(""); setValeur2("");}}
                  className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wider transition-colors"
                >
                  Effectuer un autre calcul
                </button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}