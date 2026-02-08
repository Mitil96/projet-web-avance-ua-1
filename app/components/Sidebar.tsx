import ElementSidebar from "./ElementSidebar/page";

export default function Sidebar() {
  const pages = [
    { nom: "Accueil", lien: "/" },
    { nom: "Calculs", lien: "/calculs" },
    { nom: "Liste Clients", lien: "/clients" },
  ];

  return (
    // On change bg-white par bg-slate-900 (ou bg-blue-900)
    <aside className="w-64 bg-slate-900 min-h-screen sticky top-0 hidden md:flex flex-col border-r border-slate-800">
      <div className="py-10 px-6">
        
        {/* Le titre doit être plus clair pour être visible sur le noir/bleu */}
        <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8 px-4">
          Navigation
        </h2>
        
        <nav>
          <ul className="space-y-2">
            {pages.map((page, index) => (
              <ElementSidebar 
                key={index} 
                nom={page.nom} 
                lien={page.lien} 
              />
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}