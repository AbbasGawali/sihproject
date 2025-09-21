import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="card p-6">
        <h1 className="text-3xl font-bold">Welcome to MindHub</h1>
        <p className="mt-3 text-gray-600">An open-source student mental health companion — empathetic chatbot, mood tracking, journaling, community and resources.</p>
        <div className="mt-4">
          <Link to="/dashboard" className="px-4 py-2 rounded bg-brand1 text-white">Go to Dashboard</Link>
        </div>
      </div>
      <div className="card p-6">
        <h3 className="font-semibold">Why this helps</h3>
        <ul className="mt-2 list-disc ml-5 text-gray-700">
          <li>Non-judgmental 24/7 buddy</li>
          <li>Anonymous peer support</li>
          <li>Offline-friendly design</li>
        </ul>
      </div>
    </div>
  )
}
