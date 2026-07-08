import { faqs } from "@/data/landing";
import { FAQAccordion } from "@/components/FAQAccordion/FAQAccordion";

export function FAQSection() {
  return (
    <section id="faq" className="section-shell py-20">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-heading-1 font-semibold leading-tight">
            Gentle answers before checkout.
          </h2>
        </div>
        <FAQAccordion items={faqs} />
      </div>
    </section>
  );
}
