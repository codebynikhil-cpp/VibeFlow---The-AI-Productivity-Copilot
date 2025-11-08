import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Play, Pause, RotateCcw, X, Volume2, VolumeX } from 'lucide-react';
import { useVibeStore } from '@/store/useVibeStore';

const WORK_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60; // 5 minutes

export default function FocusMode() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const navigate = useNavigate();
  const tasks = useVibeStore((state) => state.tasks);
  const activeTasks = tasks.filter(t => !t.completed);
  const currentTask = activeTasks[0];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Switch between work and break
      setIsRunning(false);
      if (isBreak) {
        setTimeLeft(WORK_TIME);
        setIsBreak(false);
      } else {
        setTimeLeft(BREAK_TIME);
        setIsBreak(true);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isBreak]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(isBreak ? BREAK_TIME : WORK_TIME);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((isBreak ? BREAK_TIME : WORK_TIME) - timeLeft) / (isBreak ? BREAK_TIME : WORK_TIME) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 max-w-2xl w-full"
      >
        <div className="glass-card rounded-3xl p-8 md:p-12 text-white backdrop-blur-xl bg-white/10">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold">
              {isBreak ? '☕ Break Time' : '🎯 Focus Mode'}
            </h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/dashboard')}
              className="text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Current Task */}
          {currentTask && !isBreak && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 rounded-2xl bg-white/10 backdrop-blur-sm"
            >
              <p className="text-sm text-white/60 mb-1">Currently focusing on:</p>
              <p className="text-lg font-medium">{currentTask.title}</p>
            </motion.div>
          )}

          {/* Timer Display */}
          <div className="relative mb-12">
            {/* Progress Ring */}
            <svg className="w-full max-w-sm mx-auto" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <motion.circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 90}
                strokeDashoffset={2 * Math.PI * 90 * (1 - progress / 100)}
                transform="rotate(-90 100 100)"
                initial={{ strokeDashoffset: 2 * Math.PI * 90 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 90 * (1 - progress / 100) }}
                transition={{ duration: 0.5 }}
              />
            </svg>

            {/* Time Display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                key={timeLeft}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                <div className="text-7xl md:text-8xl font-bold tabular-nums">
                  {formatTime(timeLeft)}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Button
              size="lg"
              variant="ghost"
              onClick={resetTimer}
              className="text-white hover:bg-white/20 rounded-full h-14 w-14"
            >
              <RotateCcw className="h-6 w-6" />
            </Button>

            <Button
              size="lg"
              onClick={toggleTimer}
              className="rounded-full h-20 w-20 bg-white text-purple-900 hover:bg-white/90 shadow-2xl"
            >
              {isRunning ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8 ml-1" />
              )}
            </Button>

            <Button
              size="lg"
              variant="ghost"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white hover:bg-white/20 rounded-full h-14 w-14"
            >
              {soundEnabled ? (
                <Volume2 className="h-6 w-6" />
              ) : (
                <VolumeX className="h-6 w-6" />
              )}
            </Button>
          </div>

          {/* Info */}
          <div className="text-center text-white/60">
            <p className="text-sm">
              {isBreak 
                ? 'Take a short break. You deserve it! 🌟'
                : 'Stay focused. You\'re doing great! 💪'}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
