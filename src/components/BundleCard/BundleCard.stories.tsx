import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { bundles } from "@/data/landing";
import { BundleCard } from "./BundleCard";

const meta: Meta<typeof BundleCard> = {
  title: "Components/BundleCard",
  component: BundleCard,
};

export default meta;
type Story = StoryObj<typeof BundleCard>;

export const Default: Story = {
  render: () => (
    <div className="section-shell grid max-w-md py-12">
      <BundleCard {...bundles[0]} />
    </div>
  ),
};

export const Highlighted: Story = {
  render: () => (
    <div className="section-shell grid max-w-md py-12">
      <BundleCard {...bundles[1]} />
    </div>
  ),
};
