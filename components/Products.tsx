import Image from "next/image";

const WHATSAPP = (model: string) =>
  `https://wa.me/21698762709?text=Bonjour,+je+suis+int%C3%A9ress%C3%A9+par+le+mod%C3%A8le+${encodeURIComponent(
    model
  )}+(dimensions,+prix,+disponibilit%C3%A9)`;

const products = [
  {
    name: "Ortho-Medical Pillow-Top",
    image: "/images/p1.jpg",
    details: ["Confort premium", "Épaisseur généreuse", "Idéal pour le dos"],
    sizes: "160x190 (autres sur demande)",
  },
  {
    name: "Pack Promo Orthopédique",
    image: "/images/p2.jpg",
    details: ["Offre spéciale", "Bon rapport qualité/prix", "Commande rapide"],
    sizes: "160x190",
  },
  {
    name: "Royal Orthopédique",
    image: "/images/p3.jpg",
    details: ["Soutien ferme", "Confort durable", "Très demandé"],
    sizes: "160x190 (autres sur demande)",
  },
];


export default function Products() {
  return (
    <section id="produits" className="bg-slate-50 py-14">
     <div className="mx-auto max-w-6xl px-4">

      <div className="mb-8">
        <h2 className="text-2xl font-bold">Nos modèles</h2>
        <p className="mt-2 text-slate-600">
          Sélection courte pour commander rapidement. Plus de modèles sur demande.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => (
          <div className="relative rounded-3xl border border-slate-200 bg-white p-6 transition hover:shadow-lg hover:-translate-y-0.5">

            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            <div className="absolute left-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            PROMO
            </div>
            <Image src={p.image} alt={p.name} fill className="object-cover" />
            </div>

            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="mt-1 text-sm text-slate-600">Dimensions : {p.sizes}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {p.details.map((d) => (
                <li key={d}>✅ {d}</li>
              ))}
            </ul>

            <a
              href={WHATSAPP(p.name)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 block rounded-2xl bg-slate-900 px-5 py-3 text-center font-semibold text-white hover:opacity-90"
            >
              Commander ce modèle
            </a>
          </div>
        ))}
      </div>
     </div>
    </section>
  );
}
