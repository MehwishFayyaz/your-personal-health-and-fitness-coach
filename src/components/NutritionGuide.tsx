'use client';

import { useState } from 'react';

interface NutritionPlan {
  id: string;
  name: string;
  goal: 'weight-loss' | 'muscle-gain' | 'maintenance' | 'athletic';
  calories: number;
  macros: {
    protein: { grams: number; percentage: number };
    carbs: { grams: number; percentage: number };
    fats: { grams: number; percentage: number };
  };
  meals: {
    name: string;
    calories: number;
    foods: string[];
    time: string;
  }[];
}

interface Food {
  name: string;
  calories: number; // per 100g
  protein: number; // grams per 100g
  carbs: number; // grams per 100g
  fats: number; // grams per 100g
  category: 'protein' | 'carbs' | 'fats' | 'vegetables' | 'fruits' | 'dairy';
}

export function NutritionGuide() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [userStats, setUserStats] = useState({
    age: 25,
    weight: 70, // kg
    height: 170, // cm
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'maintenance'
  });

  const foods: Food[] = [
    { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, category: 'protein' },
    { name: 'Salmon', calories: 208, protein: 25, carbs: 0, fats: 12, category: 'protein' },
    { name: 'Eggs', calories: 155, protein: 13, carbs: 1, fats: 11, category: 'protein' },
    { name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fats: 0.4, category: 'dairy' },
    { name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fats: 0.9, category: 'carbs' },
    { name: 'Quinoa', calories: 120, protein: 4.4, carbs: 22, fats: 1.9, category: 'carbs' },
    { name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, category: 'carbs' },
    { name: 'Avocado', calories: 160, protein: 2, carbs: 9, fats: 15, category: 'fats' },
    { name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 50, category: 'fats' },
    { name: 'Olive Oil', calories: 884, protein: 0, carbs: 0, fats: 100, category: 'fats' },
    { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, category: 'vegetables' },
    { name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, category: 'vegetables' },
    { name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, category: 'fruits' },
    { name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fats: 0.2, category: 'fruits' }
  ];

  // Calculate BMR (Basal Metabolic Rate)
  const calculateBMR = () => {
    const { weight, height, age, gender } = userStats;
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  };

  // Calculate TDEE (Total Daily Energy Expenditure)
  const calculateTDEE = () => {
    const bmr = calculateBMR();
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };
    return bmr * activityMultipliers[userStats.activityLevel as keyof typeof activityMultipliers];
  };

  // Calculate target calories based on goal
  const getTargetCalories = () => {
    const tdee = calculateTDEE();
    switch (userStats.goal) {
      case 'weight-loss':
        return tdee - 500; // 500 calorie deficit
      case 'muscle-gain':
        return tdee + 300; // 300 calorie surplus
      case 'athletic':
        return tdee + 200; // slight surplus for performance
      default:
        return tdee; // maintenance
    }
  };

  // Calculate macronutrient breakdown
  const getMacros = () => {
    const calories = getTargetCalories();
    const weight = userStats.weight;
    
    let proteinRatio = 0.25; // 25% protein
    let carbRatio = 0.45; // 45% carbs  
    let fatRatio = 0.30; // 30% fats

    // Adjust based on goal
    if (userStats.goal === 'muscle-gain') {
      proteinRatio = 0.30;
      carbRatio = 0.40;
      fatRatio = 0.30;
    } else if (userStats.goal === 'weight-loss') {
      proteinRatio = 0.35;
      carbRatio = 0.35;
      fatRatio = 0.30;
    }

    return {
      protein: {
        grams: Math.round((calories * proteinRatio) / 4), // 4 cal per gram
        percentage: Math.round(proteinRatio * 100)
      },
      carbs: {
        grams: Math.round((calories * carbRatio) / 4), // 4 cal per gram
        percentage: Math.round(carbRatio * 100)
      },
      fats: {
        grams: Math.round((calories * fatRatio) / 9), // 9 cal per gram
        percentage: Math.round(fatRatio * 100)
      }
    };
  };

  const sampleMealPlans: NutritionPlan[] = [
    {
      id: '1',
      name: 'Weight Loss Plan',
      goal: 'weight-loss',
      calories: 1800,
      macros: {
        protein: { grams: 158, percentage: 35 },
        carbs: { grams: 158, percentage: 35 },
        fats: { grams: 60, percentage: 30 }
      },
      meals: [
        {
          name: 'Breakfast',
          calories: 400,
          time: '7:00 AM',
          foods: ['Greek yogurt (200g)', 'Berries (100g)', 'Almonds (15g)', 'Honey (1 tbsp)']
        },
        {
          name: 'Lunch',
          calories: 500,
          time: '12:30 PM',
          foods: ['Grilled chicken breast (150g)', 'Quinoa (80g dry)', 'Mixed vegetables (200g)', 'Olive oil (1 tbsp)']
        },
        {
          name: 'Snack',
          calories: 250,
          time: '3:30 PM',
          foods: ['Apple (1 medium)', 'Almond butter (2 tbsp)']
        },
        {
          name: 'Dinner',
          calories: 550,
          time: '7:00 PM',
          foods: ['Salmon (150g)', 'Sweet potato (200g)', 'Spinach salad (100g)', 'Avocado (50g)']
        },
        {
          name: 'Evening Snack',
          calories: 100,
          time: '9:00 PM',
          foods: ['Herbal tea', 'Small handful of nuts (10g)']
        }
      ]
    },
    {
      id: '2',
      name: 'Muscle Building Plan',
      goal: 'muscle-gain',
      calories: 2400,
      macros: {
        protein: { grams: 180, percentage: 30 },
        carbs: { grams: 240, percentage: 40 },
        fats: { grams: 80, percentage: 30 }
      },
      meals: [
        {
          name: 'Breakfast',
          calories: 550,
          time: '7:00 AM',
          foods: ['Oatmeal (80g dry)', 'Banana (1 large)', 'Protein powder (30g)', 'Almond butter (2 tbsp)']
        },
        {
          name: 'Pre-Workout',
          calories: 200,
          time: '10:00 AM',
          foods: ['Banana (1 medium)', 'Dates (3 pieces)']
        },
        {
          name: 'Post-Workout',
          calories: 300,
          time: '11:30 AM',
          foods: ['Whey protein shake (40g)', 'Milk (300ml)', 'Berries (100g)']
        },
        {
          name: 'Lunch',
          calories: 650,
          time: '1:00 PM',
          foods: ['Chicken breast (200g)', 'Brown rice (100g dry)', 'Mixed vegetables (150g)', 'Olive oil (2 tbsp)']
        },
        {
          name: 'Snack',
          calories: 350,
          time: '4:00 PM',
          foods: ['Greek yogurt (200g)', 'Granola (50g)', 'Honey (1 tbsp)']
        },
        {
          name: 'Dinner',
          calories: 600,
          time: '7:30 PM',
          foods: ['Lean beef (150g)', 'Quinoa (100g dry)', 'Roasted vegetables (200g)', 'Avocado (80g)']
        }
      ]
    }
  ];

  const nutritionTips = [
    {
      category: 'Hydration',
      icon: '💧',
      tips: [
        'Drink 8-10 glasses of water daily',
        'Start your day with a glass of water',
        'Drink water before, during, and after workouts',
        'Monitor urine color - pale yellow is ideal'
      ]
    },
    {
      category: 'Meal Timing',
      icon: '⏰',
      tips: [
        'Eat every 3-4 hours to maintain energy',
        'Have protein within 30 minutes after workout',
        'Don\'t skip breakfast - it kickstarts metabolism',
        'Stop eating 2-3 hours before bedtime'
      ]
    },
    {
      category: 'Food Quality',
      icon: '🥗',
      tips: [
        'Choose whole foods over processed',
        'Include colorful vegetables in every meal',
        'Opt for lean protein sources',
        'Select complex carbohydrates over simple sugars'
      ]
    },
    {
      category: 'Portion Control',
      icon: '🍽️',
      tips: [
        'Use smaller plates to control portions',
        'Fill half your plate with vegetables',
        'Protein portion = palm size',
        'Carb portion = cupped hand size'
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          🥗 Nutrition Guide & Meal Planning
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Personalized nutrition advice, calorie calculation, and meal planning
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-2 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg">
        {[
          { id: 'calculator', label: '🧮 Calorie Calculator' },
          { id: 'meal-plans', label: '🍽️ Meal Plans' },
          { id: 'food-database', label: '📊 Food Database' },
          { id: 'tips', label: '💡 Nutrition Tips' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-green-500 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Calorie Calculator */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="mr-2">🧮</span>
              Personal Calorie & Macro Calculator
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Input Form */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-800 dark:text-white">Your Information:</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      value={userStats.age}
                      onChange={(e) => setUserStats({...userStats, age: parseInt(e.target.value) || 0})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Gender
                    </label>
                    <select
                      value={userStats.gender}
                      onChange={(e) => setUserStats({...userStats, gender: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={userStats.weight}
                      onChange={(e) => setUserStats({...userStats, weight: parseInt(e.target.value) || 0})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={userStats.height}
                      onChange={(e) => setUserStats({...userStats, height: parseInt(e.target.value) || 0})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Activity Level
                  </label>
                  <select
                    value={userStats.activityLevel}
                    onChange={(e) => setUserStats({...userStats, activityLevel: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="sedentary">Sedentary (desk job, no exercise)</option>
                    <option value="light">Light (light exercise 1-3 days/week)</option>
                    <option value="moderate">Moderate (moderate exercise 3-5 days/week)</option>
                    <option value="active">Active (hard exercise 6-7 days/week)</option>
                    <option value="very_active">Very Active (physical job + exercise)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Goal
                  </label>
                  <select
                    value={userStats.goal}
                    onChange={(e) => setUserStats({...userStats, goal: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="weight-loss">Weight Loss</option>
                    <option value="maintenance">Maintain Weight</option>
                    <option value="muscle-gain">Muscle Gain</option>
                    <option value="athletic">Athletic Performance</option>
                  </select>
                </div>
              </div>

              {/* Results */}
              <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 rounded-lg p-6">
                <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Your Nutrition Plan:</h4>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500">{Math.round(getTargetCalories())}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Daily Calories</div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-blue-500">{getMacros().protein.grams}g</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Protein ({getMacros().protein.percentage}%)</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-orange-500">{getMacros().carbs.grams}g</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Carbs ({getMacros().carbs.percentage}%)</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-purple-500">{getMacros().fats.grams}g</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Fats ({getMacros().fats.percentage}%)</div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded p-3">
                    <h5 className="font-medium text-gray-800 dark:text-white mb-2">Additional Info:</h5>
                    <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                      <div>BMR: {Math.round(calculateBMR())} calories</div>
                      <div>TDEE: {Math.round(calculateTDEE())} calories</div>
                      <div>Water: {Math.round(userStats.weight * 35)}ml per day</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meal Plans */}
      {activeTab === 'meal-plans' && (
        <div className="space-y-6">
          {sampleMealPlans.map((plan) => (
            <div key={plan.id} className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{plan.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {plan.calories} calories • {plan.macros.protein.grams}P / {plan.macros.carbs.grams}C / {plan.macros.fats.grams}F
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  plan.goal === 'weight-loss' ? 'bg-red-100 text-red-800' :
                  plan.goal === 'muscle-gain' ? 'bg-green-100 text-green-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {plan.goal.replace('-', ' ').toUpperCase()}
                </span>
              </div>

              {/* Macronutrient Breakdown */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                  <div className="text-lg font-bold text-blue-500">{plan.macros.protein.grams}g</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Protein ({plan.macros.protein.percentage}%)</div>
                </div>
                <div className="text-center p-3 bg-orange-50 dark:bg-orange-900 rounded-lg">
                  <div className="text-lg font-bold text-orange-500">{plan.macros.carbs.grams}g</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Carbs ({plan.macros.carbs.percentage}%)</div>
                </div>
                <div className="text-center p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
                  <div className="text-lg font-bold text-purple-500">{plan.macros.fats.grams}g</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Fats ({plan.macros.fats.percentage}%)</div>
                </div>
              </div>

              {/* Meal Schedule */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 dark:text-white">Daily Meal Plan:</h4>
                {plan.meals.map((meal, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-medium text-gray-800 dark:text-white">{meal.name}</h5>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {meal.time} • {meal.calories} cal
                      </div>
                    </div>
                    <ul className="text-sm text-gray-600 dark:text-gray-300">
                      {meal.foods.map((food, foodIndex) => (
                        <li key={foodIndex} className="ml-4">• {food}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition-colors">
                  📋 Use This Plan
                </button>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors">
                  ✏️ Customize Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Food Database */}
      {activeTab === 'food-database' && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
            <span className="mr-2">📊</span>
            Food Nutrition Database
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left p-3 text-gray-800 dark:text-white">Food</th>
                  <th className="text-left p-3 text-gray-800 dark:text-white">Category</th>
                  <th className="text-left p-3 text-gray-800 dark:text-white">Calories/100g</th>
                  <th className="text-left p-3 text-gray-800 dark:text-white">Protein (g)</th>
                  <th className="text-left p-3 text-gray-800 dark:text-white">Carbs (g)</th>
                  <th className="text-left p-3 text-gray-800 dark:text-white">Fats (g)</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 dark:text-gray-300">
                {foods.map((food, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="p-3 font-medium">{food.name}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        food.category === 'protein' ? 'bg-blue-100 text-blue-800' :
                        food.category === 'carbs' ? 'bg-orange-100 text-orange-800' :
                        food.category === 'fats' ? 'bg-purple-100 text-purple-800' :
                        food.category === 'vegetables' ? 'bg-green-100 text-green-800' :
                        food.category === 'fruits' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {food.category}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-gray-800 dark:text-white">{food.calories}</td>
                    <td className="p-3">{food.protein}</td>
                    <td className="p-3">{food.carbs}</td>
                    <td className="p-3">{food.fats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Note:</strong> Nutritional values are per 100g of food. Actual values may vary based on preparation method and source.
              Always check food labels for the most accurate information.
            </p>
          </div>
        </div>
      )}

      {/* Nutrition Tips */}
      {activeTab === 'tips' && (
        <div className="space-y-6">
          {nutritionTips.map((tip, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                <span className="mr-3 text-2xl">{tip.icon}</span>
                {tip.category}
              </h3>
              <ul className="space-y-2">
                {tip.tips.map((tipText, tipIndex) => (
                  <li key={tipIndex} className="flex items-start text-gray-700 dark:text-gray-300">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    {tipText}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Quick Reference */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="mr-2">🔄</span>
              Quick Reference Guide
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Portion Sizes (Visual Guide)</h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>🤚 <strong>Protein:</strong> Palm-sized portion</li>
                  <li>✊ <strong>Vegetables:</strong> Fist-sized portion</li>
                  <li>🥄 <strong>Carbs:</strong> Cupped hand portion</li>
                  <li>👍 <strong>Fats:</strong> Thumb-sized portion</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-3">Healthy Swaps</h4>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>🔄 White rice → Brown rice/Quinoa</li>
                  <li>🔄 Sugar → Natural sweeteners/Fruit</li>
                  <li>🔄 Fried foods → Grilled/Baked</li>
                  <li>🔄 Soda → Sparkling water + fruit</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}