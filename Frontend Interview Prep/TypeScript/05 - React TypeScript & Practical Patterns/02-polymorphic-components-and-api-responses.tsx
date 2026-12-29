import React from "react";

/**
 * Topic: Type-Safe Generic List Component + Polymorphic `as` Component
 */
interface ListProps<T> {
  items: readonly T[];
  getKey: (item: T) => React.Key;
  renderItem: (item: T) => React.ReactNode;
}

export function GenericList<T>({ items, getKey, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

type PolymorphicProps<E extends React.ElementType, P = object> = P & {
  as?: E;
} & Omit<React.ComponentPropsWithoutRef<E>, keyof P | "as">;

export function Text<E extends React.ElementType = "span">({
  as,
  children,
  ...rest
}: PolymorphicProps<E, { children: React.ReactNode }>) {
  const Component = as || "span";
  return <Component {...rest}>{children}</Component>;
}
