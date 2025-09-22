import React from 'react';

// A simple welcome message to greet the user.
// In the future, you can pass the user's name as a prop.
export default function WelcomeHeader() {
  const motivationalQuotes = [
    "Your feelings are valid. Take your time.",
    "Small steps every day lead to big changes.",
    "Be kind to your mind.",
    "It's okay not to be okay.",
    "You are stronger than you think."
  ];

  // Pick a random quote to display each time
  const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  return (
    <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl text-white shadow-lg">
      <h1 className="text-2xl font-bold">Welcome Back!</h1>
      <p className="mt-1 text-indigo-100">{quote}</p>
    </div>
  );
}
