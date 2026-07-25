import Reveal from "@/components/motion/Reveal";

type QA = { question: string; answer: string };

export default function Faq({ items }: { items: QA[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Reveal>
        <h2 className="text-2xl font-extrabold text-brand-navy-900">
          Frequently Asked Questions
        </h2>
      </Reveal>
      <div className="mt-8 space-y-4">
        {items.map((item, i) => (
          <Reveal
            key={item.question}
            delay={i * 0.05}
            className="rounded-xl border border-black/10 bg-white p-6 shadow-sm"
          >
            <h3 className="font-bold text-brand-navy-900">{item.question}</h3>
            <p className="mt-2 text-sm text-black/70">{item.answer}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
