import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div style={{
      minHeight: '100dvh',
      background: '#1C1C1A',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      gap: 32,
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 28, letterSpacing: '-.01em' }}>
          <span style={{ fontWeight: 400, color: '#fff' }}>t</span>
          <span style={{ fontWeight: 500, color: '#2D9E6B' }}>app</span>
          <span style={{ fontWeight: 400, color: '#fff' }}>erware</span>
        </div>
        <div style={{ fontSize: 13, color: '#555', marginTop: 6, letterSpacing: '.04em', textTransform: 'uppercase' }}>
          lavapíes, madrid
        </div>
      </div>
      <SignIn />
    </div>
  )
}
