'use client'
import { useUser, useClerk } from '@clerk/nextjs'
import { useApp } from '@/lib/AppContext'

export default function Perfil() {
  const { user } = useUser()
  const { signOut } = useClerk()
  const { intercambios } = useApp()

  const nombre = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : 'Usuario'
  const iniciales = nombre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const completados = intercambios.filter(i => i.estado === 'completado').length
  const activos = intercambios.filter(i => i.estado === 'pendiente' || i.estado === 'confirmado').length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="top-bar">
        <div style={{ width: 36 }} />
        <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--negro)' }}>perfil</span>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 14, borderBottom: '0.5px solid var(--borde)' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'linear-gradient(135deg,var(--verde-cl),var(--verde))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 500, color: 'var(--negro)', flexShrink: 0,
          }}>
            {user?.imageUrl
              ? <img src={user.imageUrl} alt={nombre} style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover' }} />
              : iniciales
            }
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--negro)' }}>{nombre}</div>
            <div style={{ fontSize: 13, color: 'var(--gris)', marginTop: 2 }}>
              {user?.primaryEmailAddress?.emailAddress}
            </div>
            <div style={{ marginTop: 6, display: 'flex', gap: 4 }}>
              <span style={{ fontSize: 13, padding: '4px 10px', background: 'var(--fondo)', borderRadius: 8, color: 'var(--negro)' }}>verificado ✓</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', padding: '16px 20px', borderBottom: '0.5px solid var(--borde)' }}>
          {[
            { num: intercambios.length, label: 'intercambios' },
            { num: '4.8', label: 'valoración' },
            { num: activos, label: 'activos' },
          ].map((s, i, arr) => (
            <div key={s.label} style={{ flex: 1, textAlign: 'center', borderRight: i < arr.length - 1 ? '0.5px solid var(--borde)' : 'none' }}>
              <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--negro)' }}>{s.num}</div>
              <div style={{ fontSize: 11, color: 'var(--gris)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Menú */}
        {[
          { icon: '🍽️', label: 'mis platos publicados' },
          { icon: '⚙️', label: 'preferencias de intercambio' },
          { icon: '🔔', label: 'notificaciones' },
          { icon: '⭐', label: 'tapperware premium · 5€/mes' },
        ].map(item => (
          <div key={item.label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 20px', borderBottom: '0.5px solid var(--borde)',
            cursor: 'pointer', transition: 'background .1s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--fondo)'}
          onMouseLeave={e => e.currentTarget.style.background = ''}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--verde-cl)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                {item.icon}
              </div>
              <span style={{ fontSize: 15, color: 'var(--negro)' }}>{item.label}</span>
            </div>
            <span style={{ color: 'var(--gris)', fontSize: 14 }}>›</span>
          </div>
        ))}

        {/* Cerrar sesión */}
        <div
          style={{
            display: 'flex', alignItems: 'center',
            padding: '14px 20px',
            cursor: 'pointer',
          }}
          onClick={() => signOut({ redirectUrl: '/sign-in' })}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--fondo)'}
          onMouseLeave={e => e.currentTarget.style.background = ''}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--verde-cl)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
              🚪
            </div>
            <span style={{ fontSize: 15, color: 'var(--gris)' }}>cerrar sesión</span>
          </div>
        </div>
      </div>
    </div>
  )
}
