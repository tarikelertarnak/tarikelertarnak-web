'use client'

import type { ButtonProps } from '@/components/ui/button'
import type { CvDoc } from '@/lib/cv'
import { useLocale, useT } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { cn } from '@/components/ui/cn'
import { EyeIcon } from '@/components/ui/icons'

/**
 * CV butonu — TEK düğme (Boss 2026-12-19: "combobox gibiydi, tek butondu").
 * Birden fazla dil kaydı olsa bile arama/dropdown YOK: sayfa dilindeki CV,
 * yoksa listedeki ilk CV aynı sekmede açılır.
 *
 * `ponytail: 5-6 kayıt için useMemo gerekmez; find() yeterli.`
 */
export function CvPicker({
  cvs,
  wide = false,
  ...rest
}: { cvs: CvDoc[], wide?: boolean } & Omit<ButtonProps, 'href' | 'onClick' | 'children'>) {
  const { t } = useT()
  const { locale } = useLocale()
  const cv = cvs.find(c => c.lang === locale) ?? cvs[0]
  const href = cv?.href ?? '/cv/tarikeler-cv.pdf'

  return (
    <Button
      {...rest}
      href={href}
      startContent={rest.startContent ?? <EyeIcon size={18} />}
      className={cn(rest.className, wide && 'w-full justify-center')}
    >
      {t('about.cvView')}
    </Button>
  )
}
