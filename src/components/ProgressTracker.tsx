'use client';

import { useState, useEffect } from 'react';

interface WorkoutSession {
  id: string;
  date: string;
  type: string;
  duration: number; // in minutes
  caloriesBurned: number;
  exercises: {
    name: string;
    sets?: number;
    reps?: number;
    duration?: number;
    weight?: number;
  }[];
  notes: string;
  rating: number; // 1-5 stars
}

interface ProgressMetrics {
  weight: { date: string; value: number }[];
  bodyFat: { date: string; value: number }[];
  muscle: { date: string; value: number }[];
  measurements: {
    chest: { date: string; value: number }[];
    waist: { date: string; value: number }[];
    hips: { date: string; value: number }[];
    arms: { date: string; value: number }[];
    thighs: { date: string; value: number }[];
  };
}

export function ProgressTracker() {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [metrics, setMetrics] = useState<ProgressMetrics>({
    weight: [],
    bodyFat: [],
    muscle: [],
    measurements: {
      chest: [],
      waist: [],
      hips: [],
      arms: [],
      thighs: []
    }
  });
  
  const [activeTab, setActiveTab] = useState('overview');
  const [isAddingSession, setIsAddingSession] = useState(false);
  const [newSession, setNewSession] = useState<Partial<WorkoutSession>>({
    type: '',
    duration: 0,
    caloriesBurned: 0,
    exercises: [],
    notes: '',
    rating: 5
  });

  // Load data from localStorage
  useEffect(() => {
    const savedSessions = localStorage.getItem('workoutSessions');
    const savedMetrics = localStorage.getItem('progressMetrics');
    
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions));
    } else {
      // Sample data for demo
      const sampleSessions: WorkoutSession[] = [
        {
          id: '1',
          date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // yesterday
          type: 'Yoga',
          duration: 45,
          caloriesBurned: 200,
          exercises: [
            { name: 'Sun Salutation', duration: 15 },
            { name: 'Warrior Poses', duration: 20 },
            { name: 'Meditation', duration: 10 }
          ],
          notes: 'Great morning session, felt very energized',
          rating: 5
        },
        {
          id: '2',
          date: new Date(Date.now() - 172800000).toISOString().split('T')[0], // 2 days ago
          type: 'Strength Training',
          duration: 60,
          caloriesBurned: 350,
          exercises: [
            { name: 'Squats', sets: 3, reps: 12, weight: 60 },
            { name: 'Push-ups', sets: 3, reps: 15 },
            { name: 'Deadlifts', sets: 3, reps: 10, weight: 80 }
          ],
          notes: 'Increased weight on deadlifts, feeling stronger',
          rating: 4
        },
        {
          id: '3',
          date: new Date(Date.now() - 259200000).toISOString().split('T')[0], // 3 days ago
          type: 'Cardio',
          duration: 30,
          caloriesBurned: 300,
          exercises: [
            { name: 'Running', duration: 25 },
            { name: 'Cool down walk', duration: 5 }
          ],
          notes: 'Good pace, completed 5km',
          rating: 4
        }
      ];
      setSessions(sampleSessions);
    }
    
    if (savedMetrics) {
      setMetrics(JSON.parse(savedMetrics));
    } else {
      // Sample metrics data
      const sampleMetrics: ProgressMetrics = {
        weight: [
          { date: new Date(Date.now() - 2592000000).toISOString().split('T')[0], value: 72 },
          { date: new Date(Date.now() - 1296000000).toISOString().split('T')[0], value: 71.5 },
          { date: new Date(Date.now() - 86400000).toISOString().split('T')[0], value: 71 }
        ],
        bodyFat: [
          { date: new Date(Date.now() - 2592000000).toISOString().split('T')[0], value: 18 },
          { date: new Date(Date.now() - 1296000000).toISOString().split('T')[0], value: 17.5 },
          { date: new Date(Date.now() - 86400000).toISOString().split('T')[0], value: 17 }
        ],
        muscle: [
          { date: new Date(Date.now() - 2592000000).toISOString().split('T')[0], value: 45 },
          { date: new Date(Date.now() - 1296000000).toISOString().split('T')[0], value: 45.5 },
          { date: new Date(Date.now() - 86400000).toISOString().split('T')[0], value: 46 }
        ],
        measurements: {
          chest: [{ date: new Date().toISOString().split('T')[0], value: 95 }],
          waist: [{ date: new Date().toISOString().split('T')[0], value: 80 }],
          hips: [{ date: new Date().toISOString().split('T')[0], value: 90 }],
          arms: [{ date: new Date().toISOString().split('T')[0], value: 35 }],
          thighs: [{ date: new Date().toISOString().split('T')[0], value: 55 }]
        }
      };
      setMetrics(sampleMetrics);
    }
  }, []);

  const saveToStorage = () => {
    localStorage.setItem('workoutSessions', JSON.stringify(sessions));
    localStorage.setItem('progressMetrics', JSON.stringify(metrics));
  };

  const addWorkoutSession = () => {
    if (newSession.type && newSession.duration) {
      const session: WorkoutSession = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        type: newSession.type!,
        duration: newSession.duration!,
        caloriesBurned: newSession.caloriesBurned || 0,
        exercises: newSession.exercises || [],
        notes: newSession.notes || '',
        rating: newSession.rating || 5
      };
      
      setSessions([session, ...sessions]);
      setNewSession({ type: '', duration: 0, caloriesBurned: 0, exercises: [], notes: '', rating: 5 });
      setIsAddingSession(false);
      saveToStorage();
    }
  };

  const getWeeklyStats = () => {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentSessions = sessions.filter(session => new Date(session.date) >= weekAgo);
    
    return {
      totalWorkouts: recentSessions.length,
      totalDuration: recentSessions.reduce((sum, session) => sum + session.duration, 0),
      totalCalories: recentSessions.reduce((sum, session) => sum + session.caloriesBurned, 0),
      avgRating: recentSessions.length ? (recentSessions.reduce((sum, session) => sum + session.rating, 0) / recentSessions.length).toFixed(1) : '0'
    };
  };

  const weeklyStats = getWeeklyStats();

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          📊 Progress Tracker
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Track your workouts, measurements, and fitness journey
        </p>
      </div>

      {/* Weekly Stats Overview */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
          <span className="mr-2">🏆</span>
          This Week's Progress
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-500">{weeklyStats.totalWorkouts}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Workouts</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-500">{weeklyStats.totalDuration}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Minutes</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-500">{weeklyStats.totalCalories}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Calories</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-500">{weeklyStats.avgRating}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Avg Rating</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-2 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg">
        {[
          { id: 'overview', label: '📈 Overview' },
          { id: 'workouts', label: '💪 Workouts' },
          { id: 'measurements', label: '📏 Body Metrics' },
          { id: 'goals', label: '🎯 Goals' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Progress Charts Placeholder */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              📈 Progress Charts
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Weight Progress */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Weight Progress</h4>
                <div className="space-y-2">
                  {metrics.weight.slice(-3).map((entry, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">{entry.date}</span>
                      <span className="font-medium">{entry.value} kg</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-sm">
                  <span className={`font-medium ${
                    metrics.weight.length > 1 && metrics.weight[metrics.weight.length-1].value < metrics.weight[0].value
                      ? 'text-green-500' : 'text-blue-500'
                  }`}>
                    {metrics.weight.length > 1 
                      ? `${(metrics.weight[metrics.weight.length-1].value - metrics.weight[0].value).toFixed(1)} kg change`
                      : 'Start tracking!'
                    }
                  </span>
                </div>
              </div>

              {/* Body Fat Progress */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Body Fat %</h4>
                <div className="space-y-2">
                  {metrics.bodyFat.slice(-3).map((entry, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">{entry.date}</span>
                      <span className="font-medium">{entry.value}%</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-sm">
                  <span className={`font-medium ${
                    metrics.bodyFat.length > 1 && metrics.bodyFat[metrics.bodyFat.length-1].value < metrics.bodyFat[0].value
                      ? 'text-green-500' : 'text-orange-500'
                  }`}>
                    {metrics.bodyFat.length > 1 
                      ? `${(metrics.bodyFat[metrics.bodyFat.length-1].value - metrics.bodyFat[0].value).toFixed(1)}% change`
                      : 'Start tracking!'
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="mr-2">🏅</span>
              Recent Achievements
            </h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-2xl mr-3">🔥</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">7-Day Streak</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Completed workouts for a full week!</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-2xl mr-3">💪</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Strength Milestone</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Increased deadlift weight by 10kg</p>
                </div>
              </div>
              <div className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="text-2xl mr-3">🧘</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Flexibility Progress</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Completed 10 yoga sessions this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'workouts' && (
        <div className="space-y-6">
          {/* Add Workout Button */}
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
              Recent Workouts
            </h3>
            <button
              onClick={() => setIsAddingSession(!isAddingSession)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
            >
              ➕ Add Workout
            </button>
          </div>

          {/* Add Workout Form */}
          {isAddingSession && (
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Log New Workout</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Workout Type
                  </label>
                  <select
                    value={newSession.type || ''}
                    onChange={(e) => setNewSession({...newSession, type: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="">Select type</option>
                    <option value="Yoga">Yoga</option>
                    <option value="Strength Training">Strength Training</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Pilates">Pilates</option>
                    <option value="Dance">Dance</option>
                    <option value="Martial Arts">Martial Arts</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    value={newSession.duration || ''}
                    onChange={(e) => setNewSession({...newSession, duration: parseInt(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Duration"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Calories Burned (estimated)
                  </label>
                  <input
                    type="number"
                    value={newSession.caloriesBurned || ''}
                    onChange={(e) => setNewSession({...newSession, caloriesBurned: parseInt(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Calories"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rating (1-5 stars)
                  </label>
                  <select
                    value={newSession.rating || 5}
                    onChange={(e) => setNewSession({...newSession, rating: parseInt(e.target.value)})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    {[1,2,3,4,5].map(rating => (
                      <option key={rating} value={rating}>{rating} Star{rating > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes
                </label>
                <textarea
                  value={newSession.notes || ''}
                  onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  rows={3}
                  placeholder="How did the workout feel? Any achievements or observations?"
                />
              </div>
              <div className="mt-4 flex gap-4">
                <button
                  onClick={addWorkoutSession}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition-colors"
                >
                  💾 Save Workout
                </button>
                <button
                  onClick={() => setIsAddingSession(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors"
                >
                  ❌ Cancel
                </button>
              </div>
            </div>
          )}

          {/* Workout History */}
          <div className="space-y-4">
            {sessions.map((session) => (
              <div key={session.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                      {session.type}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{session.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {renderStars(session.rating)}
                    </p>
                    <p className="text-xs text-gray-500">Rating</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold text-blue-500">{session.duration}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">Minutes</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-orange-500">{session.caloriesBurned}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">Calories</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-500">{session.exercises.length}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">Exercises</p>
                  </div>
                </div>

                {session.exercises.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-800 dark:text-white mb-2">Exercises:</h5>
                    <div className="grid gap-2">
                      {session.exercises.map((exercise, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded p-2 text-sm">
                          <span className="font-medium">{exercise.name}</span>
                          {exercise.sets && <span className="ml-2 text-gray-600 dark:text-gray-300">{exercise.sets} sets</span>}
                          {exercise.reps && <span className="ml-2 text-gray-600 dark:text-gray-300">{exercise.reps} reps</span>}
                          {exercise.weight && <span className="ml-2 text-gray-600 dark:text-gray-300">{exercise.weight}kg</span>}
                          {exercise.duration && <span className="ml-2 text-gray-600 dark:text-gray-300">{exercise.duration} min</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {session.notes && (
                  <div className="bg-blue-50 dark:bg-blue-900 rounded p-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Notes:</strong> {session.notes}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'measurements' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">
            📏 Body Measurements & Metrics
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Measurements */}
            <div>
              <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Current Measurements</h4>
              <div className="space-y-3">
                {Object.entries(metrics.measurements).map(([part, data]) => (
                  <div key={part} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                    <span className="capitalize font-medium text-gray-800 dark:text-white">{part}:</span>
                    <span className="font-bold text-blue-500">
                      {data.length > 0 ? `${data[data.length - 1].value} cm` : 'Not recorded'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Body Composition */}
            <div>
              <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Body Composition</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <span className="font-medium text-gray-800 dark:text-white">Weight:</span>
                  <span className="font-bold text-green-500">
                    {metrics.weight.length > 0 ? `${metrics.weight[metrics.weight.length - 1].value} kg` : 'Not recorded'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <span className="font-medium text-gray-800 dark:text-white">Body Fat:</span>
                  <span className="font-bold text-orange-500">
                    {metrics.bodyFat.length > 0 ? `${metrics.bodyFat[metrics.bodyFat.length - 1].value}%` : 'Not recorded'}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <span className="font-medium text-gray-800 dark:text-white">Muscle Mass:</span>
                  <span className="font-bold text-purple-500">
                    {metrics.muscle.length > 0 ? `${metrics.muscle[metrics.muscle.length - 1].value} kg` : 'Not recorded'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors mr-4">
              📊 Update Measurements
            </button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition-colors">
              📈 View Progress Charts
            </button>
          </div>
        </div>
      )}

      {activeTab === 'goals' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center">
            <span className="mr-2">🎯</span>
            Fitness Goals & Targets
          </h3>
          
          <div className="space-y-6">
            {/* Weekly Goals */}
            <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">This Week's Goals</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">Complete 4 workouts</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-3">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{width: `${(weeklyStats.totalWorkouts / 4) * 100}%`}}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{weeklyStats.totalWorkouts}/4</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">Burn 1000 calories</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-3">
                      <div 
                        className="bg-orange-500 h-2 rounded-full" 
                        style={{width: `${Math.min((weeklyStats.totalCalories / 1000) * 100, 100)}%`}}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{weeklyStats.totalCalories}/1000</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">Exercise 180 minutes</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-3">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{width: `${Math.min((weeklyStats.totalDuration / 180) * 100, 100)}%`}}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{weeklyStats.totalDuration}/180</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Long-term Goals */}
            <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Long-term Goals</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-800 dark:text-white">Fitness Targets</h5>
                  <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    <li>• Lose 5kg body weight (3 months)</li>
                    <li>• Reduce body fat to 15% (6 months)</li>
                    <li>• Complete a 10K run (2 months)</li>
                    <li>• Master advanced yoga poses (4 months)</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-800 dark:text-white">Strength Targets</h5>
                  <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    <li>• Deadlift 100kg (2 months)</li>
                    <li>• Complete 50 push-ups (1 month)</li>
                    <li>• Hold plank for 3 minutes (6 weeks)</li>
                    <li>• Squat bodyweight (3 months)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Goal Management */}
            <div className="flex gap-4">
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-md transition-colors">
                🎯 Set New Goal
              </button>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors">
                📊 View Progress
              </button>
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition-colors">
                🏆 Celebrate Achievement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}