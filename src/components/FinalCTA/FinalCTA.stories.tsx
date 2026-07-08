import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FinalCTA } from "./FinalCTA";

const meta: Meta<typeof FinalCTA> = {
  title: "Components/FinalCTA",
  component: FinalCTA,
};

export default meta;
type Story = StoryObj<typeof FinalCTA>;

export const Default: Story = {
  render: () => <FinalCTA />,
};
