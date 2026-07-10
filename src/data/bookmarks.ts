export const BOOKMARKS = [
  { id: 'pain', label: "When you feel pain", color: 'var(--color-marker-orange)' },
  { id: 'miss', label: "when you miss someone", color: 'var(--color-sky-sticker)' },
  { id: 'tired', label: "when you're tired", color: 'var(--color-bubblegum-sticker)' },
  { id: 'confused', label: "if you're confused", color: 'var(--color-sprout-sticker)' },
  { id: 'worried', label: "if your worried", color: 'var(--color-burnt-sienna)' },
];

export const MESSAGES: Record<string, string[]> = {
  pain: [
    "It's okay to hurt sometimes. Let it out.",
    "This pain is temporary, but your strength is permanent.",
    "Take a deep breath. I'm here for you, always.",
    "You don't have to carry this alone.",
    "Tears are words the heart can't express.",
    "Healing takes time. Be gentle with yourself."
  ],
  miss: [
    "I miss you too. More than words can say.",
    "Look at the moon. We are under the same sky.",
    "Distance means so little when someone means so much.",
    "I'm just a text or call away.",
    "Thinking of you right now, and always.",
    "Every time I think of you, I smile."
  ],
  tired: [
    "Rest your eyes. You've worked hard today.",
    "It's okay to take a break and do absolutely nothing.",
    "Sleep well, tomorrow is a new beginning.",
    "You don't have to be productive all the time.",
    "Close your eyes. Let the world spin without you for a bit.",
    "Exhaustion is a sign that you gave it your all. Rest now."
  ],
  confused: [
    "Take it one step at a time. No need to rush.",
    "Trust your intuition. You know more than you think.",
    "It's okay not to have all the answers right now.",
    "Clarity will come when you give yourself some space.",
    "Just do the next right thing.",
    "Sometimes the best action is to pause and breathe."
  ],
  worried: [
    "Everything will be okay in the end.",
    "Worrying doesn't change tomorrow, it just ruins today.",
    "You are capable of handling whatever comes your way.",
    "Focus on what you can control. Let go of the rest.",
    "I believe in you. You've got this.",
    "Close your eyes and picture a calm sea. Let the worry drift away."
  ]
};
