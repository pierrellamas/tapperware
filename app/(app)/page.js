'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { platos, filtros } from '@/lib/data'

export default function Inicio() {
  const { user } = useUser()
  const [filtroActivo, setFiltroActivo] = useState('todos')

  const nombre = user?.firstName || 'tú'

  const platosFiltrados = platos.filter(p => {
    if (filtroActivo === 'todos') return true
    if (filtroActivo === '🌱 vegano') return p.tags.includes('vegano') || p.dieta === 'vegano'
    if (filtroActivo === '☪️ halal') return p.tags.includes('halal') || p.dieta === 'halal'
    if (filtroActivo === '🌾 sin gluten') return p.tags.includes('sin gluten')
    if (filtroActivo === '❄️ modo frío') return p.modo === 'frio'
    return true
  })

  const destacados = platos.slice(0, 3)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="top-bar">
        <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--negro)' }}>tapperware</span>
        <Link href="/profile" className="icon-btn">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </Link>
      </div>

      {/* Chips */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px 4px', overflowX: 'auto', flexShrink: 0 }}>
        {filtros.map(f => (
          <button
            key={f}
            className={`chip ${filtroActivo === f ? 'active' : ''}`}
            onClick={() => setFiltroActivo(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Scroll */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px' }}>
        {/* Greeting */}
        <div style={{ padding: '16px 0 4px' }}>
          <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--negro)', lineHeight: 1.2 }}>
            hola, {nombre} 👋
          </div>
          <div style={{ fontSize: 14, color: 'var(--gris)', marginTop: 2 }}>
            {platosFiltrados.length} platos cerca de ti
          </div>
        </div>

        {/* Destacados */}
        {filtroActivo === 'todos' && (
          <>
            <div className="sec-label">destacados</div>
            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '2px 0 8px' }}>
              {destacados.map(p => (
                <Link key={p.id} href={`/dish/${p.id}`} className="h-card">
                  <div style={{ height: 100, background: 'linear-gradient(135deg,var(--verde-cl),var(--borde))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
                    {p.emoji}
                  </div>
                  <div style={{ padding: '8px 10px' }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--negro)' }}>{p.nombre}</div>
                    <div style={{ fontSize: 11, color: 'var(--gris)' }}>{p.distancia} · {p.autor.split(' ')[0]} {p.autor.split(' ')[1]?.[0]}.</div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Lista */}
        <div className="sec-label">
          {filtroActivo === 'todos' ? 'todos los platos' : `platos · ${filtroActivo}`}
        </div>

        {platosFiltrados.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--gris)', fontSize: 14, padding: '40px 0' }}>
            No hay platos con este filtro todavía
          </div>
        )}

        {platosFiltrados.map(p => (
          <Link key={p.id} href={`/dish/${p.id}`} className="dish-card" style={{ display: 'block', textDecoration: 'none' }}>
            <div style={{ height: 140, background: 'linear-gradient(135deg,var(--verde-cl) 0%,var(--borde) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, position: 'relative' }}>
              {p.emoji}
              <span style={{
                position: 'absolute', top: 10, right: 10,
                fontSize: 10, fontWeight: 500, padding: '3px 9px', borderRadius: 20,
                background: p.modo === 'frio' ? 'rgba(247,246,242,.9)' : 'rgba(232,247,240,.9)',
                color: p.modo === 'frio' ? 'var(--gris)' : 'var(--verde-os)',
              }}>
                {p.modo === 'frio' ? 'modo frío' : 'modo cálido'}
              </span>
            </div>
            <div style={{ padding: '12px 14px' }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--negro)', marginBottom: 4 }}>{p.nombre}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--gris)' }}>{p.distancia} · {p.autor} · ★ {p.rating}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: 'var(--fondo)', color: 'var(--gris)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
