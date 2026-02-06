export default function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto max-w-6xl px-4 text-sm text-slate-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} La Reine du Matelas</p>
        <p>Site vitrine • Commande via WhatsApp</p>
      </div>
    </footer>
  );
}
