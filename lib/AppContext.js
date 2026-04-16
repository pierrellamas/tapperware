'use client'
import { createContext, useContext, useState, useCallback } from 'react'
import { intercambiosMock } from './data'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [intercambios, setIntercambios] = useState(intercambiosMock)
  const [toastMsg, setToastMsg] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  const showToast = useCallback((msg) => {
    setToastMsg(msg)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2800)
  }, [])

  const agregarIntercambio = useCallback((plato) => {
    const nuevo = {
      id: 'int_' + Date.now(),
      platoId: plato.id,
      platoNombre: plato.nombre,
      emoji: plato.emoji,
      autor: plato.autor,
      fecha: 'por confirmar',
      modo: plato.modo === 'frio' ? 'frío' : 'cálido',
      lugar: '',
      estado: 'pendiente',
      mensajes: [],
    }
    setIntercambios(prev => [nuevo, ...prev])
    return nuevo.id
  }, [])

  const enviarMensaje = useCallback((intercambioId, texto) => {
    setIntercambios(prev => prev.map(i => {
      if (i.id !== intercambioId) return i
      const nuevoMensaje = { de: 'yo', texto, hora: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }) }
      return { ...i, mensajes: [...i.mensajes, nuevoMensaje] }
    }))

    // Respuesta automática mock después de 1.5s
    setTimeout(() => {
      setIntercambios(prev => prev.map(i => {
        if (i.id !== intercambioId) return i
        const respuesta = {
          de: 'otro',
          texto: '¡Perfecto! Te confirmo el intercambio. Quedamos en el portal a mediodía 🙌',
          hora: new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }),
        }
        return {
          ...i,
          estado: 'confirmado',
          fecha: 'mañana a mediodía',
          mensajes: [...i.mensajes, respuesta],
        }
      }))
    }, 1500)
  }, [])

  return (
    <AppContext.Provider value={{ intercambios, agregarIntercambio, enviarMensaje, showToast }}>
      {children}
      <div className={`toast ${toastVisible ? 'show' : ''}`}>{toastMsg}</div>
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider')
  return ctx
}
