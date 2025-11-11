import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '4rem', color: '#0070f3', marginBottom: '1rem' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          color: '#0070f3',
          textDecoration: 'none',
          padding: '0.75rem 1.5rem',
          border: '1px solid #0070f3',
          borderRadius: '4px',
        }}
      >
        Go back home
      </Link>
    </div>
  )
}