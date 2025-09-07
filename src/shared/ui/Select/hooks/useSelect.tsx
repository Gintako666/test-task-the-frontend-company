import { ComponentProps, useState } from "react";

export type SelectProps = Omit<
  ComponentProps<"select">,
  "ref" | "defaultValue" | "onChange" | "value"
> & {
  placeholder?: string;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  disabled?: boolean;
  className?: string;
  withoutClear?: boolean;
  children?: React.ReactNode;
};

export const useSelect = ({
  defaultValue,
  onChange,
  value,
}: Pick<SelectProps, "value" | "defaultValue" | "onChange">) => {
  const [valueLocal, setValueLocal] = useState(defaultValue);

  const onValueChange = (newValue: string) => {
    setValueLocal(newValue);
    onChange?.(newValue);
  };

  const clear = () => {
    setValueLocal(null);
    onChange?.(null);
  };

  return { clear, onValueChange, value: value || valueLocal };
};
