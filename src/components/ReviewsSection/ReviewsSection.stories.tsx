import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ReviewsSection } from "./ReviewsSection";

const meta: Meta<typeof ReviewsSection> = {
  title: "Components/ReviewsSection",
  component: ReviewsSection,
};

export default meta;
type Story = StoryObj<typeof ReviewsSection>;

export const Default: Story = {
  render: () => <ReviewsSection />,
};
