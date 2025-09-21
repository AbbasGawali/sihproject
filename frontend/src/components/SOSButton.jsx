import React from 'react'

export default function SOSButton(){
  const callHelp = ()=> {
    // In production, open dialing UI or show helpline numbers.
    alert('If this is an emergency, call your local helpline immediately. (stub)');
  };
  return (
    <div className="fixed right-6 bottom-6">
      <button onClick={callHelp} className="px-5 py-4 rounded-full bg-red-500 text-white shadow-lg">SOS</button>
    </div>
  )
}
