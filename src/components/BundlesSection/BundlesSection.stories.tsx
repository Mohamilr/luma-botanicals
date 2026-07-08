import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BundlesSection } from "./BundlesSection";

const meta: Meta<typeof BundlesSection> = {
  title: "Components/BundlesSection",
  component: BundlesSection,
};

export default meta;
type Story = StoryObj<typeof BundlesSection>;

export const Default: Story = {
  render: () => <BundlesSection />,
};
