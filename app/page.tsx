"use client";
import Header from "@/app/components/Header";
import Sidebar from "@/app/components/Sidebar";
import Footer from "@/app/components/Footer";
import { useEffect } from "react";

export default function PageAccueil() {
  useEffect(() => {
    document.title = "Accueil"
  })

  return (
    <div className="flex min-h-screen bg-white text-slate-900">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header />
        
        {/* Section Hero - Fond plus doux */}
        <section className="flex-1 px-8 py-20 flex flex-col items-center justify-center text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Pilotez votre activité avec clarté.
            </h1>

            <p className="text-lg text-slate-500 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
              L'interface simplifiée pour la gestion de vos clients et la précision de vos calculs.
            </p>
          </div>

          {/* Cartes de présentation - Style Minimaliste */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-5xl w-full px-4">
            {[
              { titre: "Calculs", description: "Moteur de calcul simple" },
              { titre: "Clients", description: "Retrouvez vos données en un seul endroit" },
              { titre: "Vitesse", description: "Navigation rapide" }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-2xl border border-slate-100 bg-slate-50/30">
                <h3 className="font-bold text-slate-800 mb-2">{feature.titre}</h3>
                <p className="text-slate-500 text-xs font-medium leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}