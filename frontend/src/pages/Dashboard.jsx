import React from 'react'
import Chatbot from '../components/Chatbot'
import MoodTracker from '../components/MoodTracker'
import Journal from '../components/Journal'
import Community from '../components/Community'
import Resources from '../components/Resources'
import SOSButton from '../components/SOSButton'

export default function Dashboard(){
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Chatbot />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MoodTracker />
          <Journal />
        </div>
        <Community />
      </div>
      <div className="space-y-6">
        <Resources />
      </div>
      <SOSButton />
    </div>
  )
}
