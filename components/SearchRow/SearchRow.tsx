"use client"

import { useCallback, useRef, type ChangeEvent, type KeyboardEvent } from "react"
import type { SearchRowProps } from "./type"

function formatPhoneDisplay(digits: string): string {
  if (!digits) return ""
  // Format: XX XXX-XX-XX
  const parts: string[] = []
  if (digits.length > 0) parts.push(digits.slice(0, 2))
  if (digits.length > 2) parts.push(digits.slice(2, 5))
  if (digits.length > 5) parts.push(digits.slice(5, 7))
  if (digits.length > 7) parts.push(digits.slice(7, 9))

  // Join with dash format: XX XXX-XX-XX
  if (parts.length <= 2) return parts.join(" ")
  return `${parts[0]} ${parts[1]}${parts[2] ? `-${parts[2]}` : ""}${parts[3] ? `-${parts[3]}` : ""}`
}

export function SearchRow({ value, onChange, onSubmit, disabled, isValid }: SearchRowProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      // Remove all non-digits and limit to 9
      const raw = e.target.value.replace(/\D/g, "").slice(0, 9)
      onChange(raw)
    },
    [onChange],
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !disabled && isValid) {
        e.preventDefault()
        onSubmit(value)
      }
    },
    [value, onSubmit, disabled, isValid],
  )

  const handleButtonClick = useCallback(() => {
    if (!disabled && isValid) {
      onSubmit(value)
    }
  }, [value, onSubmit, disabled, isValid])

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Holati</h1>
        <p className="text-sm text-muted-foreground">Mijozning holatini tekshiring</p>
      </div>

      {/* Search Row */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 flex-1 max-w-md items-center rounded-xl border border-border bg-background px-4 shadow-sm">
          <span className="text-base font-medium text-foreground select-none">+998</span>
          <input
            ref={inputRef}
            type="tel"
            inputMode="numeric"
            value={formatPhoneDisplay(value)}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="** ***-**-**"
            className="ml-2 flex-1 bg-transparent text-base font-medium text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
          />
        </div>

        <button
          type="button"
          onClick={handleButtonClick}
          disabled={disabled || !isValid}
          className="h-12 flex-shrink-0 rounded-xl px-6 text-sm font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed"
          style={{
            backgroundColor: isValid && !disabled ? "#6D32FF" : "#9CA3AF",
          }}
        >
          Mijozni tekshirish
        </button>
      </div>
    </div>
  )
}
