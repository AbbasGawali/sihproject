// import React, {useState} from 'react'

// export default function Chatbot(){
//   const [messages, setMessages] = useState([
//     {from:'bot', text:'Hi — I am your 24/7 Mental Health Buddy. How are you feeling today?'}
//   ]);
//   const [input, setInput] = useState('');
//   const send = async () => {
//     if(!input) return;
//     const userMsg = {from:'user', text: input};
//     setMessages(m=>[...m, userMsg]);
//     setInput('');
//     // Placeholder: here you would call an AI backend (Anthropic/Claude/OpenAI)
//     const botReply = {from:'bot', text: 'Thanks for sharing. Try a 4-4-4 breathing exercise: inhale 4s, hold 4s, exhale 4s.'};
//     setTimeout(()=> setMessages(m=>[...m, botReply]), 800);
//   };
//   return (
//     <div className="card p-4 max-w-xl w-full">
//       <div className="h-64 overflow-y-auto space-y-2 p-2 border rounded">
//         {messages.map((m,i)=>(
//           <div key={i} className={m.from==='bot' ? 'text-left text-sm' : 'text-right text-sm'}>
//             <div className={m.from==='bot' ? 'inline-block bg-indigo-100 p-2 rounded' : 'inline-block bg-green-100 p-2 rounded'}>{m.text}</div>
//           </div>
//         ))}
//       </div>
//       <div className="mt-3 flex gap-2">
//         <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type here..." className="flex-1 p-2 rounded border" />
//         <button onClick={send} className="px-4 py-2 rounded bg-brand1 text-white">Send</button>
//       </div>
//     </div>
//   )
// }

import React, { useState, useRef, useEffect } from 'react';

// Simple Bot Avatar Icon
const BotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
    </svg>
);

// Simple User Avatar Icon
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);


export default function Chatbot() {
    // State for messages, input, and loading indicator
    const [messages, setMessages] = useState([
        { from: 'bot', text: 'Hi — I am your 24/7 Mental Health Buddy. How are you feeling today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    // Ref for the message container to enable auto-scrolling
    const messagesEndRef = useRef(null);

    // Function to scroll to the latest message
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // useEffect hook to scroll down whenever messages are updated
    useEffect(() => {
        // scrollToBottom();
    }, [messages]);

    // Main function to handle sending messages
    const send = async () => {
        if (!input.trim()) return;

        const userMsg = { from: 'user', text: input };
        setMessages(m => [...m, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            // --- GEMINI API CALL ---
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

            // --- 1. LOG THE API KEY ---
            console.log('Using API Key:', apiKey ? 'Key found' : 'Key NOT found - check your .env file!');
            if (!apiKey) {
                throw new Error("API Key is missing.");
            }

            const systemPrompt = "You are a friendly and empathetic mental health chatbot. Your goal is to listen, provide comfort, and offer simple, actionable wellness tips (like breathing exercises, mindfulness, etc.). Do not give medical advice. Keep your responses concise and supportive.";

            const payload = {
                contents: [{ parts: [{ text: input }] }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
            };
            
            // --- 2. LOG THE PAYLOAD ---
            // console.log('Sending payload to Gemini:', payload);

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            // --- 3. LOG THE RAW RESPONSE ---
            // console.log('Raw API Response:', response);

            if (!response.ok) {
                 throw new Error(`API request failed with status ${response.status} - ${response.statusText}`);
            }

            const result = await response.json();
            
            // --- 4. LOG THE PARSED RESULT ---
            // console.log('Parsed API Result:', result);

            const botText = result.candidates?.[0]?.content?.parts?.[0]?.text || "I'm not sure how to respond to that. Could you try rephrasing?";

            const botReply = { from: 'bot', text: botText };
            setMessages(m => [...m, botReply]);

        } catch (error) {
            // --- 5. THIS WILL CATCH ANY ERRORS ---
            // console.error("Error calling Gemini API:", error);
            const errorReply = { from: 'bot', text: 'Sorry, I am having trouble connecting right now. Please try again later.' };
            setMessages(m => [...m, errorReply]);
        } finally {
            setIsTyping(false);
        }
    };
    
    // Handle Enter key press for sending message
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            send();
        }
    };

    return (
        <div className="flex flex-col h-[80vh] max-w-2xl w-full bg-white rounded-2xl shadow-2xl border border-gray-200">
            {/* Header */}
            <div className="p-4 border-b bg-indigo-500 text-white rounded-t-2xl flex items-center">
                 <BotIcon />
                 <h1 className="text-lg font-semibold ml-3">Mental Health Buddy</h1>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((m, i) => (
                    <div key={i} className={`flex items-end gap-2 ${m.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                        {m.from === 'bot' && <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0"><BotIcon/></div>}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl text-sm ${m.from === 'bot' ? 'bg-gray-200 text-gray-800 rounded-bl-none' : 'bg-indigo-500 text-white rounded-br-none'}`}>
                            {m.text}
                        </div>
                         {m.from === 'user' && <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0"><UserIcon/></div>}
                    </div>
                ))}
                {isTyping && (
                    <div className="flex items-end gap-2 justify-start">
                         <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0"><BotIcon/></div>
                         <div className="p-3 rounded-2xl bg-gray-200 rounded-bl-none">
                            <div className="flex items-center justify-center gap-1">
                                <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    </div>
                )}
                 <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t flex gap-2 items-center">
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 p-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    disabled={isTyping}
                />
                <button
                    onClick={send}
                    className="px-5 py-2.5 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 active:scale-95 transition disabled:bg-indigo-300 disabled:cursor-not-allowed"
                    disabled={isTyping}
                >
                    Send
                </button>
            </div>
        </div>
    )
}

