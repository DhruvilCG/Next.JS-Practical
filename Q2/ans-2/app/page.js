import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      <header className="header">
        <h1>Next.js API Demo</h1>
        <p>Demonstration of API routes with student data</p>
      </header>

      <section className="api-section">
        <h2>Students API Endpoint</h2>
        <p>
          This application demonstrates a simple GET API route that returns student data in JSON format.
        </p>

        <Link href="/api/students" className="api-link" target="_blank">
          View API: /api/students
        </Link>

        <div className="code-block">
          <strong>Endpoint:</strong> GET /api/students<br />
          <strong>Response:</strong> JSON array of student objects<br />
          <strong>Data Structure:</strong> {`{ id: number, name: string, course: string }`}
        </div>
      </section>

      <section className="api-section">
        <h2>How to Use</h2>
        <p>You can access the API endpoint in several ways:</p>
        <ul>
          <li>Click the link above to view in browser</li>
          <li>Use fetch() in JavaScript: <code>fetch('/api/students')</code></li>
          <li>Use curl: <code>curl http://localhost:3000/api/students</code></li>
          <li>Use any HTTP client like Postman</li>
        </ul>
      </section>

      <section className="api-section">
        <h2>Sample Response</h2>
        <div className="code-block">
{`[
  {
    "id": 1,
    "name": "Dhruvil",
    "course": "Computer Science"
  },
  {
    "id": 2,
    "name": "Kashyap",
    "course": "Data Science"
  },
  ...
]`}
        </div>
      </section>
    </div>
  )
}