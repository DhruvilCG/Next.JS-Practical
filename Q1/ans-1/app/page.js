import Link from 'next/link'

const articles = [
  { id: 1, title: "Getting Started with Next.js", excerpt: "Learn the fundamentals of Next.js...", author: "John Doe", date: "2024-01-15", content: "Next.js is a powerful React framework..." },
  { id: 2, title: "Understanding React Server Components", excerpt: "Explore server-side rendering...", author: "Jane Smith", date: "2024-01-20", content: "React Server Components represent..." },
  { id: 3, title: "Building Dynamic Routes in Next.js", excerpt: "Master creating dynamic routes...", author: "Mike Johnson", date: "2024-01-25", content: "Dynamic routing allows flexible URL..." },
  { id: 4, title: "State Management with Zustand", excerpt: "Manage app state efficiently...", author: "Sarah Wilson", date: "2024-02-01", content: "Zustand provides a lightweight..." },
  { id: 5, title: "Optimizing Performance in Next.js", excerpt: "Improve performance of your app...", author: "Alex Chen", date: "2024-02-05", content: "Performance optimization is crucial..." },
  { id: 6, title: "Working with API Routes", excerpt: "Build backend features with Next.js...", author: "Emily Davis", date: "2024-02-10", content: "API routes allow you to build full-stack apps..." },
]

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1>Welcome to Our Blog</h1>
        <p>Discover amazing articles about web development, React, and Next.js</p>
      </section>

      <section className="articles-grid">
        {articles.map(article => (
          <Link key={article.id} href={`/articles/${article.id}`} className="article-card">
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <div className="article-meta">
              <span>By {article.author}</span>
              <span>{article.date}</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}

export { articles }