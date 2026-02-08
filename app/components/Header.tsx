"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { nom: "Accueil", href: "/" },
    { nom: "Calculs", href: "/calculs" },
    { nom: "Clients", href: "/clients" },
  ];

  return (
    <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Nom de l'entreprise */}
        <Link href="/" className="font-bold text-slate-900 text-lg">
          Médic<span className="text-blue-600">.</span>
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href}
                  className={`text-sm transition-colors ${
                    pathname === link.href 
                      ? "text-blue-600 font-semibold" 
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.nom}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}