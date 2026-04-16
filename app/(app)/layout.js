'use client'
import { AppProvider } from '@/lib/AppContext'
import TabBar from '@/components/TabBar'

export default function AppLayout({ children }) {
  return (
    <AppProvider>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100dvh',
        maxWidth: '430px',
        margin: '0 auto',
        background: 'var(--fondo)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
        <TabBar />
      </div>
    </AppProvider>
  )
}
