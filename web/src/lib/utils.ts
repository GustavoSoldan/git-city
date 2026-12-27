import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(value: number, locale: string): string {
  return value.toLocaleString(locale)
}

export function formatSize(kilobytes: number, locale: string): string {
  if (kilobytes < 1024) return `${formatNumber(kilobytes, locale)} KB`
  const megabytes = (kilobytes / 1024).toLocaleString(locale, {
    maximumFractionDigits: 1,
  })
  return `${megabytes} MB`
}

export function daysSince(date: string | null): number {
  if (!date) return Infinity
  return Math.max(0, (Date.now() - new Date(date).getTime()) / 86_400_000)
}

export function formatTimeAgo(date: string, locale: string): string {
  const days = Math.floor(daysSince(date))
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  if (days < 30) return formatter.format(-days, 'day')
  if (days < 365) return formatter.format(-Math.floor(days / 30), 'month')
  return formatter.format(-Math.floor(days / 365), 'year')
}
