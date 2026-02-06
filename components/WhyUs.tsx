const items = [
  { title: "Qualité", desc: "Matériaux sélectionnés, confort durable." },
  { title: "Service local", desc: "Conseil rapide et disponibilité." },
  { title: "Commande simple", desc: "WhatsApp direct, réponse rapide." },
  { title: "Livraison", desc: "Organisation selon zone." },
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold">Pourquoi nous choisir</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="rounded-3xl border p-6">
            <p className="font-semibold">{i.title}</p>
            <p className="mt-2 text-sm text-slate-600">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
