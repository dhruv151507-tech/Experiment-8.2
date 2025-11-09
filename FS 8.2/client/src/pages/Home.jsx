import React from 'react'
export default function Home() {
  return (
    <div>
      <h1>Welcome</h1>
      <p>This demo shows <strong>protected routes with JWT</strong>. Use the Login page, then open the Dashboard.</p>
      <p>Demo credentials:</p>
      <ul>
        <li>Email: <code>demo@site.com</code></li>
        <li>Password: <code>secret123</code></li>
      </ul>
    </div>
  )
}
