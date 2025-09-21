import React, {useState} from 'react'

export default function Chatbot(){
  const [messages, setMessages] = useState([
    {from:'bot', text:'Hi — I am your 24/7 Mental Health Buddy. How are you feeling today?'}
  ]);
  const [input, setInput] = useState('');
  const send = async () => {
    if(!input) return;
    const userMsg = {from:'user', text: input};
    setMessages(m=>[...m, userMsg]);
    setInput('');
    // Placeholder: here you would call an AI backend (Anthropic/Claude/OpenAI)
    const botReply = {from:'bot', text: 'Thanks for sharing. Try a 4-4-4 breathing exercise: inhale 4s, hold 4s, exhale 4s.'};
    setTimeout(()=> setMessages(m=>[...m, botReply]), 800);
  };
  return (
    <div className="card p-4 max-w-xl w-full">
      <div className="h-64 overflow-y-auto space-y-2 p-2 border rounded">
        {messages.map((m,i)=>(
          <div key={i} className={m.from==='bot' ? 'text-left text-sm' : 'text-right text-sm'}>
            <div className={m.from==='bot' ? 'inline-block bg-indigo-100 p-2 rounded' : 'inline-block bg-green-100 p-2 rounded'}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type here..." className="flex-1 p-2 rounded border" />
        <button onClick={send} className="px-4 py-2 rounded bg-brand1 text-white">Send</button>
      </div>
    </div>
  )
}
