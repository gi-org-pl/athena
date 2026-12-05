import { Root } from "@radix-ui/react-checkbox";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

export type CheckboxProps = ComponentProps<typeof Root> &
  VariantProps<typeof checkboxVariants> & {
    // Without a label only the box is rendered, and no secondary label: name
    // it with aria-label or aria-labelledby, or put it inside a <label>.
    label?: string;
    secondaryLabel?: string;
  };

// The box: white with a hairline border, filled with the primary colour and
// a white check mark when ticked. Colours and the border move in 300 ms;
// nothing moves under reduced motion.
export const checkboxVariants = cva(
  [
    "peer grid shrink-0 cursor-pointer place-content-center border outline-none",
    "border-gi-dark-ash bg-white text-white dark:bg-gi-primary/30",
    "transition-colors duration-300 ease-in-out motion-reduce:transition-none",
    "enabled:hover:border-gi-gray",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-gi-primary",
    "data-[state=checked]:border-gi-primary data-[state=checked]:bg-gi-primary",
    "enabled:data-[state=checked]:hover:border-gi-primary-hover enabled:data-[state=checked]:hover:bg-gi-primary-hover",
    "aria-invalid:border-gi-red",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        regular: "size-3.5 rounded-[4px]",
        big: "size-5 rounded-sm",
      },
    },
    defaultVariants: {
      size: "regular",
    },
  },
);

// The check mark: scales and fades in when ticked and out when unticked.
export const checkboxIndicatorVariants = cva(
  [
    "grid place-content-center text-current [&_svg]:block [&_svg]:h-auto",
    "duration-300 ease-in-out motion-reduce:animate-none",
    "data-[state=checked]:animate-in data-[state=checked]:fade-in-0 data-[state=checked]:zoom-in-50",
    "data-[state=unchecked]:animate-out data-[state=unchecked]:fade-out-0 data-[state=unchecked]:zoom-out-50",
  ],
  {
    variants: {
      size: {
        regular: "[&_svg]:w-2",
        big: "[&_svg]:w-3",
      },
    },
    defaultVariants: {
      size: "regular",
    },
  },
);
