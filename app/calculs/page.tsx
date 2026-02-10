"use client";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";

export default function PageCalculs() {
  useEffect(() => {
    document.title = "Calculs | Médic.";
  }, []);

  const [valeur1, setValeur1] = useState("");
  const [valeur2, setValeur2] = useState("");
  const [operateur, setOperateur] = useState("+");
  const [resultat, setResultat] = useState<number | null>(null);

  const v1 = Number(valeur1);
  const v2 = Number(valeur2);
  const estNombre = !isNaN(v1) && !isNaN(v2) && valeur1 !== "" && valeur2 !== "";

  // Fonction pour calculer uniquement quand on clique
  const calculer = () => {
    if (!estNombre) return;

    let res = 0;
    switch (operateur) {
      case "+": res = v1 + v2; break;
      case "-": res = v1 - v2; break;
      case "*": res = v1 * v2; break;
      case "/":
        if (v2 === 0) {
          alert("Calcul impossible : La division par zéro n'est pas autorisée.");
          setResultat(null);
          return; // On arrête la fonction ici
        }
        res = v1 / v2;
        break;
    }
    setResultat(res);
  };
  const reinitialiser = () => {
    setValeur1("");
    setValeur2("");
    setResultat(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <Header />
        <div className="p-8 flex-1">
          <div className="max-w-2xl mx-auto">
            <div className="mb-10">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Espace De Calcul</h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">Choisissez l'opération et lancez le calcul.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 items-end">
                  {/* Valeur A */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest w-full text-center block">Valeur A</label>
                    <input type="text" value={valeur1} onChange={(e) => setValeur1(e.target.value)} className="w-full bg-slate-50 p-4 text-lg font-semibold rounded-xl" />
                  </div>

                  {/* Choix de l'Opérateur */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block text-center">
                      Opération
                    </label>

                    <select
                      value={operateur}
                      onChange={(e) => setOperateur(e.target.value)}
                      className="w-full bg-blue-50 p-4 text-lg font-bold text-blue-600 rounded-xl appearance-none cursor-pointer border-2 border-transparent focus:border-blue-500 outline-none text-center"
                      style={{ textAlignLast: "center" }}
                    >
                      <option value="+">+</option>
                      <option value="-">-</option>
                      <option value="*">×</option>
                      <option value="/">÷</option>
                    </select>
                  </div>

                  {/* Valeur B */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest w-full text-center block">Valeur B</label>
                    <input type="text" value={valeur2} onChange={(e) => setValeur2(e.target.value)} className="w-full bg-slate-50 p-4 text-lg font-semibold rounded-xl" />
                  </div>
                </div>

                {/* Zone de Résultat */}
                <div className="relative">
                  {resultat !== null ? (
                    <div className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                      <span className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Résultat de l'opération</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black tracking-tighter">{v1} {operateur} {v2} = {resultat}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center">
                      <p className="text-slate-400 text-sm font-medium">Veuillez entrer vos valeurs</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Barre d'actions */}
              <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center">
                <button onClick={reinitialiser} className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">
                  Réinitialiser
                </button>

                <button
                  onClick={calculer}
                  disabled={!estNombre}
                  className="bg-blue-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200"
                >
                  Calculer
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