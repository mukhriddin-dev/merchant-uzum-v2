"use client"

import { User, Wallet, RotateCcw } from "lucide-react"
import type { ResultCardProps } from "./type"

const STATUS_MAP: Record<number, { label: string; bgColor: string; textColor: string }> = {
  0: { label: "Foydalanuvchi topilmadi", bgColor: "bg-gray-100", textColor: "text-gray-700" },
  1: { label: "Ro'yxatdan o'tish talab etiladi", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  2: { label: "Moderatsiya kutilmoqda", bgColor: "bg-blue-100", textColor: "text-blue-700" },
  4: { label: "Tasdiqlangan", bgColor: "bg-green-100", textColor: "text-green-700" },
  5: { label: "Pasport rasmi talab qilinadi", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  8: { label: "Verifikatsiya rad etilgan", bgColor: "bg-red-100", textColor: "text-red-700" },
  9: { label: "Foydalanuvchi bloklangan", bgColor: "bg-red-100", textColor: "text-red-700" },
  10: { label: "Pasport bilan selfi talab qilinadi", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  11: { label: "Propiska sahifasi talab qilinadi", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  12: { label: "Kontakt shaxs qo'shish kerak", bgColor: "bg-amber-100", textColor: "text-amber-700" },
  13: { label: "Shartnoma rasmiylashtirib bo'lmaydi", bgColor: "bg-red-100", textColor: "text-red-700" },
  14: { label: "Vendor'da ruxsat yo'q", bgColor: "bg-red-100", textColor: "text-red-700" },
  403: { label: "Qarzdorlik mavjud", bgColor: "bg-red-100", textColor: "text-red-700" },
}

export function ResultCard({ data, onReset }: ResultCardProps) {
  const formatBalance = (balance: number) => {
    return (
      new Intl.NumberFormat("uz-UZ", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(balance) + " so'm"
    )
  }

  const formatPhone = (phone: string | null) => {
    if (!phone) return "—"
    if (phone.length === 12) {
      return `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5, 8)}-${phone.slice(8, 10)}-${phone.slice(10, 12)}`
    }
    return phone
  }

  const getStatusBadge = () => {
    const status = STATUS_MAP[data.status]
    if (status) {
      return status
    }
    // Fallback for unknown status codes
    return {
      label: data.status_label || `Status ${data.status}`,
      bgColor: "bg-gray-100",
      textColor: "text-gray-700",
    }
  }

  const statusBadge = getStatusBadge()

  // Generate initials from full_name or fallback
  const getInitials = () => {
    // Use phone number last 2 digits as fallback
    if (data.phone && data.phone.length >= 2) {
      return data.phone.slice(-2)
    }
    return "MH"
  }

  return (
    <div className="w-full">
      {/* Section Title */}
      <h2 className="text-lg font-semibold text-foreground mb-4">Natija</h2>

      {/* Result Card */}
      <div className="w-full rounded-2xl bg-card border border-border shadow-sm p-6">
        <div className="flex items-center justify-between gap-6">
          {/* LEFT BLOCK - Avatar + Name + Phone */}
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <User className="h-7 w-7 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">Buyer #{data.id}</p>
              <p className="text-sm text-muted-foreground">{formatPhone(data.phone)}</p>
            </div>
          </div>

          {/* CENTER BLOCK - Limit Info */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Wallet className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Mavjud muddatli to'lov:</p>
              <p className="text-xl font-bold text-primary">{formatBalance(data.balance)}</p>
            </div>
          </div>

          {/* RIGHT BLOCK - Status Badge */}
          <div className="flex items-center gap-4">
            <div className={`rounded-full px-4 py-2 ${statusBadge.bgColor}`}>
              <span className={`text-sm font-semibold ${statusBadge.textColor}`}>{statusBadge.label}</span>
            </div>

            {/* Reset Button */}
            <button
              onClick={onReset}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80"
              title="Qaytadan"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Additional Info Row - Show if has_limit or has_overdue */}
        {(data.has_limit || data.has_overdue_contracts || data.is_in_black_list) && (
          <div className="mt-4 pt-4 border-t border-border flex items-center gap-4 flex-wrap">
            {data.has_limit && (
              <span className="inline-flex items-center gap-1.5 text-sm text-green-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Limit mavjud
              </span>
            )}
            {data.has_overdue_contracts && (
              <span className="inline-flex items-center gap-1.5 text-sm text-red-600">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Kechiktirilgan shartnoma
              </span>
            )}
            {data.is_in_black_list && (
              <span className="inline-flex items-center gap-1.5 text-sm text-red-600">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Qora ro'yxatda
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
