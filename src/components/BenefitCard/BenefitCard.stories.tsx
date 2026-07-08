import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { benefits } from "@/data/landing";
import { BenefitCard } from "./BenefitCard";

const meta: Meta<typeof BenefitCard> = {
  title: "Components/BenefitCard",
  component: BenefitCard,
};

export default meta;
type Story = StoryObj<typeof BenefitCard>;

export const Default: Story = {
  render: () => (
    <div className="section-shell grid max-w-md py-12">
      <BenefitCard {...benefits[0]} />
    </div>
  ),
};
