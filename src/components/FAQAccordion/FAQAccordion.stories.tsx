import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { faqs } from "@/data/landing";
import { FAQAccordion } from "./FAQAccordion";

const meta: Meta<typeof FAQAccordion> = {
  title: "Components/FAQAccordion",
  component: FAQAccordion,
};

export default meta;
type Story = StoryObj<typeof FAQAccordion>;

export const Default: Story = {
  render: () => (
    <div className="section-shell max-w-3xl py-12">
      <FAQAccordion items={faqs} />
    </div>
  ),
};
