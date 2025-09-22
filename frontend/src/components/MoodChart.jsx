import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// This component visualizes the user's mood over the last week.
// We use placeholder data for now.
const data = [
  { name: 'Mon', mood: 3 }, // 3 = Neutral
  { name: 'Tue', mood: 4 }, // 4 = Good
  { name: 'Wed', mood: 2 }, // 2 = Not so good
  { name: 'Thu', mood: 5 }, // 5 = Great
  { name: 'Fri', mood: 3 },
  { name: 'Sat', mood: 4 },
  { name: 'Sun', mood: 5 },
];

// Custom function to format the Y-axis labels with emojis
const moodFormatter = (value) => {
    const emojis = { 1: '😞', 2: '😕', 3: '😐', 4: '🙂', 5: '😄' };
    return emojis[value] || '';
};

export default function MoodChart() {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-lg border border-gray-200 h-80">
      <h3 className="font-semibold text-lg mb-4">Your 7-Day Mood Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis domain={[1, 5]} tickCount={5} tickFormatter={moodFormatter} stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ borderRadius: '10px', border: '1px solid #e0e0e0' }}
            labelStyle={{ fontWeight: 'bold' }}
            formatter={(value) => [`${moodFormatter(value)}`, 'Mood']}
          />
          <Legend />
          <Line type="monotone" dataKey="mood" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
