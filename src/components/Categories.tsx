export function Categories({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((c) => (
        <span key={c} className="whitespace-nowrap rounded-full border border-line bg-chip px-2.5 py-0.5 text-[0.92rem]">
          {c}
        </span>
      ))}
    </div>
  );
}
