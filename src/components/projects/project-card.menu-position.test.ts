import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * 2026-12-19 (Boss): sürüm/indirme menüsü butondan kopuk, kartın içinde
 * açılıyordu. Kök neden: menü boyutu sabit 288x320 SANILIYORDU; içerik kısa
 * olunca 320px yukarı kaydırıyordu. Gerçek ölçüm zorunlu.
 */
describe('project-card · indirme menüsü konumu', () => {
  const src = readFileSync(
    join(process.cwd(), 'src/components/projects/project-card.tsx'),
    'utf8',
  )

  it('sabit MENU_W / MENU_H tahmini yok', () => {
    expect(src).not.toContain('MENU_W =')
    expect(src).not.toContain('MENU_H =')
  })

  it('menünün gerçek boyutu offsetWidth/offsetHeight ile ölçülüyor', () => {
    expect(src).toContain('menu.offsetWidth')
    expect(src).toContain('menu.offsetHeight')
  })

  it('ölçüm bitene kadar menü gizli (visibility:hidden)', () => {
    expect(src).toContain('visibility: pos.ready ? \'visible\' : \'hidden\'')
  })

  it('konumlandırma kritik stilleri inline (CSS utility üretilmiyor)', () => {
    // Üretim CSS'inde `fixed` / `w-72` / `z-[1000]` sınıfları yok; sınıfa
    // güvenince menü position:static kalıp sayfa akışına düşüyordu.
    expect(src).toContain('position: \'fixed\'')
    expect(src).toContain('zIndex: 1000')
    expect(src).toContain('width: 288')
  })

  it('yatay hiza chevron sol kenarı (r.left), wrapper solu değil', () => {
    expect(src).toContain('const dividerX = r.left')
    expect(src).not.toContain('const dividerX = wrapLeft')
  })
})
