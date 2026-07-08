import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FAQSection } from "./FAQSection";

const meta: Meta<typeof FAQSection> = {
  title: "Components/FAQSection",
  component: FAQSection,
};

export default meta;
type Story = StoryObj<typeof FAQSection>;

export const Default: Story = {
  render: () => <FAQSection />,
};
