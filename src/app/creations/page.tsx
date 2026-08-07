import type { Metadata } from "next";
import CreationsGallery from "@/components/gallery/CreationsGallery";
import ContactCta from "@/components/sections/ContactCta";
import PageHeader from "@/components/ui/PageHeader";
import { creations } from "@/lib/creations";

export const metadata: Metadata = {
  title: "Créations",
  description:
    "Le portfolio de Karine Kayser, cake designer à Monthey : gâteaux d'anniversaire pour enfants et adultes, baptêmes et créations événementielles.",
  alternates: { canonical: "/creations" },
};

export default function CreationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Le portfolio"
        title="Une création pour chaque histoire"
        intro={`Des anniversaires d'enfants aux célébrations d'adultes, ${creations.length} créations qui racontent chacune quelque chose d'unique. Cliquez sur une image pour l'agrandir.`}
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
        <CreationsGallery />
      </section>

      <ContactCta
        eyebrow="Votre tour ?"
        title="La prochaine création peut être la vôtre"
        text="Dites à Karine ce que vous avez en tête — ou ce que vous n'arrivez pas encore à formuler."
      />
    </>
  );
}
