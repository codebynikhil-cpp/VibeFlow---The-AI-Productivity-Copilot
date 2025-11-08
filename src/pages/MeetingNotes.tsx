import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, FileText, CheckCircle } from 'lucide-react';
import { summarizeMeetingNotes } from '@/utils/aiSimulation';
import { MoodIndicator } from '@/components/MoodIndicator';

export default function MeetingNotes() {
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState<{ summary: string; actionItems: string[] } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSummarize = () => {
    if (!notes.trim()) return;

    setIsProcessing(true);
    setTimeout(() => {
      const result = summarizeMeetingNotes(notes);
      setSummary(result);
      setIsProcessing(false);
    }, 1500);
  };

  const handleReset = () => {
    setNotes('');
    setSummary(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <MoodIndicator />
      
      <div className="container max-w-4xl mx-auto px-4 py-8">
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
            <FileText className="h-8 w-8 text-indigo-600" />
            <h1 className="text-4xl font-bold">Meeting Notes</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Paste your meeting notes and let AI organize them for you
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4">Your Notes</h2>
              <Textarea
                placeholder="Paste your meeting notes here...&#10;&#10;Example:&#10;- Discussed Q1 goals&#10;- Need to finalize budget by Friday&#10;- John will review the proposal&#10;- Schedule follow-up next week"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[400px] text-base resize-none"
                disabled={isProcessing || summary !== null}
              />
            </div>

            <div className="flex gap-2">
              {!summary ? (
                <Button
                  onClick={handleSummarize}
                  disabled={!notes.trim() || isProcessing}
                  className="flex-1"
                >
                  {isProcessing ? (
                    <>
                      <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Summarize Notes
                    </>
                  )}
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={handleReset} className="flex-1">
                    Start New
                  </Button>
                  <Button onClick={() => navigate('/dashboard')} className="flex-1">
                    Back to Dashboard
                  </Button>
                </>
              )}
            </div>
          </motion.div>

          {/* Summary Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {isProcessing ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="inline-block mb-4"
                >
                  <Sparkles className="h-12 w-12 text-indigo-600" />
                </motion.div>
                <p className="text-muted-foreground">
                  Analyzing your notes and extracting action items...
                </p>
              </div>
            ) : summary ? (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                    <h2 className="text-xl font-semibold">Summary</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {summary.summary}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h2 className="text-xl font-semibold">Action Items</h2>
                  </div>
                  <ul className="space-y-3">
                    {summary.actionItems.map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100"
                      >
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </>
            ) : (
              <div className="glass-card rounded-2xl p-12 text-center">
                <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                <p className="text-muted-foreground">
                  Your summarized notes and action items will appear here
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
