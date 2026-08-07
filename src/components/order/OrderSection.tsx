import OrderForm from "@/components/order/OrderForm";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/site";

const whatsappMessage =
  "Bonjour Karine, je souhaiterais commander une création personnalisée. Voici mon idée : ";

export default function OrderSection() {
  return (
    <section id="commande" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Passer commande"
        title="Racontez-nous votre projet"
        intro="Un formulaire pensé pour être rempli en deux minutes. Karine reçoit votre demande directement par email et vous répond avec ses idées."
        className="mb-12 sm:mb-14"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal direction="left" className="lg:col-span-8">
          <div className="rounded-3xl border border-chocolat/10 bg-white/50 p-6 sm:p-9">
            <OrderForm />
          </div>
        </Reveal>

        <Reveal direction="right" delay={120} className="lg:col-span-4">
          <div className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-chocolat p-7 text-creme sm:p-9">
            <div>
              <p className="font-script text-2xl leading-none text-rose">
                Plus rapide ?
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium text-creme">
                Écrivez sur WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-creme/65">
                Pour une réponse encore plus directe, discutez avec Karine sur
                WhatsApp — idéal pour envoyer des photos d&apos;inspiration.
              </p>
              <div className="mt-6">
                <WhatsAppButton message={whatsappMessage} className="w-full">
                  Commander via WhatsApp
                </WhatsAppButton>
              </div>
            </div>

            <dl className="flex flex-col gap-4 border-t border-creme/15 pt-6 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-creme/50">Réponse en général</dt>
                <dd className="font-medium">24 – 48h</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-creme/50">Par téléphone</dt>
                <dd>
                  <a
                    href={site.contact.phoneHref}
                    className="font-medium transition-colors hover:text-rose"
                  >
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
