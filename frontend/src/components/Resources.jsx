import React from 'react'

export default function Resources(){
  const items = [
    {id:1, title:'Deep breathing - 5 min', url:'https://www.youtube.com'},
    {id:2, title:'Study-life balance tips (PDF)', url:'#'}
  ];
  return (
    <div className="card p-4">
      <h3 className="font-semibold text-lg">Resource Hub</h3>
      <div className="mt-3 space-y-2">
        {items.map(i=>(
          <a key={i.id} className="block p-3 rounded border hover:shadow" href={i.url} target="_blank" rel="noreferrer">
            <div className="font-medium">{i.title}</div>
            <div className="text-sm text-gray-500">Open</div>
          </a>
        ))}
      </div>
    </div>
  )
}
