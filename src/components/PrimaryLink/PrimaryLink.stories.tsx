import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PrimaryLink } from "./PrimaryLink";

const meta: Meta<typeof PrimaryLink> = {
  title: "Components/PrimaryLink",
  component: PrimaryLink,
};

export default meta;
type Story = StoryObj<typeof PrimaryLink>;

export const Primary: Story = {
  render: () => (
    <div className="section-shell py-12">
      <PrimaryLink href="#bundles">Build your ritual</PrimaryLink>
    </div>
  ),
};

export const Secondary: Story = {
  render: () => (
    <div className="section-shell py-12">
      <PrimaryLink href="#ingredients" variant="secondary">
        See ingredients
      </PrimaryLink>
    </div>
  ),
};
