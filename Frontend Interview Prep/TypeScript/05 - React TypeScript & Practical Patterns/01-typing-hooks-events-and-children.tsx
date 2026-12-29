import React, { useRef, useState } from "react";

/**
 * Topic: ComponentPropsWithoutRef, Typed Events & DOM Refs in React TypeScript
 */
interface CustomButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "ghost";
}

export function Button({ variant = "primary", children, ...rest }: CustomButtonProps) {
  return (
    <button data-variant={variant} {...rest}>
      {children}
    </button>
  );
}

export function TypedInputForm({ onSave }: { onSave: (text: string) => void }) {
  const [text, setText] = useState<string>("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(text);
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} value={text} onChange={handleChange} />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </form>
  );
}
