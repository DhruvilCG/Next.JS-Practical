import Link from 'next/link'
import { notFound } from 'next/navigation'
import { articles } from '../../page'

export default async function ArticlePage({ params }) {
  const { id } = await params

  const article = articles.find(a => a.id === parseInt(id))

  if (!article) {
    notFound()
  }

  return (
    <div className="article-detail">
      <Link href="/" className="back-link">
        ← Back to Articles
      </Link>
      
      <article>
        <header className="article-header">
          <h1>{article.title}</h1>
          <div className="meta">
            <p>By {article.author} • {article.date}</p>
          </div>
        </header>
        
        <div className="article-content">
          <p>{article.content}</p>
          <p>
            This is a detailed view of the article. In a real application, 
            you would have much more content here, potentially loaded from 
            a database or CMS. The dynamic routing allows us to create 
            individual pages for each article using the [id] parameter.
          </p>
          <p>
            Next.js makes it easy to create these dynamic routes by using 
            the file-based routing system. The folder structure 
            <code>app/articles/[id]/page.js</code> automatically creates routes like 
            <code>/articles/1</code>, <code>/articles/2</code>, etc.
          </p>
        </div>
      </article>
    </div>
  )
}