import React from 'react';

// This component shows gamified stats like streaks.
// For now, we use static data. Later, this will come from your database.
export default function StreakTracker() {
    const streak = 5; // Example data
    const points = 120; // Example data

    return (
        <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200 flex justify-around text-center">
            <div>
                <span className="text-3xl font-bold text-orange-500">🔥</span>
                <p className="text-xl font-semibold">{streak}</p>
                <p className="text-sm text-gray-500">Day Streak</p>
            </div>
            <div>
                <span className="text-3xl font-bold text-green-500">🏆</span>
                <p className="text-xl font-semibold">{points}</p>
                <p className="text-sm text-gray-500">Wellness Points</p>
            </div>
        </div>
    );
}
