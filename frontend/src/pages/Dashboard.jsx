import React from 'react';

// Import all your existing components with explicit .jsx extensions
import Chatbot from '../components/Chatbot.jsx';
import MoodTracker from '../components/MoodTracker.jsx';
import Journal from '../components/Journal.jsx';
import Community from '../components/Community.jsx';
import Resources from '../components/Resources.jsx';
import SOSButton from '../components/SOSButton.jsx';

// Import our NEW components with explicit .jsx extensions
import WelcomeHeader from '../components/WelcomeHeader.jsx';
import StreakTracker from '../components/StreakTracker.jsx';
import MoodChart from '../components/MoodChart.jsx';


export default function Dashboard() {
  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* --- LEFT COLUMN (Main Content) --- */}
            {/* This column is for interactive and personalized elements. */}
            <div className="lg:col-span-2 space-y-6">
                <WelcomeHeader />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <StreakTracker />
                    <MoodChart />
                </div>
                {/* Daily actions for the user */}
                <MoodTracker />
                <Journal />
            </div>

            {/* --- RIGHT COLUMN (Side Content) --- */}
            {/* This column is for ongoing support and resources. */}
            <div className="space-y-6">
                <Chatbot />
                <Resources />
                <Community />
            </div>

            {/* SOS Button remains fixed for easy access */}
            <SOSButton />
        </div>
    </div>
  );
}

