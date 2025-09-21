import React, {useState} from 'react'

export default function Community(){
  const [posts, setPosts] = useState([
    {id:1, content:'Feeling stressed about exams. Any tips?', anonymous:true},
    {id:2, content:'Tried a breathing exercise, felt calmer!', anonymous:true}
  ]);
  const [text, setText] = useState('');
  const submit = () => {
    setPosts(p=>[{id:Date.now(), content:text, anonymous:true}, ...p]);
    setText('');
  };
  return (
    <div className="card p-4">
      <h3 className="font-semibold text-lg">Peer Support (Anonymous)</h3>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Share anonymously..." className="w-full mt-3 p-2 rounded border"></textarea>
      <div className="mt-2 flex justify-end">
        <button onClick={submit} className="px-4 py-2 rounded bg-brand1 text-white">Post</button>
      </div>
      <div className="mt-4 space-y-3">
        {posts.map(p=>(
          <div key={p.id} className="p-3 border rounded bg-white/80">
            <div className="text-sm text-gray-600">Anonymous</div>
            <div className="mt-1">{p.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
