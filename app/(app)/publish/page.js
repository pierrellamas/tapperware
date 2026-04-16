'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'

const alergenos = ['gluten', 'lácteos', 'frutos secos', 'marisco', 'huevo', 'soja', 'ninguno']
const dietas = ['omnívoro', 'vegano', 'vegetariano', 'halal']
const dias = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom']
const momentos = ['mañana', 'mediodía', 'tarde']

export default function Publicar() {
  const router = useRouter()
  const { showToast } = useApp()
  const [paso, setPaso] = useState(1)
  const [hasPhoto, setHasPhoto] = useState(false)
  const [porciones, setPorciones] = useState(2)
  const [alergenosActivos, setAlergenosActivos] = useState(['ninguno'])
  const [dietaActiva, setDietaActiva] = useState('omnívoro')
  const [diasActivos, setDiasActivos] = useState(['mar', 'jue'])
  const [momentoActivo, setMomentoActivo] = useState('mediodía')
  const [modoIntercambio, setModoIntercambio] = useState('frio')
  const [tieneTapper, setTieneTapper] = useState(true)

  const toggleAlergeno = (a) => {
    if (a === 'ninguno') { setAlergenosActivos(['ninguno']); return }
    setAlergenosActivos(prev => {
      const sinNinguno = prev.filter(x => x !== 'ninguno')
      return sinNinguno.includes(a) ? sinNinguno.filter(x => x !== a) : [...sinNinguno, a]
    })
  }

  const toggleDia = (d) => setDiasActivos(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])

  const handleSubmit = () => {
    router.push('/')
    setTimeout(() => showToast('¡Plato publicado! Tus vecinos ya pueden verlo 🎉'), 300)
  }

  const dots = [1, 2, 3]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="top-bar">
        <button className="icon-btn" onClick={() => paso > 1 ? setPaso(p => p - 1) : router.push('/')}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--negro)' }}>publicar plato</span>
        <button style={{ fontSize: 13, color: 'var(--gris)', fontWeight: 500 }} onClick={() => router.push('/')}>cancelar</button>
      </div>

      {/* Step dots */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '8px 20px', flexShrink: 0 }}>
        {dots.map(d => (
          <div key={d} style={{
            width: d === paso ? 20 : 6,
            height: 6,
            borderRadius: d === paso ? 3 : '50%',
            background: d === paso ? 'var(--verde)' : 'var(--borde)',
            transition: 'all .2s',
          }} />
        ))}
      </div>

      {/* Paso 1: Foto + nombre */}
      {paso === 1 && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 16px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>foto del plato</div>
            {!hasPhoto ? (
              <div
                onClick={() => setHasPhoto(true)}
                style={{
                  height: 160, border: '0.5px dashed var(--borde)', borderRadius: 16,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
                  cursor: 'pointer', background: 'var(--blanco)', transition: 'background .15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--verde-cl)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--blanco)'}
              >
                <div style={{ fontSize: 32 }}>📷</div>
                <div style={{ fontSize: 13, color: 'var(--gris)' }}>toca para añadir una foto</div>
              </div>
            ) : (
              <div style={{
                height: 160, borderRadius: 16,
                background: 'linear-gradient(135deg,var(--verde-cl),#b8e8d0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 56, position: 'relative',
              }}>
                🍛
                <button
                  onClick={() => setHasPhoto(false)}
                  style={{
                    position: 'absolute', top: 10, right: 10,
                    width: 28, height: 28, background: 'rgba(255,255,255,.9)',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14,
                  }}
                >✕</button>
              </div>
            )}

            <div style={{ height: 16 }} />
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>nombre del plato</div>
            <div style={{ marginBottom: 14 }}>
              <input className="field-input" type="text" placeholder="ej: lentejas con chorizo" />
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>descripción breve</div>
            <div style={{ marginBottom: 14 }}>
              <textarea className="field-textarea" placeholder="cómo lo haces, de dónde viene la receta…" />
            </div>
          </div>
          <div style={{ padding: '12px 16px 8px' }}>
            <button className="btn-primary" onClick={() => setPaso(2)}>siguiente →</button>
          </div>
        </>
      )}

      {/* Paso 2: Ingredientes */}
      {paso === 2 && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 16px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>ingredientes principales</div>
            <div style={{ marginBottom: 14 }}>
              <textarea className="field-textarea" style={{ height: 70 }} placeholder="ej: lentejas, chorizo, cebolla, zanahoria…" />
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>alérgenos presentes</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {alergenos.map(a => (
                <button key={a} className={`toggle-opt ${alergenosActivos.includes(a) ? 'sel' : ''}`} onClick={() => toggleAlergeno(a)}>{a}</button>
              ))}
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>dieta</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {dietas.map(d => (
                <button key={d} className={`toggle-opt ${dietaActiva === d ? 'sel' : ''}`} onClick={() => setDietaActiva(d)}>{d}</button>
              ))}
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>porciones</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--blanco)', border: '0.5px solid var(--borde)', borderRadius: 12, padding: '0 14px', height: 48 }}>
              <button
                onClick={() => setPorciones(p => Math.max(1, p - 1))}
                style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: 'var(--fondo)', fontSize: 20, color: 'var(--negro)' }}
              >−</button>
              <div style={{ fontSize: 18, fontWeight: 500, flex: 1, textAlign: 'center', color: 'var(--negro)' }}>{porciones}</div>
              <button
                onClick={() => setPorciones(p => Math.min(8, p + 1))}
                style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: 'var(--fondo)', fontSize: 20, color: 'var(--negro)' }}
              >+</button>
            </div>
          </div>
          <div style={{ padding: '12px 16px 8px', display: 'flex', gap: 8 }}>
            <button className="btn-ghost" style={{ flex: .4 }} onClick={() => setPaso(1)}>← atrás</button>
            <button className="btn-primary" style={{ flex: .6 }} onClick={() => setPaso(3)}>siguiente →</button>
          </div>
        </>
      )}

      {/* Paso 3: Entrega */}
      {paso === 3 && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 16px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>modo de intercambio</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button className={`mode-btn ${modoIntercambio === 'frio' ? 'active' : ''}`} onClick={() => setModoIntercambio('frio')}>❄️ modo frío</button>
              <button className={`mode-btn ${modoIntercambio === 'calido' ? 'active' : ''}`} onClick={() => setModoIntercambio('calido')}>🤝 modo cálido</button>
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>días disponibles</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {dias.map(d => (
                <button key={d} className={`toggle-opt ${diasActivos.includes(d) ? 'sel' : ''}`} onClick={() => toggleDia(d)}>{d}</button>
              ))}
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>momento preferido</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {momentos.map(m => (
                <button key={m} className={`toggle-opt ${momentoActivo === m ? 'sel' : ''}`} onClick={() => setMomentoActivo(m)}>{m}</button>
              ))}
            </div>

            <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--gris)', marginBottom: 6 }}>¿tienes un tapper disponible para el receptor?</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <button className={`toggle-opt ${tieneTapper ? 'sel' : ''}`} onClick={() => setTieneTapper(true)}>sí</button>
              <button className={`toggle-opt ${!tieneTapper ? 'sel' : ''}`} onClick={() => setTieneTapper(false)}>no, traer propio</button>
            </div>
          </div>
          <div style={{ padding: '12px 16px 8px', display: 'flex', gap: 8 }}>
            <button className="btn-ghost" style={{ flex: .4 }} onClick={() => setPaso(2)}>← atrás</button>
            <button className="btn-primary" style={{ flex: .6 }} onClick={handleSubmit}>publicar plato</button>
          </div>
        </>
      )}
    </div>
  )
}
