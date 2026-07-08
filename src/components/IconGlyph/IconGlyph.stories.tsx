import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { IconGlyph } from "./IconGlyph";

const meta: Meta<typeof IconGlyph> = {
  title: "Components/IconGlyph",
  component: IconGlyph,
  args: {
    icon: "solar:leaf-outline",
    size: 28,
  },
};

export default meta;
type Story = StoryObj<typeof IconGlyph>;

export const Default: Story = {
  render: (args) => (
    <div className="section-shell py-12">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <IconGlyph {...args} />
      </div>
    </div>
  ),
};
