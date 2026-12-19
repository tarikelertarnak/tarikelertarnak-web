import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * 2026-12-19 (Boss): CV butonu combobox'tan TEK düğmeye döndü.
 * Kaynak sözleşmesi: arama/dropdown/chevron yok, tek `href` var.
 */
describe('cv-picker — tek buton', () => {
  const src = readFileSync(
    join(process.cwd(), 'src/components/ui/cv-picker.tsx'),
    'utf8',
  )

  it('combobox yok: ChevronDown / Input / arama durumu yok', () => {
    expect(src).not.toContain('ChevronDownIcon')
    expect(src).not.toContain('<Input')
    expect(src).not.toContain('useState')
  })

  it('tek link var, aynı sekmede açılır (target=_blank yok)', () => {
    expect(src).toContain('href={href}')
    expect(src).not.toContain('target="_blank"')
  })
})
