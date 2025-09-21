import React, {useState} from 'react'

export default function MoodTracker(){
  const [score, setScore] = useState(3);
  const [note, setNote] = useState('');
  const save = () => {
    // TODO: call API to save mood
    alert('Mood saved (stub). Score: '+score);
  };
  return (
    <div className="card p-4">
      <h3 className="font-semibold text-lg">Daily Check-in</h3>
      <div className="mt-3 flex items-center gap-4">
        {[1,2,3,4,5].map(n=>(
          <button key={n} onClick={()=>setScore(n)} className={`w-12 h-12 rounded-full ${n<=score ? 'bg-gradient-to-br from-brand2 to-brand1 text-white' : 'bg-gray-100'}`}>{['😞','😕','😐','🙂','😄'][n-1]}</button>
        ))}
      </div>
      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Any notes?" className="w-full mt-3 p-2 rounded border"></textarea>
      <div className="mt-3 flex justify-end">
        <button onClick={save} className="px-4 py-2 rounded bg-accent1 text-white">Save</button>
      </div>
    </div>
  )
}
