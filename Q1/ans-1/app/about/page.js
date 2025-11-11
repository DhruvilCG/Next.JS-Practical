export default function AboutPage() {
  return (
    <div>
      <div className="page-header">
        <h1>About Us</h1>
      </div>

      <div className="page-content">
        <p>
          Welcome to our Next.js Routing Demo! This application showcases static and dynamic routes.
        </p>
        <ul>
          <li>Static Routes like this About and Contact page</li>
          <li>Dynamic Routes for each article</li>
          <li>Navigation bar across pages</li>
        </ul>
      </div>
    </div>
  )
}