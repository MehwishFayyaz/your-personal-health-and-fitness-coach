'use client';

import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'question' | 'workout-plan' | 'nutrition-advice' | 'general';
}

interface WorkoutSuggestion {
  name: string;
  type: string;
  duration: string;
  difficulty: string;
  exercises: string[];
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Personal Health & Fitness Coach! 🤖💪 I can help you with:\n\n• Personalized workout plans\n• Yoga sequences and poses\n• Gym and strength training advice\n• Cardio routines\n• Nutrition guidance\n• Exercise form tips\n• Injury prevention\n• Motivation and goal setting\n\nWhat would you like to know about fitness today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'general'
    }
  ]);
  
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI Knowledge base for fitness responses
  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Yoga related queries
    if (message.includes('yoga') || message.includes('flexibility') || message.includes('stretch')) {
      if (message.includes('beginner')) {
        return "🧘‍♀️ **Perfect! Here's a beginner-friendly yoga routine:**\n\n**Daily 15-Minute Yoga Flow:**\n• Mountain Pose (2 min) - Stand tall, breathe deeply\n• Child's Pose (2 min) - Rest and center yourself\n• Cat-Cow Stretches (3 min) - Warm up your spine\n• Downward Dog (3 min) - Full body stretch\n• Warrior I (2 min each side) - Build strength\n• Savasana (3 min) - Final relaxation\n\n**Tips:**\n✅ Start with 10-15 minutes daily\n✅ Focus on breathing throughout\n✅ Never force a pose - listen to your body\n✅ Use props like blocks or straps if needed\n\nWould you like specific instructions for any of these poses?";
      }
      if (message.includes('advanced') || message.includes('challenging')) {
        return "🔥 **Advanced Yoga Challenge Sequence:**\n\n**Power Vinyasa Flow (45-60 min):**\n• Sun Salutation A & B (10 min warm-up)\n• Standing sequence with arm balances (15 min)\n• Crow Pose → Chaturanga transitions (10 min)\n• Headstand or Forearm stand (5 min)\n• Backbends: Wheel, King Pigeon (10 min)\n• Hip openers and deep twists (10 min)\n• Meditation (5 min)\n\n**Advanced Poses to Master:**\n💪 Eight-Angle Pose (Astavakrasana)\n💪 Flying Pigeon\n💪 Scorpion Pose\n💪 One-handed Tree Pose\n\n⚠️ **Safety First:** Practice advanced poses under guidance and warm up thoroughly!";
      }
      return "🧘‍♀️ **Yoga is fantastic for flexibility, strength, and mental clarity!**\n\n**Popular Yoga Styles:**\n• **Hatha** - Gentle, great for beginners\n• **Vinyasa** - Flowing movements, moderate intensity\n• **Ashtanga** - Athletic and demanding\n• **Bikram** - Hot yoga, 26 specific poses\n• **Yin** - Passive poses, deep stretching\n\n**Benefits:**\n✨ Improves flexibility and balance\n✨ Builds core strength\n✨ Reduces stress and anxiety\n✨ Better sleep quality\n✨ Enhanced mind-body connection\n\nWhat specific aspect of yoga interests you most?";
    }

    // Gym/Strength training queries
    if (message.includes('gym') || message.includes('strength') || message.includes('muscle') || message.includes('weight')) {
      if (message.includes('beginner')) {
        return "🏋️‍♂️ **Perfect starting point! Here's your beginner strength program:**\n\n**3-Day Full Body Routine:**\n\n**Day 1 & 3: Upper Body Focus**\n• Push-ups (3 sets of 8-12)\n• Dumbbell rows (3 sets of 10-12)\n• Overhead press (3 sets of 8-10)\n• Bicep curls (2 sets of 12-15)\n• Tricep dips (2 sets of 10-12)\n\n**Day 2: Lower Body & Core**\n• Squats (3 sets of 10-15)\n• Lunges (3 sets of 10 each leg)\n• Deadlifts (3 sets of 8-10)\n• Plank (3 sets of 30-60 seconds)\n• Glute bridges (3 sets of 15)\n\n**Key Tips:**\n✅ Rest 2-3 days between sessions\n✅ Focus on proper form over heavy weight\n✅ Start with bodyweight, progress to weights\n✅ Track your progress weekly\n\nNeed help with form for any specific exercise?";
      }
      if (message.includes('muscle gain') || message.includes('bulk')) {
        return "💪 **Muscle Building Strategy:**\n\n**Training Program:**\n• 4-5 days per week\n• Focus on compound movements\n• 6-12 rep range for hypertrophy\n• Progressive overload weekly\n\n**Key Exercises:**\n🔥 Deadlifts - Full body mass builder\n🔥 Squats - Lower body powerhouse\n🔥 Bench Press - Upper body mass\n🔥 Pull-ups - Back width and strength\n🔥 Overhead Press - Shoulder development\n🔥 Rows - Back thickness\n\n**Nutrition for Muscle Gain:**\n🍗 Protein: 1.6-2.2g per kg body weight\n🍞 Carbs: 4-7g per kg for energy\n🥑 Fats: 20-35% of total calories\n💧 Water: 3-4 liters daily\n😴 Sleep: 7-9 hours for recovery\n\n**Supplements to Consider:**\n• Whey protein\n• Creatine monohydrate\n• Multivitamin\n\nWhat's your current training experience?";
      }
      return "🏋️‍♂️ **Strength training builds muscle, bone density, and metabolism!**\n\n**Training Splits:**\n• **Full Body** - 3 days/week (beginners)\n• **Upper/Lower** - 4 days/week (intermediate)\n• **Push/Pull/Legs** - 6 days/week (advanced)\n• **Body Part Split** - 5-6 days/week (advanced)\n\n**Progressive Overload Methods:**\n📈 Increase weight gradually\n📈 Add more sets or reps\n📈 Improve range of motion\n📈 Decrease rest time\n📈 Increase training frequency\n\nWhat are your strength training goals?";
    }

    // Cardio queries
    if (message.includes('cardio') || message.includes('running') || message.includes('hiit') || message.includes('burn')) {
      if (message.includes('hiit') || message.includes('intense')) {
        return "🔥 **High-Intensity Interval Training (HIIT) Workouts:**\n\n**20-Minute HIIT Circuit:**\n⏱️ **Work: 30 seconds, Rest: 30 seconds**\n\n**Round 1:** (Repeat 3x)\n• Jumping Jacks\n• Burpees\n• High Knees\n• Mountain Climbers\n\n**Round 2:** (Repeat 3x)\n• Squat Jumps\n• Push-up to T\n• Plank Jacks\n• Bicycle Crunches\n\n**Benefits:**\n💥 Burns calories for 24+ hours post-workout\n💥 Improves cardiovascular health\n💥 Time-efficient (15-30 minutes)\n💥 No equipment needed\n💥 Boosts metabolism\n\n**Beginner Modification:**\n• Work: 20 seconds, Rest: 40 seconds\n• Remove jumping movements\n• Focus on form over speed\n\nHow many days per week are you planning to do HIIT?";
      }
      if (message.includes('running') || message.includes('jogging')) {
        return "🏃‍♀️ **Running Program for All Levels:**\n\n**Beginner (Couch to 5K Style):**\n**Week 1-2:** Alternate 1 min run, 2 min walk (20 min total)\n**Week 3-4:** Alternate 2 min run, 2 min walk (25 min total)\n**Week 5-6:** Alternate 5 min run, 1 min walk (30 min total)\n**Week 7-8:** Run 20-30 minutes continuously\n\n**Intermediate Training:**\n• 3-4 runs per week\n• 1 long run, 1 tempo run, 2 easy runs\n• Gradually increase weekly mileage by 10%\n\n**Advanced Training:**\n• 5-6 runs per week\n• Include intervals, hills, fartlek\n• Peak weekly mileage varies by goal\n\n**Running Tips:**\n👟 Proper running shoes are crucial\n👟 Land midfoot, not heel-strike\n👟 Keep cadence around 170-180 steps/min\n👟 Breathe naturally, rhythmically\n👟 Start slow, build gradually\n\nWhat's your current running experience?";
      }
      return "❤️ **Cardio Benefits & Options:**\n\n**Cardio Benefits:**\n• Strengthens heart and lungs\n• Burns calories effectively\n• Improves endurance\n• Reduces disease risk\n• Boosts mood and energy\n• Better sleep quality\n\n**Types of Cardio:**\n🚴‍♂️ **Low Impact:** Swimming, cycling, elliptical\n🏃‍♂️ **High Impact:** Running, jumping rope, dancing\n⚡ **HIIT:** Short bursts, maximum effort\n🚶‍♀️ **LISS:** Steady-state, moderate intensity\n\n**Frequency Recommendations:**\n• Beginners: 3-4 sessions/week, 20-30 min\n• Intermediate: 4-5 sessions/week, 30-45 min\n• Advanced: 5-6 sessions/week, 45-60 min\n\nWhat type of cardio interests you most?";
    }

    // Nutrition queries
    if (message.includes('nutrition') || message.includes('diet') || message.includes('food') || message.includes('eat')) {
      if (message.includes('weight loss') || message.includes('lose weight')) {
        return "🍎 **Nutrition for Weight Loss:**\n\n**Key Principles:**\n• Create caloric deficit (burn more than you consume)\n• Focus on whole, unprocessed foods\n• Prioritize protein at every meal\n• Include plenty of vegetables\n• Stay hydrated\n\n**Macronutrient Targets:**\n🥩 **Protein:** 1.6-2.2g per kg body weight\n🥖 **Carbs:** 3-5g per kg (focus on complex carbs)\n🥑 **Fats:** 0.5-1.5g per kg (healthy fats)\n\n**Sample Day:**\n**Breakfast:** Greek yogurt with berries and nuts\n**Lunch:** Grilled chicken salad with olive oil\n**Snack:** Apple with almond butter\n**Dinner:** Salmon, quinoa, and roasted vegetables\n**Hydration:** 2-3 liters of water\n\n**Tips:**\n✅ Meal prep for success\n✅ Control portions\n✅ Eat slowly and mindfully\n✅ Track your intake initially\n✅ Allow occasional treats (80/20 rule)\n\nNeed help creating a specific meal plan?";
      }
      if (message.includes('muscle gain') || message.includes('bulk')) {
        return "🍗 **Nutrition for Muscle Building:**\n\n**Caloric Surplus:** Eat 300-500 calories above maintenance\n\n**Macronutrient Breakdown:**\n💪 **Protein:** 1.6-2.2g per kg body weight\n⚡ **Carbs:** 4-7g per kg (fuel for workouts)\n🥑 **Fats:** 20-35% of total calories\n\n**Best Protein Sources:**\n• Lean meats (chicken, turkey, lean beef)\n• Fish and seafood\n• Eggs and egg whites\n• Dairy (Greek yogurt, cottage cheese)\n• Plant proteins (lentils, quinoa, tofu)\n\n**Pre-Workout (1-2 hours before):**\n• Complex carbs + moderate protein\n• Example: Oatmeal with banana and protein powder\n\n**Post-Workout (within 30 minutes):**\n• Fast-digesting protein + simple carbs\n• Example: Whey shake with fruit\n\n**Sample Muscle-Building Day:**\n**Meal 1:** 3 eggs + oatmeal + berries\n**Meal 2:** Protein shake + banana\n**Meal 3:** Chicken breast + rice + vegetables\n**Meal 4:** Greek yogurt + nuts\n**Meal 5:** Salmon + sweet potato + salad\n**Meal 6:** Casein protein or cottage cheese\n\nHow many calories are you currently eating?";
      }
      return "🥗 **Balanced Nutrition Fundamentals:**\n\n**Macronutrients:**\n🥩 **Proteins:** Build/repair muscles (20-30%)\n🍞 **Carbs:** Primary energy source (45-65%)\n🥑 **Fats:** Hormone production, vitamins (20-35%)\n\n**Micronutrients:**\n🍊 **Vitamins:** Support immune system\n🥬 **Minerals:** Bone health, muscle function\n💧 **Water:** Transport nutrients, temperature regulation\n\n**Healthy Plate Guide:**\n• 1/2 plate: Colorful vegetables\n• 1/4 plate: Lean protein\n• 1/4 plate: Complex carbohydrates\n• Healthy fats: Nuts, oils, avocado\n\n**General Guidelines:**\n✅ Eat 5-6 small meals throughout day\n✅ Include protein at every meal\n✅ Choose whole grains over refined\n✅ Limit processed foods and sugar\n✅ Stay hydrated (8-10 glasses water/day)\n\nWhat specific nutrition goal are you working toward?";
    }

    // Injury prevention and recovery
    if (message.includes('injury') || message.includes('pain') || message.includes('recovery') || message.includes('sore')) {
      return "🏥 **Injury Prevention & Recovery:**\n\n**Prevention Strategies:**\n• Always warm up before exercise (5-10 min)\n• Cool down and stretch after workouts\n• Progress gradually - don't rush\n• Use proper form over heavy weight\n• Get adequate sleep (7-9 hours)\n• Stay hydrated and eat well\n• Listen to your body\n\n**Common Problem Areas:**\n🦵 **Knees:** Strengthen glutes and hips\n🏃‍♂️ **Lower Back:** Core strengthening, hip mobility\n💪 **Shoulders:** Rotator cuff exercises, posture work\n🦵 **Ankles:** Balance training, calf stretches\n\n**Recovery Methods:**\n❄️ Ice for acute injuries (first 48 hours)\n🔥 Heat for muscle stiffness\n💆‍♂️ Massage and foam rolling\n🛁 Epsom salt baths\n😴 Prioritize sleep quality\n🥤 Stay hydrated\n\n**When to See a Professional:**\n⚠️ Sharp, shooting pain\n⚠️ Pain that worsens with time\n⚠️ Swelling that doesn't decrease\n⚠️ Loss of range of motion\n⚠️ Numbness or tingling\n\n**Always consult healthcare providers for persistent pain!**\n\nAre you experiencing any specific discomfort?";
    }

    // Motivation and goal setting
    if (message.includes('motivation') || message.includes('goal') || message.includes('start') || message.includes('help')) {
      return "🎯 **Motivation & Goal Setting:**\n\n**SMART Goals Framework:**\n📌 **Specific:** Clear, well-defined objectives\n📏 **Measurable:** Track progress with numbers\n🎯 **Achievable:** Realistic and attainable\n💡 **Relevant:** Meaningful to your life\n⏰ **Time-bound:** Set deadlines\n\n**Example Goals:**\n• \"Lose 5kg in 3 months through 4 workouts/week\"\n• \"Complete a 5K run in under 30 minutes by June\"\n• \"Do 20 push-ups in a row within 6 weeks\"\n• \"Attend yoga class 3x/week for improved flexibility\"\n\n**Staying Motivated:**\n🏆 Celebrate small victories\n📱 Track progress visually\n👥 Find workout buddy or community\n📸 Take progress photos\n🎵 Create energizing playlists\n📝 Keep a fitness journal\n🎁 Reward milestones (non-food)\n\n**Overcoming Plateaus:**\n• Change workout routine every 4-6 weeks\n• Try new activities to stay engaged\n• Adjust nutrition as needed\n• Get adequate rest and recovery\n• Reassess and adjust goals\n\n**Remember:** Progress isn't always linear. Focus on consistency over perfection!\n\nWhat specific fitness goal would you like to work toward?";
    }

    // Default response for unrecognized queries
    return "🤖 I'd love to help you with that! As your AI Fitness Coach, I can provide guidance on:\n\n🧘‍♀️ **Yoga & Flexibility**\n🏋️‍♂️ **Strength Training & Gym**\n🏃‍♀️ **Cardio & Running**\n🥗 **Nutrition & Diet**\n🏥 **Injury Prevention**\n🎯 **Goal Setting & Motivation**\n💪 **Exercise Form & Techniques**\n\nCould you be more specific about what aspect of fitness you'd like to explore? For example:\n• \"I want to start yoga as a beginner\"\n• \"How do I build muscle?\"\n• \"What's the best cardio for weight loss?\"\n• \"Help me create a workout plan\"\n\nWhat would you like to know? 💪";
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: currentMessage,
      sender: 'user',
      timestamp: new Date(),
      type: 'question'
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(currentMessage),
        sender: 'ai',
        timestamp: new Date(),
        type: 'general'
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "How do I start yoga as a beginner?",
    "Create a muscle-building workout plan",
    "Best cardio for weight loss?",
    "Nutrition for muscle gain",
    "Help with injury prevention",
    "Motivational tips for consistency"
  ];

  return (
    <div className="h-[600px] flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-lg">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <h3 className="font-semibold">AI Fitness Coach</h3>
            <p className="text-sm opacity-90">Your personal health and fitness expert</p>
          </div>
          <div className="ml-auto flex items-center">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
            <span className="text-xs">Online</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-sm'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-sm'
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {message.text}
              </div>
              <div className="text-xs opacity-70 mt-2">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white p-3 rounded-lg rounded-bl-sm">
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
                <span className="text-sm text-gray-500 ml-2">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-600">
        <div className="mb-3">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.slice(0, 3).map((question, index) => (
              <button
                key={index}
                onClick={() => setCurrentMessage(question)}
                className="text-xs px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-600">
        <div className="flex space-x-2">
          <textarea
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about fitness, nutrition, or health..."
            className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            rows={1}
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!currentMessage.trim() || isTyping}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg transition-colors font-medium"
          >
            Send 📤
          </button>
        </div>
        
        <div className="mt-2 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span className="flex items-center">
            <div className="w-1 h-1 bg-green-400 rounded-full mr-1"></div>
            Powered by AI Fitness Knowledge Base
          </span>
        </div>
      </div>
    </div>
  );
}