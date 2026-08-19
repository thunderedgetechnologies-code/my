import { Check } from "lucide-react"

export function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-charcoal-700">
          <Check
            className="mt-0.5 size-4 shrink-0 text-charcoal-900"
            strokeWidth={1.75}
          />
          {item}
        </li>
      ))}
    </ul>
  )
}
