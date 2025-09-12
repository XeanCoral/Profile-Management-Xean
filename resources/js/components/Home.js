import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div id="homepage" className="container text-center py-5">
        <h1>Welcome to Xean</h1>
        <p>This is the home page of the Xean application.</p>
        <div className="mt-3">
            <Link to="/" className="btn btn-primary">Go to Profile Management</Link>
        </div>
    </div>
  )
}
