import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BenefitsSection } from "./BenefitsSection";

const meta: Meta<typeof BenefitsSection> = {
  title: "Components/BenefitsSection",
  component: BenefitsSection,
};

export default meta;
type Story = StoryObj<typeof BenefitsSection>;

export const Default: Story = {
  render: () => <BenefitsSection />,
};
