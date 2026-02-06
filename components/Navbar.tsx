import Image from "next/image";

const WHATSAPP_LINK =
  "https://wa.me/21698762709?text=Bonjour,+je+suis+int%C3%A9ress%C3%A9+par+vos+matelas";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border bg-white">
            <Image
                src="/images/logo.jpg"
                alt="Logo La Reine du Matelas"
                fill
                className="object-contain p-1"
                priority
            />
            </div>

          <div className="leading-tight">
            <p className="font-semibold">La Reine du Matelas</p>
            <p className="text-xs text-slate-500">La Soukra • Tunisie</p>
          </div>
        </div>

        <nav className="hidden gap-6 text-sm md:flex">
          <a className="hover:underline" href="#produits">Produits</a>
          <a className="hover:underline" href="#pourquoi">Pourquoi nous</a>
          <a className="hover:underline" href="#commande">Commander</a>
          <a className="hover:underline" href="#contact">Contact</a>
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
