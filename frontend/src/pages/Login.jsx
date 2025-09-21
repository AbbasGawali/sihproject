import React from 'react'

export default function Login(){
  return (
    <div className="max-w-md mx-auto card p-6">
      <h3 className="text-xl font-semibold">Login</h3>
      <input placeholder="Email" className="w-full mt-3 p-2 rounded border" />
      <input placeholder="Password" type="password" className="w-full mt-3 p-2 rounded border" />
      <div className="mt-3 flex justify-end">
        <button className="px-4 py-2 rounded bg-brand1 text-white">Login</button>
      </div>
    </div>
  )
}
