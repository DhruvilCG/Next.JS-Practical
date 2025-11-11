import './globals.css'

export const metadata = {
  title: 'Next.js API Demo',
  description: 'Demonstration of Next.js API routes with student data',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  )
}