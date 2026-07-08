import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IngredientsSection } from "./IngredientsSection";

const meta: Meta<typeof IngredientsSection> = {
  title: "Components/IngredientsSection",
  component: IngredientsSection,
};

export default meta;
type Story = StoryObj<typeof IngredientsSection>;

export const Default: Story = {
  render: () => <IngredientsSection />,
};
