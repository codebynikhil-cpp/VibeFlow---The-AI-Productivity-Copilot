import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useVibeStore } from '@/store/useVibeStore';
import { analyzeInput } from '@/utils/aiSimulation';
import { Sparkles, Calendar, AlertCircle, Brain } from 'lucide-react';

interface AddTaskModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const moodEmoji = {
  stressed: '😰',
  motivated: '🔥',
  tired: '😴',
};

export function AddTaskModal({ open, onOpenChange }: AddTaskModalProps) {
  const [input, setInput] = useState('');
  const [parsed, setParsed] = useState<ReturnType<typeof analyzeInput> | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const addTask = useVibeStore((state) => state.addTask);

  const handleAnalyze = () => {
    if (!input.trim()) return;
    
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeInput(input);
      setParsed(result);
      setIsAnalyzing(false);
    }, 800);
  };

  const handleConfirm = () => {
    if (parsed) {
      addTask({
        title: parsed.title,
        dueDate: parsed.dueDate,
        mood: parsed.mood,
        priority: parsed.priority,
        completed: false,
      });
      setInput('');
      setParsed(null);
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setInput('');
    setParsed(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-motivated" />
            Add New Task
          </DialogTitle>
          <DialogDescription>
            Type naturally and let AI parse your task details automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div>
            <Textarea
              placeholder="Type naturally... e.g., 'Ugh I gotta finish the report by Friday'"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[100px] text-base"
              disabled={isAnalyzing || parsed !== null}
            />
          </div>

          <AnimatePresence mode="wait">
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Brain className="h-4 w-4 animate-pulse" />
                <span>Analyzing your task...</span>
              </motion.div>
            )}

            {parsed && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-green-600">
                  <Sparkles className="h-4 w-4" />
                  <span>Task Analyzed</span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="font-medium min-w-[80px]">✅ Task:</span>
                    <span className="text-foreground">{parsed.title}</span>
                  </div>

                  {parsed.dueDate && (
                    <div className="flex items-start gap-2">
                      <span className="font-medium min-w-[80px]">📅 Due:</span>
                      <span className="text-foreground">
                        {new Date(parsed.dueDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start gap-2">
                    <span className="font-medium min-w-[80px]">{moodEmoji[parsed.mood]} Mood:</span>
                    <span className="text-foreground capitalize">{parsed.mood}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="font-medium min-w-[80px]">⚡ Priority:</span>
                    <span
                      className={`capitalize font-medium ${
                        parsed.priority === 'high'
                          ? 'text-red-600'
                          : parsed.priority === 'medium'
                          ? 'text-blue-600'
                          : 'text-gray-600'
                      }`}
                    >
                      {parsed.priority}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2">
            {!parsed ? (
              <Button
                onClick={handleAnalyze}
                disabled={!input.trim() || isAnalyzing}
                className="w-full"
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Task'}
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={handleClose} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleConfirm} className="flex-1">
                  Confirm & Add Task
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
