import sadImg from '../assets/sad.webp';
import painImg from '../assets/pain.webp';
import loveImg from '../assets/love.webp';
import worriedImg from '../assets/worried.webp';

export const BOOKMARKS = [
  { id: 'sad', label: "if your sad", color: 'var(--color-marker-orange)', image: sadImg },
  { id: 'pain', label: "if your in pain", color: 'var(--color-sky-sticker)', image: painImg },
  { id: 'love', label: "confused about love", color: 'var(--color-bubblegum-sticker)', image: loveImg },
  { id: 'worried', label: "worried", color: 'var(--color-sprout-sticker)', image: worriedImg },
];

export const MESSAGES: Record<string, string[]> = {
  sad: [
    "take a long bath",
    "listen to music",
    "eat ice cream",
    "wear favourite clothes",
    "It is what it is_____",
    "Failure is mandatory",
    "Refuse to believe negative thoughts in my head",
    "Emotions will pass by",
  ],
  pain: [
    "not every feeling has meaning",
    "Self love>",
  ],
  love: [
    "there will be no true meaning of love",
    "your destiny is not meant to leave u",
    "Don't think of what a relationship can do to you, instead what you can do to it",
    "if you're sad about something find the right article or book to give you advice and videos you can relate",
    "if a person wants you, it won't put you in a position where you will be hurt",
    "People lose interest and that's a fact",
    "Don't be obsessed, people don't like that. In order to not be obsessed, learn to live and enjoy by urself",
  ],
  
  worried: [
    "Worrying is not gonna help",
    "What comes, comes it will pass by",
    "You can make mistakes, you're not perfect after all",
    "You're not perfect",
    "Best to accept everything than to regret something, just don't live to the expectations of others, it's your life after all",
    "You must live like you're new to earth, you don't have to know everything",
    "You're okay blud",
    "Just focus on things you can control, and if it's many, don't pressure yourself, take a rest, even machines need to rest",
    "You did well, with your knowledge you would've done the same",
  ]
};
