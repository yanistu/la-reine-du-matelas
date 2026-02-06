export default function Testimonials() {
  const reviews = [
    {
      name: "Amine B.",
      city: "La Soukra",
      text: "Très bon confort, livraison rapide et bon service. Je recommande.",
    },
    {
      name: "Sarra M.",
      city: "Ariana",
      text: "Matelas confortable et prix correct. Contact facile sur WhatsApp.",
    },
    {
      name: "Mohamed K.",
      city: "Tunis",
      text: "Bon rapport qualité/prix. Service sérieux et professionnel.",
    },
  ];

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Avis de nos clients
        </h2>
        <p className="mt-2 text-slate-600">
          Ils nous ont fait confiance pour leur confort.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6"
            >
              <div className="mb-3 text-yellow-500">★★★★★</div>
              <p className="text-sm text-slate-700">“{r.text}”</p>
              <div className="mt-4 text-sm font-semibold text-slate-900">
                {r.name}
              </div>
              <div className="text-xs text-slate-500">{r.city}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
