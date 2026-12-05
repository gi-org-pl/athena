import { Indicator, Root } from "@radix-ui/react-checkbox";
import { useId } from "react";
import CheckIcon from "../../../assets/icons/check-icon.svg";
import { cn } from "../../../lib/utils";
import {
  type CheckboxProps,
  checkboxIndicatorVariants,
  checkboxVariants,
} from "./Checkbox.types";

export const Checkbox = ({
  className,
  label,
  secondaryLabel,
  id,
  size,
  ...props
}: CheckboxProps) => {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId = `${checkboxId}-description`;

  const box = (
    <Root
      id={checkboxId}
      data-slot="checkbox"
      aria-describedby={label && secondaryLabel ? descriptionId : undefined}
      className={cn(checkboxVariants({ size }), className)}
      {...props}
    >
      <Indicator
        data-slot="checkbox-indicator"
        className={checkboxIndicatorVariants({ size })}
      >
        <CheckIcon aria-hidden="true" />
      </Indicator>
    </Root>
  );

  if (!label) return box;

  return (
    <div className="flex items-start group">
      {box}

      <div className="flex flex-col ml-2 select-none">
        <label
          htmlFor={checkboxId}
          className="font-medium text-sm leading-3.5 text-gi-primary mb-1.5 cursor-pointer peer-disabled:cursor-not-allowed"
        >
          {label}
        </label>
        {secondaryLabel && (
          <span id={descriptionId} className="text-gi-gray text-sm leading-5">
            {secondaryLabel}
          </span>
        )}
      </div>
    </div>
  );
};

Checkbox.displayName = "Checkbox";
