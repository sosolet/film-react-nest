export function serialize(value: unknown): string {
  if (typeof value === 'string') return value;
  return (
    JSON.stringify(value, (_key, item) =>
      item instanceof Error
        ? { name: item.name, message: item.message, stack: item.stack }
        : item,
    ) ?? String(value)
  );
}
