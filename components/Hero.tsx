import Image from "next/image";

const WHATSAPP_LINK =
  "https://wa.me/21698762709?text=Bonjour,+je+veux+des+infos+sur+vos+matelas+(dimensions,+prix,+disponibilit%C3%A9)";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 inline-flex rounded-full border px-3 py-1 text-xs text-slate-600">
            Magasin de matelas • La Soukra
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Le confort royal commence ici
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Découvrez nos matelas sélectionnés pour un sommeil sain, durable et confortable.
            Commande rapide via WhatsApp.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-slate-900 px-6 py-3 text-center font-semibold text-white hover:opacity-90"
            >
              Commander sur WhatsApp
            </a>
            <a
              href="#produits"
              className="rounded-2xl border px-6 py-3 text-center font-semibold hover:bg-slate-50"
            >
              Voir les modèles
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-slate-600">
            <div className="rounded-2xl border p-4">
              <p className="font-semibold text-slate-900">Livraison</p>
              <p>Rapide selon zone</p>
            </div>
            <div className="rounded-2xl border p-4">
              <p className="font-semibold text-slate-900">Conseil</p>
              <p>Aide au choix</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border p-6 bg-white">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
            <Image
            src="/images/hero.jpg"
            alt="Confort et matelas - La Reine du Matelas"
            fill
            priority
            className="object-cover"
            />
        </div>

        <p className="mt-4 text-sm text-slate-600">
            Confort premium • Commande rapide via WhatsApp
        </p>
        </div>

      </div>
    </section>
  );
}
