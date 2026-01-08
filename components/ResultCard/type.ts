import type { BuyerData } from "@/hooks/useCheckBuyerStatus"

export interface ResultCardProps {
  data: BuyerData
  onReset: () => void
}
