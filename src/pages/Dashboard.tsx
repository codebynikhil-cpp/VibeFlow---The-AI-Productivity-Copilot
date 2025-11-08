import { useState } from 'react';
import { motion } from 'framer-motion';
import { useVibeStore } from '@/store/useVibeStore';
import { TaskCard } from '@/components/TaskCard';
import { VibeFeedback } from '@/components/VibeFeedback';
import { AddTaskModal } from '@/components/AddTaskModal';
import { MoodIndicator } from '@/components/MoodIndicator';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, BarChart3, Timer, FileText, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'today' | 'week' | 'completed'>('all');
  const { tasks, currentMood } = useVibeStore();
  const navigate = useNavigate();

  const filteredTasks = filter === 'all' 
    ? tasks.filter(t => !t.completed)
    : useVibeStore.getState().getTasksByFilter(filter);

  const moodBg = {
    stressed: 'mood-gradient-stressed',
    motivated: 'mood-gradient-motivated',
    tired: 'mood-gradient-tired',
  };

  return (
    <div className={`min-h-screen ${moodBg[currentMood]} transition-all duration-1000`}>
      <MoodIndicator />
      
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => navigate('/')}>
                <Home className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => navigate('/progress')}>
                <BarChart3 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => navigate('/focus')}>
                <Timer className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => navigate('/notes')}>
                <FileText className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-lg text-muted-foreground">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <VibeFeedback />

            {/* Task Filters */}
            <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
              <TabsList className="w-full glass-card">
                <TabsTrigger value="all" className="flex-1">All Tasks</TabsTrigger>
                <TabsTrigger value="today" className="flex-1">Today</TabsTrigger>
                <TabsTrigger value="week" className="flex-1">This Week</TabsTrigger>
                <TabsTrigger value="completed" className="flex-1">Completed</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Task List */}
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-2xl p-12 text-center"
                >
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
                  <p className="text-muted-foreground mb-4">
                    {filter === 'completed' 
                      ? "You haven't completed any tasks yet"
                      : "Add your first task to get started!"}
                  </p>
                  {filter !== 'completed' && (
                    <Button onClick={() => setIsAddModalOpen(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Task
                    </Button>
                  )}
                </motion.div>
              ) : (
                filteredTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Tasks</span>
                  <span className="text-2xl font-bold">{tasks.filter(t => !t.completed).length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Completed</span>
                  <span className="text-2xl font-bold text-green-600">
                    {tasks.filter(t => t.completed).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">This Week</span>
                  <span className="text-2xl font-bold">
                    {useVibeStore.getState().getTasksByFilter('week').length}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/focus')}
                >
                  <Timer className="mr-2 h-4 w-4" />
                  Start Focus Session
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/notes')}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Meeting Notes
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => navigate('/progress')}
                >
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Progress
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          size="lg"
          className="rounded-full h-16 w-16 shadow-2xl"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </motion.div>

      <AddTaskModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
