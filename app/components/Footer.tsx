export default function Footer() {
  const annee = "2026";
  
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Copyright */}
          <div className="space-y-2">
            <div className="text-xl font-black text-white tracking-tighter">
              Médic<span className="text-blue-500">.</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              © {annee} — Tous droits réservés.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Contact</h4>
            <ul className="text-xs space-y-1 font-semibold">
              <li className="text-slate-200">123 Avenue de la Monarchie, Ottawa</li>
              <li>
                <a href="mailto:contact@servicepro.com" className="hover:text-white transition-colors">
                  contact@medic.com
                </a>
              </li>
              <li>
                <a href="tel:+33123456789" className="hover:text-white transition-colors">
                  01 23 45 67 89
                </a>
              </li>
            </ul>
          </div>

          {/* Réseaux - gap-2 pour des boutons plus proches */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Suivez-nous</h4>
            <div className="flex flex-wrap gap-2">
              {["Facebook", "LinkedIn", "Twitter"].map((nom) => (
                <a 
                  key={nom}
                  href="#"
                  className="px-3 py-1.5 bg-slate-800 text-slate-200 rounded-lg text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-all border border-slate-700"
                >
                  {nom}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}