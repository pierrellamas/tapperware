'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { platos } from '@/lib/data'
import { useApp } from '@/lib/AppContext'

export default function Detalle() {
  const { id } = useParams()
  const router = useRouter()
  const { agregarIntercambio, showToast } = useApp()
  const [modo, setModo] = useState(null)

  const plato = platos.find(p => p.id === id)

  if (!plato) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--gris)' }}>
        Plato no encontrado
      </div>
    )
  }

  const modoActivo = modo || plato.modo

  const handleSolicitar = () => {
    const intId = agregarIntercambio(plato)
    showToast(`Petición enviada a ${plato.autor.split(' ')[0]} — ahora mándale un mensaje`)
    setTimeout(() => router.push(`/chat/${intId}`), 1000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Imagen */}
      <div style={{
        height: 200, flexShrink: 0,
        background: 'linear-gradient(135deg,var(--verde-cl) 0%,#c8eeda 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 64, position: 'relative',
      }}>
        {plato.emoji}
        <button
          className="icon-btn"
          onClick={() => router.back()}
          style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(255,255,255,.85)', borderRadius: 10 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
      </div>

      {/* Scroll */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        <div style={{ padding: '20px 0 0' }}>
          <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--negro)', marginBottom: 4 }}>{plato.nombre}</div>
          <div style={{ fontSize: 14, color: 'var(--gris)', marginBottom: 16 }}>
            {plato.autor} · {plato.distancia} de ti · ★ {plato.rating} ({plato.numIntercambios} intercambios)
          </div>

          {/* Descripción */}
          {plato.descripcion && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>sobre este plato</div>
              <div style={{ fontSize: 14, color: 'var(--negro)', lineHeight: 1.5 }}>{plato.descripcion}</div>
            </div>
          )}

          {/* Ingredientes */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>ingredientes</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {plato.ingredientes.map(i => (
                <span key={i} style={{ fontSize: 13, padding: '4px 10px', background: 'var(--fondo)', borderRadius: 8, color: 'var(--negro)' }}>{i}</span>
              ))}
            </div>
          </div>

          {/* Alérgenos */}
          {plato.alergenos.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>alérgenos</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {plato.alergenos.map(a => (
                  <span key={a} style={{ fontSize: 13, padding: '4px 10px', background: '#FFF8E7', borderRadius: 8, color: '#7A4F00' }}>⚠️ {a}</span>
                ))}
              </div>
            </div>
          )}

          {/* Modo intercambio */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>modo de intercambio</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={`mode-btn ${modoActivo === 'frio' ? 'active' : ''}`} onClick={() => setModo('frio')}>❄️ modo frío</button>
              <button className={`mode-btn ${modoActivo === 'calido' ? 'active' : ''}`} onClick={() => setModo('calido')}>🤝 modo cálido</button>
            </div>
            <div style={{ fontSize: 12, color: 'var(--gris)', marginTop: 8 }}>
              {modoActivo === 'frio' ? 'recogida en un punto neutro acordado' : 'uno de los dos ofrece recogida en su portal'}
            </div>
          </div>

          {/* Disponibilidad */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>disponibilidad</div>
            <div style={{ fontSize: 15, color: 'var(--negro)' }}>
              {plato.porciones} porciones · {plato.dias.join(', ')}
            </div>
          </div>

          {/* Valoraciones */}
          {plato.valoraciones.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 8 }}>valoraciones</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {plato.valoraciones.map((v, i) => (
                  <div key={i} style={{ fontSize: 13, color: 'var(--gris)' }}>
                    <div>{'⭐'.repeat(v.estrellas)}</div>
                    <div style={{ marginTop: 4 }}>"{v.texto}" · {v.autor}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ height: 16 }} />
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 20px 8px', flexShrink: 0 }}>
        <button className="btn-primary" onClick={handleSolicitar}>
          solicitar intercambio
        </button>
      </div>
    </div>
  )
}
