import { Mood, Priority } from '@/store/useVibeStore';

interface ParsedTask {
  title: string;
  dueDate?: string;
  mood: Mood;
  priority: Priority;
}

const moodKeywords = {
  stressed: ['stressed', 'anxious', 'worried', 'nervous', 'overwhelmed', 'ugh', 'help', 'panic'],
  tired: ['tired', 'exhausted', 'sleepy', 'dead', 'drained', 'worn out', 'beat'],
  motivated: ['excited', 'ready', 'pumped', 'motivated', 'let\'s go', 'fire', 'hyped'],
};

const priorityKeywords = {
  high: ['urgent', 'asap', 'important', 'critical', 'must', 'need to'],
  low: ['maybe', 'eventually', 'sometime', 'when I can'],
};

export function detectMood(text: string): Mood {
  const lowerText = text.toLowerCase();
  
  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return mood as Mood;
    }
  }
  
  // Default to motivated if no mood detected
  return 'motivated';
}

export function analyzeInput(input: string): ParsedTask {
  const lowerInput = input.toLowerCase();
  
  // Detect mood
  const mood = detectMood(input);
  
  // Detect priority
  let priority: Priority = 'medium';
  for (const [priorityLevel, keywords] of Object.entries(priorityKeywords)) {
    if (keywords.some(keyword => lowerInput.includes(keyword))) {
      priority = priorityLevel as Priority;
      break;
    }
  }
  
  // Detect due date
  let dueDate: string | undefined;
  const today = new Date();
  
  if (lowerInput.includes('today')) {
    dueDate = today.toISOString().split('T')[0];
  } else if (lowerInput.includes('tomorrow')) {
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    dueDate = tomorrow.toISOString().split('T')[0];
  } else if (lowerInput.includes('friday')) {
    const friday = new Date(today);
    const daysUntilFriday = (5 - today.getDay() + 7) % 7;
    friday.setDate(today.getDate() + daysUntilFriday);
    dueDate = friday.toISOString().split('T')[0];
  } else if (lowerInput.includes('monday')) {
    const monday = new Date(today);
    const daysUntilMonday = (1 - today.getDay() + 7) % 7;
    monday.setDate(today.getDate() + daysUntilMonday);
    dueDate = monday.toISOString().split('T')[0];
  } else if (lowerInput.includes('next week')) {
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    dueDate = nextWeek.toISOString().split('T')[0];
  }
  
  // Extract title (remove mood/time indicators)
  let title = input
    .replace(/ugh|dead|tired|stressed|anxious|excited|ready/gi, '')
    .replace(/by (today|tomorrow|friday|monday|next week)/gi, '')
    .replace(/^(i|need to|gotta|have to|must)\s+/gi, '')
    .trim();
  
  // Capitalize first letter
  title = title.charAt(0).toUpperCase() + title.slice(1);
  
  return {
    title: title || 'New task',
    dueDate,
    mood,
    priority,
  };
}

export function getMoodMessage(mood: Mood, hasActiveTasks: boolean): string {
  const messages = {
    stressed: [
      "Let's take a deep breath. Small steps! 🌊",
      "You've got this. One task at a time. 💙",
      "Feeling overwhelmed? Let's break it down together.",
      "Take it easy. Progress over perfection. ✨",
    ],
    motivated: [
      "You're on fire today! 🔥",
      "Look at you go! Keep that momentum! 🚀",
      "Absolutely crushing it! 💪",
      "That's the spirit! You're unstoppable! ⚡",
    ],
    tired: [
      "You're doing great. Rest if you need to. 🌙",
      "Low energy? That's okay. Self-care counts too. 💜",
      "Take your time. Every small step matters. 🌸",
      "Be gentle with yourself today. You're enough. 🫂",
    ],
  };
  
  if (!hasActiveTasks) {
    return mood === 'motivated' 
      ? "Ready to tackle the day? Let's add some tasks! 🎯"
      : "All caught up! How are you feeling today? 💭";
  }
  
  const moodMessages = messages[mood];
  return moodMessages[Math.floor(Math.random() * moodMessages.length)];
}

export function summarizeMeetingNotes(notes: string): { summary: string; actionItems: string[] } {
  // Simulate AI processing
  const lines = notes.split('\n').filter(line => line.trim());
  
  // Generate a simple summary
  const summary = `Meeting covered ${lines.length} main discussion points. Key topics included project updates, team coordination, and next steps.`;
  
  // Extract potential action items (lines with "need", "should", "must", etc.)
  const actionKeywords = ['need', 'should', 'must', 'will', 'todo', 'action'];
  const actionItems = lines
    .filter(line => 
      actionKeywords.some(keyword => line.toLowerCase().includes(keyword))
    )
    .slice(0, 5)
    .map(line => line.trim());
  
  // If no action items found, create generic ones
  if (actionItems.length === 0) {
    return {
      summary,
      actionItems: [
        'Follow up on discussed topics',
        'Review meeting notes with team',
        'Schedule next meeting',
      ],
    };
  }
  
  return { summary, actionItems };
}
