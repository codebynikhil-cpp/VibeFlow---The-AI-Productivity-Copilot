import { motion } from 'framer-motion';
import { useVibeStore, Mood } from '@/store/useVibeStore';
import { Smile, Frown, Zap } from 'lucide-react';

const moodConfig: Record<Mood, { icon: typeof Smile; emoji: string; label: string; color: string }> = {
  stressed: { icon: Frown, emoji: '😰', label: 'Stressed', color: 'bg-stressed' },
  motivated: { icon: Zap, emoji: '🔥', label: 'Motivated', color: 'bg-motivated' },
  tired: { icon: Smile, emoji: '😴', label: 'Tired', color: 'bg-tired' },
};

export function MoodIndicator() {
  const currentMood = useVibeStore((state) => state.currentMood);
  const config = moodConfig[currentMood];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed top-4 right-4 z-50"
    >
      <div className="glass-card rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <span className="text-2xl">{config.emoji}</span>
        </motion.div>
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Current Vibe</span>
          <span className="text-sm font-medium">{config.label}</span>
        </div>
      </div>
    </motion.div>
  );
}
