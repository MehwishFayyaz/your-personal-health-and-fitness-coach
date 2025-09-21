'use client';

import { useState, useEffect } from 'react';

interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number; // in cm
  weight: number; // in kg
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  healthConditions: string[];
  preferences: string[];
  availableTime: string;
  workoutDays: string[];
}

export function UserProfile() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 0,
    gender: '',
    height: 0,
    weight: 0,
    fitnessLevel: 'beginner',
    goals: [],
    healthConditions: [],
    preferences: [],
    availableTime: '',
    workoutDays: []
  });

  const [isEditing, setIsEditing] = useState(false);
  const [bmi, setBmi] = useState<number>(0);
  const [bmiCategory, setBmiCategory] = useState<string>('');

  const fitnessGoals = [
    'Weight Loss',
    'Muscle Building',
    'Improve Flexibility',
    'Increase Endurance',
    'Better Posture',
    'Stress Relief',
    'Athletic Performance',
    'Injury Recovery',
    'General Fitness'
  ];

  const healthConditions = [
    'Back Pain',
    'Knee Issues',
    'Heart Condition',
    'Diabetes',
    'High Blood Pressure',
    'Arthritis',
    'Previous Injuries',
    'Pregnancy',
    'None'
  ];

  const fitnessPreferences = [
    'Yoga',
    'Gym/Weight Training',
    'Cardio/Running',
    'Swimming',
    'Dance',
    'Martial Arts',
    'Pilates',
    'Outdoor Activities',
    'Group Classes',
    'Home Workouts'
  ];

  const workoutDaysOptions = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  useEffect(() => {
    if (profile.height > 0 && profile.weight > 0) {
      const heightInMeters = profile.height / 100;
      const calculatedBmi = profile.weight / (heightInMeters * heightInMeters);
      setBmi(calculatedBmi);
      
      if (calculatedBmi < 18.5) setBmiCategory('Underweight');
      else if (calculatedBmi < 25) setBmiCategory('Normal');
      else if (calculatedBmi < 30) setBmiCategory('Overweight');
      else setBmiCategory('Obese');
    }
  }, [profile.height, profile.weight]);

  const handleArrayToggle = (array: string[], value: string, setter: (arr: string[]) => void) => {
    if (array.includes(value)) {
      setter(array.filter(item => item !== value));
    } else {
      setter([...array, value]);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save to localStorage or database
    localStorage.setItem('userProfile', JSON.stringify(profile));
  };

  const loadProfile = () => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          👤 Your Fitness Profile
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Personalize your fitness journey with detailed profile information
        </p>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              {profile.name || 'Welcome to Your Profile!'}
            </h3>
            {profile.name && (
              <p className="text-gray-600 dark:text-gray-300">
                {profile.age} years old • {profile.gender} • {profile.fitnessLevel} level
              </p>
            )}
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            {isEditing ? '✏️ Editing...' : '✏️ Edit Profile'}
          </button>
        </div>

        {profile.height > 0 && profile.weight > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Health Metrics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-blue-500">{profile.height} cm</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Height</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">{profile.weight} kg</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Weight</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-500">{bmi.toFixed(1)}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">BMI</p>
              </div>
              <div>
                <p className={`text-2xl font-bold ${
                  bmiCategory === 'Normal' ? 'text-green-500' :
                  bmiCategory === 'Underweight' ? 'text-blue-500' :
                  bmiCategory === 'Overweight' ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {bmiCategory}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Category</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {isEditing ? (
        /* Edit Form */
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Edit Your Profile</h3>
          
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Age
              </label>
              <input
                type="number"
                value={profile.age || ''}
                onChange={(e) => setProfile({...profile, age: parseInt(e.target.value) || 0})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Your age"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Gender
              </label>
              <select
                value={profile.gender}
                onChange={(e) => setProfile({...profile, gender: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Height (cm)
              </label>
              <input
                type="number"
                value={profile.height || ''}
                onChange={(e) => setProfile({...profile, height: parseInt(e.target.value) || 0})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Height in cm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                value={profile.weight || ''}
                onChange={(e) => setProfile({...profile, weight: parseInt(e.target.value) || 0})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Weight in kg"
              />
            </div>
          </div>

          {/* Fitness Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fitness Level
            </label>
            <div className="flex gap-4">
              {['beginner', 'intermediate', 'advanced'].map((level) => (
                <label key={level} className="flex items-center">
                  <input
                    type="radio"
                    name="fitnessLevel"
                    value={level}
                    checked={profile.fitnessLevel === level}
                    onChange={(e) => setProfile({...profile, fitnessLevel: e.target.value as any})}
                    className="mr-2"
                  />
                  <span className="capitalize text-gray-700 dark:text-gray-300">{level}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Fitness Goals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fitness Goals (Select multiple)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {fitnessGoals.map((goal) => (
                <label key={goal} className="flex items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                  <input
                    type="checkbox"
                    checked={profile.goals.includes(goal)}
                    onChange={() => handleArrayToggle(profile.goals, goal, (goals) => setProfile({...profile, goals}))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{goal}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Health Conditions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Health Conditions (Select all that apply)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {healthConditions.map((condition) => (
                <label key={condition} className="flex items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                  <input
                    type="checkbox"
                    checked={profile.healthConditions.includes(condition)}
                    onChange={() => handleArrayToggle(profile.healthConditions, condition, (conditions) => setProfile({...profile, healthConditions: conditions}))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{condition}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Workout Preferences */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preferred Workout Types
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {fitnessPreferences.map((pref) => (
                <label key={pref} className="flex items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                  <input
                    type="checkbox"
                    checked={profile.preferences.includes(pref)}
                    onChange={() => handleArrayToggle(profile.preferences, pref, (prefs) => setProfile({...profile, preferences: prefs}))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{pref}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Available Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Available Time per Workout
            </label>
            <select
              value={profile.availableTime}
              onChange={(e) => setProfile({...profile, availableTime: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">Select time</option>
              <option value="15-20 minutes">15-20 minutes</option>
              <option value="30-45 minutes">30-45 minutes</option>
              <option value="60-90 minutes">60-90 minutes</option>
              <option value="90+ minutes">90+ minutes</option>
            </select>
          </div>

          {/* Workout Days */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preferred Workout Days
            </label>
            <div className="flex flex-wrap gap-2">
              {workoutDaysOptions.map((day) => (
                <label key={day} className="flex items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                  <input
                    type="checkbox"
                    checked={profile.workoutDays.includes(day)}
                    onChange={() => handleArrayToggle(profile.workoutDays, day, (days) => setProfile({...profile, workoutDays: days}))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{day}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition-colors"
            >
              💾 Save Profile
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-md transition-colors"
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      ) : (
        /* Profile Display */
        <div className="grid md:grid-cols-2 gap-6">
          {/* Goals & Preferences */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="mr-2">🎯</span>
              Your Goals & Preferences
            </h3>
            
            {profile.goals.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Fitness Goals:</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.goals.map((goal, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                      {goal}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {profile.preferences.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Workouts:</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.preferences.map((pref, index) => (
                    <span key={index} className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 rounded-full text-sm">
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {profile.availableTime && (
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Available Time:</h4>
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                  {profile.availableTime}
                </span>
              </div>
            )}
          </div>

          {/* Schedule & Health */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="mr-2">📅</span>
              Schedule & Health
            </h3>

            {profile.workoutDays.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Workout Days:</h4>
                <div className="grid grid-cols-4 gap-2">
                  {workoutDaysOptions.map((day) => (
                    <div
                      key={day}
                      className={`text-center py-2 rounded text-sm ${
                        profile.workoutDays.includes(day)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                      }`}
                    >
                      {day.slice(0, 3)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile.healthConditions.length > 0 && !profile.healthConditions.includes('None') && (
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Health Considerations:</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.healthConditions.filter(c => c !== 'None').map((condition, index) => (
                    <span key={index} className="px-3 py-1 bg-yellow-100 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200 rounded-full text-sm">
                      {condition}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!isEditing && profile.name && (
        <div className="bg-green-50 dark:bg-green-900 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
            <span className="mr-2">💡</span>
            Personalized Recommendations
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <h4 className="font-medium mb-2">Based on your profile:</h4>
              <ul className="space-y-1 text-sm">
                <li>• Your BMI indicates you're in the {bmiCategory.toLowerCase()} range</li>
                <li>• As a {profile.fitnessLevel} level practitioner, start with moderate intensity</li>
                <li>• Your available {profile.availableTime} is perfect for structured workouts</li>
                <li>• Focus on your top goals: {profile.goals.slice(0, 2).join(' and ')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Safety Reminders:</h4>
              <ul className="space-y-1 text-sm">
                <li>• Always warm up before exercising</li>
                <li>• Stay hydrated during workouts</li>
                <li>• Listen to your body and rest when needed</li>
                <li>• Consult healthcare providers for medical concerns</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}