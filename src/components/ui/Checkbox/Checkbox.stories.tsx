import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { userEvent } from "storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: {
      table: { category: "Content" },
      control: "text",
    },
    secondaryLabel: {
      table: { category: "Content" },
      control: "text",
    },
    checked: {
      table: { category: "State" },
      control: "boolean",
    },
    disabled: {
      table: { category: "State" },
      control: "boolean",
    },
    size: {
      table: { category: "Appearance" },
      control: "inline-radio",
      options: ["regular", "big"],
    },
    id: {
      table: { category: "Content" },
      control: "text",
    },
    onCheckedChange: {
      table: { disable: true },
    },
    className: {
      table: { disable: true },
    },
  },
  args: {
    label: "Check me",
    checked: false,
    disabled: false,
    size: "regular",
  },
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checked);

    useEffect(() => {
      setIsChecked(args.checked);
    }, [args.checked]);

    return (
      <Checkbox
        {...args}
        checked={isChecked}
        onCheckedChange={(val) => {
          setIsChecked(val);
          args.onCheckedChange?.(val);
        }}
      />
    );
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "default-checkbox",
    label: "Label",
    secondaryLabel: "Secondary Label",
  },
};

export const Big: Story = {
  args: {
    id: "big-checkbox",
    label: "Label",
    size: "big",
    checked: true,
  },
};

export const StateShowcase: Story = {
  name: "State Showcase",
  render: (args) => (
    <div className="grid grid-cols-3 gap-x-12 gap-y-8 p-4">
      {(["regular", "big"] as const).map((size) => (
        <div key={size} className="contents">
          <div className="flex flex-col gap-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gi-gray mb-2">
              Enabled, {size}
            </p>
            <Checkbox {...args} size={size} label="Unchecked" checked={false} />
            <Checkbox {...args} size={size} label="Checked" checked={true} />
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gi-gray mb-2">
              Disabled, {size}
            </p>
            <Checkbox
              {...args}
              size={size}
              label="Unchecked"
              disabled
              checked={false}
            />
            <Checkbox {...args} size={size} label="Checked" disabled checked />
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gi-gray mb-2">
              Invalid, {size}
            </p>
            <Checkbox
              {...args}
              size={size}
              label="Unchecked"
              aria-invalid
              checked={false}
            />
            <Checkbox
              {...args}
              size={size}
              label="Checked"
              aria-invalid
              checked
            />
          </div>
        </div>
      ))}
    </div>
  ),
};

// Keyboard focus: an outline 2 px off the box.
export const FocusVisible: Story = {
  args: {
    id: "focus-checkbox",
    label: "Focused with the keyboard",
    checked: true,
  },
  play: async () => {
    await userEvent.tab();
  },
};

// A list row that is itself the label: the box has no label of its own and
// takes its name from the row.
export const WithoutLabelInARow: Story = {
  render: () => {
    const [isChecked, setIsChecked] = useState(true);

    return (
      <label className="flex w-80 cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 text-base font-bold text-gi-primary hover:bg-gi-ash">
        <span className="flex-1">A row of a list</span>
        <Checkbox
          size="big"
          checked={isChecked}
          onCheckedChange={(value) => setIsChecked(value === true)}
        />
      </label>
    );
  },
};
