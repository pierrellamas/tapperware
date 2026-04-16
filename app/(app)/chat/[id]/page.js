'use client'
import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'

export default function Chat() {
  const { id } = useParams()
  const router = useRouter()
  const { intercambios, enviarMensaje } = useApp()
  const [texto, setTexto] = useState('')
  const bottomRef = useRef(null)

  const intercambio = intercambios.find(i => i.id === id)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [intercambio?.mensajes])

  if (!intercambio) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--gris)' }}>
        Conversación no encontrada
      </div>
    )
  }

  const handleEnviar = () => {
    const t = texto.trim()
    if (!t) return
    setTexto('')
    enviarMensaje(id, t)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleEnviar()
    }
  }

  const estadoColor = {
    pendiente: { bg: '#FFF8E7', color: '#7A4F00' },
    confirmado: { bg: 'var(--verde-cl)', color: 'var(--verde-os)' },
    completado: { bg: 'var(--fondo)', color: 'var(--gris)' },
  }[intercambio.estado] || {}

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="top-bar" style={{ borderBottom: '0.5px solid var(--borde)' }}>
        <button className="icon-btn" onClick={() => router.back()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--negro)' }}>
            {intercambio.emoji} {intercambio.platoNombre}
          </div>
          <div style={{ fontSize: 12, color: 'var(--gris)' }}>{intercambio.autor}</div>
        </div>
        <span className="status-chip" style={{ background: estadoColor.bg, color: estadoColor.color }}>
          {intercambio.estado}
        </span>
      </div>

      {/* Mensajes */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {/* Info de contexto */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div style={{
            display: 'inline-block',
            background: 'var(--fondo)',
            border: '0.5px solid var(--borde)',
            borderRadius: 10,
            padding: '8px 14px',
            fontSize: 12,
            color: 'var(--gris)',
          }}>
            Intercambio con {intercambio.autor} · {intercambio.modo === 'frío' ? '❄️ modo frío' : '🤝 modo cálido'}
          </div>
        </div>

        {intercambio.mensajes.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--gris)', fontSize: 14, padding: '20px 0' }}>
            Manda un mensaje para arrancar el intercambio
          </div>
        )}

        {intercambio.mensajes.map((m, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: m.de === 'yo' ? 'flex-end' : 'flex-start',
            marginBottom: 10,
          }}>
            <div style={{
              maxWidth: '75%',
              background: m.de === 'yo' ? 'var(--verde)' : 'var(--blanco)',
              color: m.de === 'yo' ? 'var(--negro)' : 'var(--negro)',
              border: m.de === 'yo' ? 'none' : '0.5px solid var(--borde)',
              borderRadius: m.de === 'yo' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              padding: '10px 14px',
            }}>
              <div style={{ fontSize: 14, lineHeight: 1.4 }}>{m.texto}</div>
              <div style={{ fontSize: 10, color: m.de === 'yo' ? 'rgba(17,17,16,.5)' : 'var(--gris)', marginTop: 4, textAlign: 'right' }}>{m.hora}</div>
            </div>
          </div>
        ))}

        {/* Mensaje de confirmación */}
        {intercambio.estado === 'confirmado' && (
          <div style={{ textAlign: 'center', margin: '16px 0' }}>
            <div style={{
              display: 'inline-block',
              background: 'var(--verde-cl)',
              borderRadius: 10,
              padding: '8px 14px',
              fontSize: 12,
              color: 'var(--verde-os)',
              fontWeight: 500,
            }}>
              ✓ Intercambio confirmado · {intercambio.fecha}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: '12px 16px',
        borderTop: '0.5px solid var(--borde)',
        background: 'var(--blanco)',
        display: 'flex',
        gap: 10,
        alignItems: 'flex-end',
        flexShrink: 0,
      }}>
        <textarea
          className="field-textarea"
          style={{ flex: 1, height: 44, minHeight: 44, maxHeight: 100, resize: 'none' }}
          placeholder="Escribe un mensaje…"
          value={texto}
          onChange={e => setTexto(e.target.value)}
          onKeyDown={handleKey}
        />
        <button
          onClick={handleEnviar}
          disabled={!texto.trim()}
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: texto.trim() ? 'var(--verde)' : 'var(--borde)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background .15s',
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
