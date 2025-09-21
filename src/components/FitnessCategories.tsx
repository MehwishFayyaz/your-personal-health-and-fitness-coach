'use client';

import { useState } from 'react';

interface FitnessCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  benefits: string[];
  exercises: {
    name: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: string;
  }[];
}

export function FitnessCategories() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const fitnessCategories: FitnessCategory[] = [
    {
      id: 'yoga',
      name: 'Yoga',
      icon: '🧘‍♀️',
      description: 'Ancient practice combining physical postures, breathing techniques, and meditation',
      benefits: [
        'Improves flexibility and balance',
        'Reduces stress and anxiety',
        'Strengthens core muscles',
        'Enhances mental clarity',
        'Better sleep quality'
      ],
      exercises: [
        {
          name: 'Surya Namaskara (Sun Salutation)',
          description: 'A complete sequence of 12 poses that stretches and strengthens the entire body',
          difficulty: 'Beginner',
          duration: '10-15 minutes'
        },
        {
          name: 'Vinyasa Flow',
          description: 'Dynamic sequence connecting breath with movement',
          difficulty: 'Intermediate',
          duration: '30-45 minutes'
        },
        {
          name: 'Ashtanga Primary Series',
          description: 'Traditional challenging sequence for advanced practitioners',
          difficulty: 'Advanced',
          duration: '60-90 minutes'
        }
      ]
    },
    {
      id: 'gym',
      name: 'Gym & Strength Training',
      icon: '🏋️‍♂️',
      description: 'Build muscle, increase strength, and improve overall body composition',
      benefits: [
        'Builds lean muscle mass',
        'Increases bone density',
        'Boosts metabolism',
        'Improves functional strength',
        'Enhances body composition'
      ],
      exercises: [
        {
          name: 'Push-Pull-Legs Split',
          description: 'Systematic approach targeting different muscle groups',
          difficulty: 'Intermediate',
          duration: '45-60 minutes'
        },
        {
          name: 'Full Body Compound Movements',
          description: 'Deadlifts, squats, bench press, and rows',
          difficulty: 'Intermediate',
          duration: '60-75 minutes'
        },
        {
          name: 'Bodyweight Strength Circuit',
          description: 'No equipment needed - push-ups, squats, planks',
          difficulty: 'Beginner',
          duration: '20-30 minutes'
        }
      ]
    },
    {
      id: 'cardio',
      name: 'Cardio & HIIT',
      icon: '🏃‍♀️',
      description: 'Improve cardiovascular health and burn calories efficiently',
      benefits: [
        'Strengthens heart and lungs',
        'Burns calories effectively',
        'Improves endurance',
        'Reduces disease risk',
        'Boosts energy levels'
      ],
      exercises: [
        {
          name: 'HIIT Circuit Training',
          description: 'High-intensity intervals with short rest periods',
          difficulty: 'Intermediate',
          duration: '20-30 minutes'
        },
        {
          name: 'Steady State Cardio',
          description: 'Consistent pace running, cycling, or swimming',
          difficulty: 'Beginner',
          duration: '30-60 minutes'
        },
        {
          name: 'Tabata Protocol',
          description: '4-minute intense workout with maximum effort',
          difficulty: 'Advanced',
          duration: '4-20 minutes'
        }
      ]
    },
    {
      id: 'pilates',
      name: 'Pilates',
      icon: '🤸‍♀️',
      description: 'Focus on core strength, flexibility, and body alignment',
      benefits: [
        'Strengthens deep core muscles',
        'Improves posture',
        'Enhances flexibility',
        'Reduces back pain',
        'Better body awareness'
      ],
      exercises: [
        {
          name: 'Mat Pilates Fundamentals',
          description: 'Core-focused exercises using body weight',
          difficulty: 'Beginner',
          duration: '30-45 minutes'
        },
        {
          name: 'Reformer Pilates',
          description: 'Equipment-based Pilates with resistance',
          difficulty: 'Intermediate',
          duration: '45-60 minutes'
        },
        {
          name: 'Advanced Mat Work',
          description: 'Challenging sequences for experienced practitioners',
          difficulty: 'Advanced',
          duration: '45-60 minutes'
        }
      ]
    },
    {
      id: 'dance',
      name: 'Dance Fitness',
      icon: '💃',
      description: 'Fun, energetic workouts combining dance moves with fitness',
      benefits: [
        'Improves coordination',
        'Burns calories while having fun',
        'Boosts mood and confidence',
        'Enhances rhythm and musicality',
        'Full-body workout'
      ],
      exercises: [
        {
          name: 'Zumba Fitness',
          description: 'Latin-inspired dance fitness with upbeat music',
          difficulty: 'Beginner',
          duration: '45-60 minutes'
        },
        {
          name: 'Hip-Hop Dance Workout',
          description: 'Urban dance moves combined with fitness',
          difficulty: 'Intermediate',
          duration: '30-45 minutes'
        },
        {
          name: 'Bollywood Dance Fitness',
          description: 'Indian dance styles with modern fitness elements',
          difficulty: 'Beginner',
          duration: '45-60 minutes'
        }
      ]
    },
    {
      id: 'martial-arts',
      name: 'Martial Arts',
      icon: '🥋',
      description: 'Develop discipline, strength, and self-defense skills',
      benefits: [
        'Builds functional strength',
        'Improves self-discipline',
        'Enhances coordination',
        'Stress relief and focus',
        'Self-defense skills'
      ],
      exercises: [
        {
          name: 'Kickboxing Fundamentals',
          description: 'Basic punches, kicks, and defensive moves',
          difficulty: 'Beginner',
          duration: '45-60 minutes'
        },
        {
          name: 'Muay Thai Training',
          description: 'Traditional Thai boxing techniques',
          difficulty: 'Intermediate',
          duration: '60-90 minutes'
        },
        {
          name: 'Mixed Martial Arts (MMA)',
          description: 'Combination of various fighting disciplines',
          difficulty: 'Advanced',
          duration: '60-120 minutes'
        }
      ]
    }
  ];

  const selectedCat = fitnessCategories.find(cat => cat.id === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          🏃 Fitness Categories
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Explore different types of fitness methods and find what works best for you
        </p>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fitnessCategories.map((category) => (
          <div
            key={category.id}
            onClick={() => setSelectedCategory(selectedCategory === category.id ? '' : category.id)}
            className={`cursor-pointer rounded-lg p-6 border-2 transition-all hover:shadow-lg ${
              selectedCategory === category.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 shadow-lg'
                : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-300'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                {category.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {category.description}
              </p>
              <button className="mt-4 text-blue-500 hover:text-blue-700 font-medium text-sm">
                {selectedCategory === category.id ? 'Hide Details' : 'Learn More →'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Category Details */}
      {selectedCat && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 rounded-lg p-8 border-l-4 border-blue-500">
          <div className="flex items-center mb-6">
            <span className="text-5xl mr-4">{selectedCat.icon}</span>
            <div>
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white">
                {selectedCat.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                {selectedCat.description}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Benefits */}
            <div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="mr-2">✨</span>
                Key Benefits
              </h4>
              <ul className="space-y-2">
                {selectedCat.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-green-500 mr-3">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Exercises */}
            <div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="mr-2">💪</span>
                Popular Exercises
              </h4>
              <div className="space-y-4">
                {selectedCat.exercises.map((exercise, index) => (
                  <div key={index} className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-semibold text-gray-800 dark:text-white">
                        {exercise.name}
                      </h5>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          exercise.difficulty === 'Beginner' ? 'bg-green-200 text-green-800' :
                          exercise.difficulty === 'Intermediate' ? 'bg-yellow-200 text-yellow-800' :
                          'bg-red-200 text-red-800'
                        }`}>
                          {exercise.difficulty}
                        </span>
                        <span className="px-2 py-1 bg-gray-200 text-gray-800 rounded text-xs">
                          {exercise.duration}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {exercise.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors">
              Start {selectedCat.name} Workout 🚀
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition-colors">
              Add to My Routine ➕
            </button>
            <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-md transition-colors">
              Find Instructor 👩‍🏫
            </button>
          </div>
        </div>
      )}

      {/* Quick Comparison */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center">
          <span className="mr-2">⚖️</span>
          Quick Comparison Guide
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-600">
                <th className="text-left p-2 text-gray-800 dark:text-white">Category</th>
                <th className="text-left p-2 text-gray-800 dark:text-white">Best For</th>
                <th className="text-left p-2 text-gray-800 dark:text-white">Equipment Needed</th>
                <th className="text-left p-2 text-gray-800 dark:text-white">Calorie Burn</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 dark:text-gray-300">
              <tr className="border-b border-gray-100 dark:border-gray-600">
                <td className="p-2">🧘‍♀️ Yoga</td>
                <td className="p-2">Flexibility, Balance, Stress Relief</td>
                <td className="p-2">Yoga Mat</td>
                <td className="p-2">Low-Medium</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-600">
                <td className="p-2">🏋️‍♂️ Gym</td>
                <td className="p-2">Muscle Building, Strength</td>
                <td className="p-2">Weights, Machines</td>
                <td className="p-2">Medium</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-600">
                <td className="p-2">🏃‍♀️ Cardio</td>
                <td className="p-2">Weight Loss, Heart Health</td>
                <td className="p-2">Minimal</td>
                <td className="p-2">High</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-600">
                <td className="p-2">💃 Dance</td>
                <td className="p-2">Fun, Coordination, Cardio</td>
                <td className="p-2">None</td>
                <td className="p-2">Medium-High</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}