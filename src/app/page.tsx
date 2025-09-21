'use client';

import { useState } from 'react';
import { FitnessCoach } from '@/components/FitnessCoach';
import { FitnessCategories } from '@/components/FitnessCategories';
import { UserProfile } from '@/components/UserProfile';
import { ProgressTracker } from '@/components/ProgressTracker';
import { NutritionGuide } from '@/components/NutritionGuide';
import { ChatInterface } from '@/components/ChatInterface';

export default function Home() {
  const [activeTab, setActiveTab] = useState('coach');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            🏋️ AI Personal Health & Fitness Coach
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your comprehensive guide for Yoga, Gym, Cardio, Nutrition & More
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center mb-8 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg">
          {[
            { id: 'coach', label: '🤖 AI Coach', icon: '🤖' },
            { id: 'categories', label: '🏃 Fitness Types', icon: '🏃' },
            { id: 'profile', label: '👤 Profile', icon: '👤' },
            { id: 'progress', label: '📊 Progress', icon: '📊' },
            { id: 'nutrition', label: '🥗 Nutrition', icon: '🥗' },
            { id: 'chat', label: '💬 Chat', icon: '💬' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 mx-1 my-1 rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
          {activeTab === 'coach' && <FitnessCoach />}
          {activeTab === 'categories' && <FitnessCategories />}
          {activeTab === 'profile' && <UserProfile />}
          {activeTab === 'progress' && <ProgressTracker />}
          {activeTab === 'nutrition' && <NutritionGuide />}
          {activeTab === 'chat' && <ChatInterface />}
        </div>
      </div>
    </div>
  );
}
