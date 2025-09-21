import React, {useState} from 'react'

export default function Journal(){
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const save = ()=> {
    alert('Journal saved (stub).');
  };
  return (
    <div className="card p-4">
      <h3 className="font-semibold text-lg">Journal</h3>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-2 rounded border mt-3" />
      <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your thoughts..." className="w-full mt-3 p-2 rounded border h-40"></textarea>
      <div className="mt-3 flex justify-end">
        <button onClick={save} className="px-4 py-2 rounded bg-brand2 text-white">Save Entry</button>
      </div>
    </div>
  )
}
