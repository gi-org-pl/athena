import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Checkbox } from "./Checkbox";

vi.mock("@/assets/icons/check-icon.svg", () => ({
  default: (props: object) => <svg data-testid="check-icon" {...props} />,
}));

describe("<Checkbox />", () => {
  it("should render with default props", () => {
    render(<Checkbox label="Label" />);
    const item = screen.getByRole("checkbox");
    expect(item).toBeInTheDocument();
    expect(item).toHaveAttribute("data-slot", "checkbox");
  });

  it("should render with custom className", () => {
    render(<Checkbox className="custom-class" label="Label" />);
    const item = screen.getByRole("checkbox");
    expect(item).toHaveClass("custom-class");
  });

  it("should be disabled when disabled prop is true", () => {
    render(<Checkbox disabled label="Label" />);
    const item = screen.getByRole("checkbox");
    expect(item).toBeDisabled();
  });

  it("should render with label", () => {
    render(<Checkbox label="Keep me logged in" />);
    expect(screen.getByText("Keep me logged in")).toBeInTheDocument();
  });

  it("should render with secondary label", () => {
    render(
      <Checkbox
        label="Keep me logged in"
        secondaryLabel="Save your credentials for next time"
      />,
    );
    expect(screen.getByText("Keep me logged in")).toBeInTheDocument();
    expect(
      screen.getByText("Save your credentials for next time"),
    ).toBeInTheDocument();
  });

  it("should be accessible via its label", () => {
    render(<Checkbox label="Accept Terms" />);
    expect(screen.getByLabelText("Accept Terms")).toBeInTheDocument();
  });

  describe("when user interacts", () => {
    it("should become checked when clicked", async () => {
      const user = userEvent.setup();
      render(<Checkbox label="Label" />);
      const item = screen.getByRole("checkbox");

      expect(item).not.toBeChecked();

      await user.click(item);

      expect(item).toBeChecked();
    });

    it("should toggle checked state when label is clicked", async () => {
      const user = userEvent.setup();
      render(<Checkbox label="Click Me" />);
      const label = screen.getByText("Click Me");
      const checkbox = screen.getByRole("checkbox");

      expect(checkbox).not.toBeChecked();

      await user.click(label);
      expect(checkbox).toBeChecked();

      await user.click(label);
      expect(checkbox).not.toBeChecked();
    });

    it("should not become checked when disabled item is clicked", async () => {
      const user = userEvent.setup();
      render(
        <div>
          <Checkbox
            value="item-1"
            aria-label="Item 1"
            label="Accept terms and conditions"
          />
          <Checkbox
            value="item-2"
            aria-label="Item 2"
            disabled
            label="Accept terms and conditions"
          />
        </div>,
      );
      const item1 = screen.getByRole("checkbox", { name: "Item 1" });
      const item2 = screen.getByRole("checkbox", { name: "Item 2" });

      expect(item1).not.toBeChecked();
      expect(item2).not.toBeChecked();

      await user.click(item1);
      await user.click(item2);

      expect(item1).toBeChecked();
      expect(item2).not.toBeChecked();
    });
  });

  describe("when it is ticked", () => {
    it("should show the check mark, hidden from assistive technology", () => {
      render(<Checkbox label="Label" checked />);
      const icon = screen.getByTestId("check-icon");

      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByRole("checkbox")).toHaveAttribute(
        "data-state",
        "checked",
      );
    });

    it("should fill the box with the primary colour and scale the mark in", () => {
      render(<Checkbox label="Label" checked />);

      expect(screen.getByRole("checkbox")).toHaveClass(
        "data-[state=checked]:bg-gi-primary",
        "transition-colors",
        "duration-300",
        "motion-reduce:transition-none",
      );
      expect(
        screen
          .getByRole("checkbox")
          .querySelector("[data-slot='checkbox-indicator']"),
      ).toHaveClass(
        "data-[state=checked]:animate-in",
        "data-[state=checked]:zoom-in-50",
        "data-[state=unchecked]:animate-out",
        "motion-reduce:animate-none",
      );
    });
  });

  describe("when it is not ticked", () => {
    it("should show no check mark", () => {
      render(<Checkbox label="Label" checked={false} />);

      expect(screen.queryByTestId("check-icon")).not.toBeInTheDocument();
    });

    it("should show the mark once it is clicked, and hide it on the next click", async () => {
      const user = userEvent.setup();
      render(<Checkbox label="Label" />);

      await user.click(screen.getByRole("checkbox"));
      expect(screen.getByTestId("check-icon")).toBeInTheDocument();

      await user.click(screen.getByRole("checkbox"));
      expect(screen.queryByTestId("check-icon")).not.toBeInTheDocument();
    });
  });

  describe("given a size", () => {
    it("should draw a 14 px box by default and a 20 px box when big", () => {
      const { rerender } = render(<Checkbox label="Label" checked />);
      expect(screen.getByRole("checkbox")).toHaveClass("size-3.5");

      rerender(<Checkbox label="Label" size="big" checked />);
      expect(screen.getByRole("checkbox")).toHaveClass("size-5");
      expect(
        screen
          .getByRole("checkbox")
          .querySelector("[data-slot='checkbox-indicator']"),
      ).toHaveClass("[&_svg]:w-3");
    });
  });

  describe("given no label", () => {
    it("should point to no description, as none is rendered without a label", () => {
      render(<Checkbox aria-label="Rowerzysta" secondaryLabel="Lost" />);

      expect(screen.getByRole("checkbox")).not.toHaveAttribute(
        "aria-describedby",
      );
      expect(screen.queryByText("Lost")).not.toBeInTheDocument();
    });

    it("should render the box alone, named by aria-label", () => {
      const { container } = render(<Checkbox aria-label="Rowerzysta" />);

      expect(container.querySelector("label")).toBeNull();
      expect(
        screen.getByRole("checkbox", { name: "Rowerzysta" }),
      ).toBeInTheDocument();
    });

    it("should take its name from a wrapping label, which toggles it", async () => {
      const user = userEvent.setup();
      render(
        <label>
          <span>Rowerzysta</span>
          <Checkbox />
        </label>,
      );
      const checkbox = screen.getByRole("checkbox", { name: "Rowerzysta" });

      await user.click(screen.getByText("Rowerzysta"));
      expect(checkbox).toBeChecked();
    });
  });
});
