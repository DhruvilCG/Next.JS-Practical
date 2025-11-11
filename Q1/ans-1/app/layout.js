import './globals.css'
import Navigation from './components/Navigation'

export const metadata = {
  title: 'Next.js Routing Demo',
  description: 'Demonstration of static and dynamic routing in Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="container">{children}</main>
      </body>
    </html>
  )
}