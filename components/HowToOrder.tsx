export default function HowToOrder() {
  return (
    <section id="commande" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold">Comment commander</h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-4">
        {[
          "Choisissez un modèle",
          "Cliquez sur WhatsApp",
          "Confirmez taille & prix",
          "Livraison / retrait",
        ].map((s, idx) => (
          <li key={s} className="rounded-3xl border p-6">
            <p className="text-sm text-slate-500">Étape {idx + 1}</p>
            <p className="mt-2 font-semibold">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
