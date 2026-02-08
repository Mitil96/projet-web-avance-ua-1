import Link from "next/link";

export default function ElementSidebar({ nom, lien }: { nom: string; lien: string }) {
  return (
    <li>
      <Link 
        href={lien} 
        className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 active:scale-95"
      >
        {nom}
      </Link>
    </li>
  );
}