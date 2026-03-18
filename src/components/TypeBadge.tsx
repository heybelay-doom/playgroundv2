import { CONTENT_TYPES, ContentType } from "@/lib/data";

export function TypeBadge({ type }: { type: ContentType }) {
  const def = CONTENT_TYPES.find((t) => t.value === type)!;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${def.color}`}>
      {def.label}
    </span>
  );
}
