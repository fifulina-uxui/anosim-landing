import { cn } from '@/lib/utils'

/* Размеры кнопки по дизайн-системе Anosim (Figma Button → Size: sm / md / lg).
 * Размер medium в DS переименован в md — в коде используем тот же токен 'md'.
 *  sm: 32px высота, px-12px, шрифт 12/16
 *  md: 40px высота, px-16px, шрифт 14/20 (бывш. medium)
 *  lg: 48px высота, px-32px, шрифт 16/24 */
export type DsButtonSize = 'sm' | 'md' | 'lg'

const dsButtonSizes: Record<DsButtonSize, string> = {
  sm: 'h-8 px-3 text-xs leading-4',
  md: 'h-10 px-4 text-sm leading-5',
  lg: 'h-12 px-8 text-base leading-6',
}

export function dsButtonClass(
  size: DsButtonSize,
  className?: string,
  variant: 'primary' | 'outline' = 'primary',
): string {
  const base =
    variant === 'outline'
      ? 'flex items-center rounded-full border border-brand-600 font-medium text-brand-600 transition-colors hover:bg-button-enable-bg-500/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500'
      : 'flex items-center rounded-full bg-button-enable-bg font-medium text-white transition-colors hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500'
  return cn(base, dsButtonSizes[size], className)
}
