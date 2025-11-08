import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Target, Flame } from 'lucide-react';
import { useVibeStore } from '@/store/useVibeStore';
import { MoodIndicator } from '@/components/MoodIndicator';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { startOfWeek, addDays, format, isWithinInterval } from 'date-fns';

const MOOD_COLORS = {
  stressed: '#3B82F6',
  motivated: '#F59E0B',
  tired: '#A855F7',
};

export default function Progress() {
  const navigate = useNavigate();
  const tasks = useVibeStore((state) => state.tasks);

  // Calculate tasks completed per day (this week)
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const dailyData = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(weekStart, i);
    const dayStart = new Date(day.setHours(0, 0, 0, 0));
    const dayEnd = new Date(day.setHours(23, 59, 59, 999));
    
    const completed = tasks.filter((task) => {
      if (!task.completed || !task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return isWithinInterval(taskDate, { start: dayStart, end: dayEnd });
    }).length;

    return {
      day: format(day, 'EEE'),
      completed,
    };
  });

  // Calculate tasks by mood
  const moodData = [
    {
      name: 'Stressed',
      value: tasks.filter((t) => t.mood === 'stressed').length,
      color: MOOD_COLORS.stressed,
    },
    {
      name: 'Motivated',
      value: tasks.filter((t) => t.mood === 'motivated').length,
      color: MOOD_COLORS.motivated,
    },
    {
      name: 'Tired',
      value: tasks.filter((t) => t.mood === 'tired').length,
      color: MOOD_COLORS.tired,
    },
  ].filter((d) => d.value > 0);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Calculate streak (mock data for now)
  const streak = Math.min(completedCount, 7);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <MoodIndicator />
      
      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <h1 className="text-4xl font-bold">Your Progress</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Track your productivity journey and celebrate wins
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Target className="h-8 w-8 text-blue-600" />
              <h3 className="text-lg font-semibold">Completion Rate</h3>
            </div>
            <p className="text-4xl font-bold text-blue-600">{completionRate}%</p>
            <p className="text-sm text-muted-foreground mt-2">
              {completedCount} of {totalCount} tasks completed
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Flame className="h-8 w-8 text-orange-600" />
              <h3 className="text-lg font-semibold">Current Streak</h3>
            </div>
            <p className="text-4xl font-bold text-orange-600">{streak}</p>
            <p className="text-sm text-muted-foreground mt-2">days in a row 🔥</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <h3 className="text-lg font-semibold">This Week</h3>
            </div>
            <p className="text-4xl font-bold text-green-600">
              {dailyData.reduce((sum, day) => sum + day.completed, 0)}
            </p>
            <p className="text-sm text-muted-foreground mt-2">tasks completed</p>
          </motion.div>
        </div>

        {/* Encouraging Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6 mb-8 bg-gradient-to-r from-green-50 to-emerald-50"
        >
          <p className="text-lg text-center font-medium">
            {completedCount === 0
              ? "Your journey begins! Add your first task to get started. 🌱"
              : completedCount < 5
              ? "You're building momentum! Keep going! 💪"
              : completedCount < 10
              ? "Impressive progress! You're doing amazing! 🌟"
              : "You're a productivity superstar! Absolutely crushing it! 🚀"}
          </p>
        </motion.div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Daily Completion Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Tasks This Week</h2>
            {dailyData.some(d => d.completed > 0) ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-4xl mb-2">📊</p>
                  <p>Complete tasks to see your progress chart</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Mood Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Tasks by Mood</h2>
            {moodData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={moodData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {moodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-4xl mb-2">🎯</p>
                  <p>Add tasks to see mood distribution</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
