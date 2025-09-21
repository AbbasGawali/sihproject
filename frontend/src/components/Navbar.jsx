import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="flex items-center justify-between p-4 bg-white/60 backdrop-blur card">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand1 to-brand2 flex items-center justify-center text-white font-bold">mh</div>
        <div>
          <div className="text-lg font-semibold">MindHub</div>
          <div className="text-xs text-gray-500">Student mental wellbeing</div>
        </div>
      </div>
      <div className="space-x-4">
        <Link to="/" className="text-sm font-medium">Home</Link>
        <Link to="/dashboard" className="text-sm font-medium">Dashboard</Link>
        <Link to="/login" className="text-sm font-medium">Login</Link>
      </div>
    </nav>
  )
}
