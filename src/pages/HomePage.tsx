import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Brain, Heart, Zap } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            repeatDelay: 2
          }}
          className="inline-block mb-6"
        >
          <div className="text-8xl mb-4">✨</div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          VibeFlow
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-8"
        >
          Your AI friend for stress-free productivity
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-6 text-center">
            <Brain className="h-8 w-8 mx-auto mb-3 text-blue-500" />
            <h3 className="font-semibold mb-2">Mood-Aware</h3>
            <p className="text-sm text-muted-foreground">Adapts to how you're feeling</p>
          </div>

          <div className="glass-card rounded-2xl p-6 text-center">
            <Sparkles className="h-8 w-8 mx-auto mb-3 text-purple-500" />
            <h3 className="font-semibold mb-2">AI-Powered</h3>
            <p className="text-sm text-muted-foreground">Smart task parsing & insights</p>
          </div>

          <div className="glass-card rounded-2xl p-6 text-center">
            <Heart className="h-8 w-8 mx-auto mb-3 text-pink-500" />
            <h3 className="font-semibold mb-2">Supportive</h3>
            <p className="text-sm text-muted-foreground">Motivational & understanding</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="text-lg px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            <Zap className="mr-2 h-5 w-5" />
            Get Started
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-sm text-muted-foreground"
        >
          No signup required • Works offline • Your data stays yours
        </motion.p>
      </motion.div>
    </div>
  );
}
