'use client';

import { useState } from 'react';

interface WorkoutPlan {
  id: string;
  name: string;
  type: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  exercises: string[];
  description: string;
}

export function FitnessCoach() {
  const [userGoal, setUserGoal] = useState('');
  const [fitnessLevel, setFitnessLevel] = useState('');
  const [availableTime, setAvailableTime] = useState('');
  const [recommendedPlan, setRecommendedPlan] = useState<WorkoutPlan | null>(null);

  const workoutPlans: WorkoutPlan[] = [
    {
      id: '1',
      name: 'Beginner Yoga Flow',
      type: 'Yoga',
      duration: '20 minutes',
      difficulty: 'Beginner',
      exercises: ['Mountain Pose', 'Downward Dog', 'Child Pose', 'Cat-Cow Stretch', 'Warrior I'],
      description: 'Perfect for starting your yoga journey with gentle poses and breathing exercises.'
    },
    {
      id: '2',
      name: 'Strength Building Basics',
      type: 'Gym/Strength',
      duration: '45 minutes',
      difficulty: 'Beginner',
      exercises: ['Push-ups', 'Squats', 'Planks', 'Lunges', 'Dumbbell Rows'],
      description: 'Build foundational strength with bodyweight and basic equipment exercises.'
    },
    {
      id: '3',
      name: 'Cardio Blast',
      type: 'Cardio',
      duration: '30 minutes',
      difficulty: 'Intermediate',
      exercises: ['Jumping Jacks', 'High Knees', 'Burpees', 'Mountain Climbers', 'Jump Rope'],
      description: 'High-energy cardio workout to boost your heart rate and burn calories.'
    },
    {
      id: '4',
      name: 'Advanced Vinyasa Flow',
      type: 'Yoga',
      duration: '60 minutes',
      difficulty: 'Advanced',
      exercises: ['Sun Salutation A & B', 'Crow Pose', 'Headstand', 'Warrior III', 'Twisted Triangle'],
      description: 'Dynamic yoga flow for experienced practitioners seeking a challenge.'
    }
  ];

  const generateRecommendation = () => {
    // Simple AI logic for workout recommendation
    let recommendation = workoutPlans[0]; // default

    if (userGoal.toLowerCase().includes('strength') || userGoal.toLowerCase().includes('muscle')) {
      recommendation = workoutPlans.find(p => p.type === 'Gym/Strength') || workoutPlans[1];
    } else if (userGoal.toLowerCase().includes('cardio') || userGoal.toLowerCase().includes('weight')) {
      recommendation = workoutPlans.find(p => p.type === 'Cardio') || workoutPlans[2];
    } else if (userGoal.toLowerCase().includes('yoga') || userGoal.toLowerCase().includes('flexibility')) {
      if (fitnessLevel === 'advanced') {
        recommendation = workoutPlans[3];
      } else {
        recommendation = workoutPlans[0];
      }
    }

    // Adjust based on fitness level
    if (fitnessLevel === 'beginner') {
      recommendation = workoutPlans.find(p => p.difficulty === 'Beginner' && p.type.includes(recommendation.type.split('/')[0])) || workoutPlans[0];
    }

    setRecommendedPlan(recommendation);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          🤖 Your Personal AI Fitness Coach
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Get personalized workout recommendations based on your goals and fitness level
        </p>
      </div>

      {/* User Input Form */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
          Tell me about your fitness goals:
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What's your primary fitness goal?
            </label>
            <input
              type="text"
              value={userGoal}
              onChange={(e) => setUserGoal(e.target.value)}
              placeholder="e.g., lose weight, build muscle, improve flexibility, increase cardio..."
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-600 dark:border-gray-500 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What's your current fitness level?
            </label>
            <select
              value={fitnessLevel}
              onChange={(e) => setFitnessLevel(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-600 dark:border-gray-500 dark:text-white"
            >
              <option value="">Select your level</option>
              <option value="beginner">Beginner (New to exercise)</option>
              <option value="intermediate">Intermediate (Regular exercise)</option>
              <option value="advanced">Advanced (Very experienced)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              How much time can you dedicate per workout?
            </label>
            <select
              value={availableTime}
              onChange={(e) => setAvailableTime(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-600 dark:border-gray-500 dark:text-white"
            >
              <option value="">Select duration</option>
              <option value="15-20">15-20 minutes</option>
              <option value="30-45">30-45 minutes</option>
              <option value="60+">60+ minutes</option>
            </select>
          </div>

          <button
            onClick={generateRecommendation}
            disabled={!userGoal || !fitnessLevel || !availableTime}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-md transition-colors"
          >
            Get My Personalized Workout Plan 🎯
          </button>
        </div>
      </div>

      {/* Recommendation Display */}
      {recommendedPlan && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 rounded-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">🎯</span>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              Recommended for You: {recommendedPlan.name}
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <p><strong>Type:</strong> {recommendedPlan.type}</p>
              <p><strong>Duration:</strong> {recommendedPlan.duration}</p>
              <p><strong>Difficulty:</strong> 
                <span className={`ml-2 px-2 py-1 rounded text-sm ${
                  recommendedPlan.difficulty === 'Beginner' ? 'bg-green-200 text-green-800' :
                  recommendedPlan.difficulty === 'Intermediate' ? 'bg-yellow-200 text-yellow-800' :
                  'bg-red-200 text-red-800'
                }`}>
                  {recommendedPlan.difficulty}
                </span>
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Key Exercises:</h4>
              <ul className="space-y-1">
                {recommendedPlan.exercises.map((exercise, index) => (
                  <li key={index} className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    {exercise}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {recommendedPlan.description}
          </p>

          <div className="flex gap-4">
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition-colors">
              Start This Workout 🚀
            </button>
            <button className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors">
              Save to My Plans 💾
            </button>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center">
          <span className="mr-2">💡</span>
          AI Coach Tips
        </h3>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>🥤 Stay hydrated during workouts - aim for 8oz every 15-20 minutes</li>
          <li>🌟 Start with 2-3 workouts per week and gradually increase frequency</li>
          <li>🧘‍♀️ Include both strength and flexibility training for balanced fitness</li>
          <li>😴 Allow adequate rest between intense workout sessions</li>
          <li>📈 Track your progress to stay motivated and see improvements</li>
        </ul>
      </div>
    </div>
  );
}