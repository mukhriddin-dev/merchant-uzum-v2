import type { Language } from "@/components/LanguageSwitch/type"
import type { AvailablePeriod } from "@/hooks/useCheckBuyerStatus"

export interface PeriodChipsProps {
  periods: AvailablePeriod[]
  selectedId: number | null
  onSelect: (id: number) => void
  language: Language
}
