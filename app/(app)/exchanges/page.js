'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'

const filtros = ['activos', 'completados', 'cancelados']

export default function Intercambios() {
  const { intercambios, showToast } = useApp()
  const [filtro, setFiltro] = useState('activos')

  const activos = intercambios.filter(i => i.estado === 'pendiente' || i.estado === 'confirmado')
  const completados = intercambios.filter(i => i.estado === 'completado')

  const pendientes = activos.filter(i => i.estado === 'pendiente')
  const confirmados = activos.filter(i => i.estado === 'confirmado')

  const handleValorar = (e) => {
    e.preventDefault()
    showToast('valora el intercambio para cerrarlo ⭐')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="top-bar">
        <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--negro)' }}>mis tuppers</span>
        <div style={{ width: 36 }} />
      </div>

      {/* Chips */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px 4px', overflowX: 'auto', flexShrink: 0 }}>
        {filtros.map(f => (
          <button key={f} className={`chip ${filtro === f ? 'active' : ''}`} onClick={() => setFiltro(f)}>
            {f}
          </button>
        ))}
      </div>

      {/* Scroll */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px' }}>
        {filtro === 'activos' && (
          <>
            {activos.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--gris)', fontSize: 14, padding: '40px 0' }}>
                No tienes intercambios activos
              </div>
            )}

            {pendientes.length > 0 && (
              <>
                <div className="sec-label">pendientes</div>
                {pendientes.map(i => (
                  <Link key={i.id} href={`/chat/${i.id}`} className="intercambio-card" style={{ display: 'block', textDecoration: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--negro)' }}>{i.emoji} {i.platoNombre}</div>
                      <span className="status-chip status-pendiente">{i.estado}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gris)' }}>
                      {i.autor} · {i.fecha} · {i.modo === 'frío' ? '❄️ frío' : '🤝 cálido'}{i.lugar ? ` · ${i.lugar}` : ''}
                    </div>
                    {i.mensajes.length > 0 && (
                      <div style={{ fontSize: 12, color: 'var(--verde-os)', marginTop: 6 }}>
                        💬 {i.mensajes[i.mensajes.length - 1].texto.slice(0, 40)}…
                      </div>
                    )}
                  </Link>
                ))}
              </>
            )}

            {confirmados.length > 0 && (
              <>
                <div className="sec-label">confirmados</div>
                {confirmados.map(i => (
                  <Link key={i.id} href={`/chat/${i.id}`} className="intercambio-card" style={{ display: 'block', textDecoration: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--negro)' }}>{i.emoji} {i.platoNombre}</div>
                      <span className="status-chip status-confirmado">{i.estado}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gris)' }}>
                      {i.autor} · {i.fecha} · {i.modo === 'frío' ? '❄️ frío' : '🤝 cálido'}{i.lugar ? ` · ${i.lugar}` : ''}
                    </div>
                  </Link>
                ))}
              </>
            )}
          </>
        )}

        {filtro === 'completados' && (
          <>
            {completados.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--gris)', fontSize: 14, padding: '40px 0' }}>
                Aún no tienes intercambios completados
              </div>
            )}
            {completados.length > 0 && (
              <>
                <div className="sec-label">completados</div>
                {completados.map(i => (
                  <div
                    key={i.id}
                    className="intercambio-card"
                    onClick={i.pendienteValorar ? handleValorar : undefined}
                    style={{ cursor: i.pendienteValorar ? 'pointer' : 'default' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--negro)' }}>{i.emoji} {i.platoNombre}</div>
                      <span className="status-chip status-completado">{i.estado}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gris)' }}>
                      {i.autor} · {i.fecha}
                      {i.pendienteValorar && <span style={{ color: 'var(--verde-os)', marginLeft: 6 }}>★ pendiente de valorar →</span>}
                    </div>
                  </div>
                ))}
              </>
            )}
          </>
        )}

        {filtro === 'cancelados' && (
          <div style={{ textAlign: 'center', color: 'var(--gris)', fontSize: 14, padding: '40px 0' }}>
            No tienes intercambios cancelados
          </div>
        )}
      </div>
    </div>
  )
}
