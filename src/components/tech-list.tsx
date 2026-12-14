export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item) => <li key={item} className="tech-tag">{item}</li>)}
    </ul>
  );
}
