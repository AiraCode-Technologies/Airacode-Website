import type { Metadata } from "next";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or book a free 30-minute call with AIRACODE's engineering team. A developer replies within one business day, with NDA available.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | AIRACODE",
    description:
      "Tell us what you want to build. A developer replies within one business day.",
    url: "https://www.airacode.online/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | AIRACODE",
    description:
      "Tell us what you want to build. A developer replies within one business day.",
  },
};

const contactFaqs = [
  {
    q: "How quickly will you reply?",
    a: "Within one business day. A developer (not a salesperson) reads every message and replies with questions or a time for a call.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on what you need. After a free 30-minute call, we send you a fixed price, so there are no surprises.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the size of the project. Your written plan includes a timeline before anything starts, and you see a working demo every week.",
  },
  {
    q: "Is my data safe? Will it be used to train AI?",
    a: "Your data is never used to train public AI models. When needed, AI can run entirely inside your own cloud account.",
  },
  {
    q: "Who owns the code?",
    a: "You do, 100%. All code, designs and documents are handed over to you.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes. Tick the box on the form and we'll send one over before you share any details.",
  },
];

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact AIRACODE Technologies",
          url: "https://www.airacode.online/contact",
          mainEntity: { "@id": "https://www.airacode.online/#organization" },
        }}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: contactFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }}
      />
      {children}
    </>
  );
}
