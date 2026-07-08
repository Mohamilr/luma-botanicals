import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TrustMarquee } from "./TrustMarquee";

const meta: Meta<typeof TrustMarquee> = {
  title: "Components/TrustMarquee",
  component: TrustMarquee,
};

export default meta;
type Story = StoryObj<typeof TrustMarquee>;

export const Default: Story = {
  render: () => <TrustMarquee />,
};
