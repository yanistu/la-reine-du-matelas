const WHATSAPP_LINK =
  "https://wa.me/21698762709?text=Bonjour,+je+veux+commander+un+matelas";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-3xl border p-6">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-slate-600">
            La Soukra, Tunisie • Réponse rapide sur WhatsApp.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <p>
              📞 <a className="underline" href="tel:+21628091828">28 091 828</a>
            </p>
            <p>
              💬 <a className="underline" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                WhatsApp : +216 98 762 709
              </a>
            </p>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            Écrire sur WhatsApp
          </a>
        </div>

        <div className="rounded-3xl border p-6">
          <h3 className="font-semibold">Localisation</h3>
          <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
            <iframe
              title="Google Maps"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=La%20Soukra%20Tunisia&output=embed"
            />
          </div>
          <p className="mt-3 text-sm text-slate-600">
            (On mettra l’adresse exacte après validation)
          </p>
        </div>
      </div>
    </section>
  );
}
