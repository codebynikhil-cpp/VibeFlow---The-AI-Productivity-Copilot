import { motion } from 'framer-motion';
import { useVibeStore } from '@/store/useVibeStore';
import { getMoodMessage } from '@/utils/aiSimulation';
import { Heart } from 'lucide-react';

export function VibeFeedback() {
  const { currentMood, tasks } = useVibeStore();
  const hasActiveTasks = tasks.some((task) => !task.completed);
  const message = getMoodMessage(currentMood, hasActiveTasks);

  const bgColors = {
    stressed: 'bg-stressed/10 border-stressed/20',
    motivated: 'bg-motivated/10 border-motivated/20',
    tired: 'bg-tired/10 border-tired/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card rounded-2xl p-6 border-2 ${bgColors[currentMood]}`}
    >
      <div className="flex items-start gap-3">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Heart className="h-6 w-6 text-pink-500 fill-pink-500" />
        </motion.div>
        <div>
          <h3 className="font-semibold text-lg mb-1">Your AI Companion</h3>
          <p className="text-muted-foreground">{message}</p>
        </div>
      </div>
    </motion.div>
  );
}
