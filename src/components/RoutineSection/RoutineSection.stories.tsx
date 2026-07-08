import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RoutineSection } from "./RoutineSection";

const meta: Meta<typeof RoutineSection> = {
  title: "Components/RoutineSection",
  component: RoutineSection,
};

export default meta;
type Story = StoryObj<typeof RoutineSection>;

export const Default: Story = {
  render: () => <RoutineSection />,
};
