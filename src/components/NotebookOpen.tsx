import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, PenLine } from 'lucide-react';
import { BOOKMARKS, MESSAGES } from '../data/bookmarks';
import { TypewriterText } from './TypewriterText';
import flowerImg from '../assets/Flower.webp';
import writingSoundFile from '../assets/sounds/writing_sound.mp3';

export function NotebookOpen({ 
  activePage, 
  onClose,
  onChangePage
}: { 
  activePage: string; 
  onClose: () => void;
  onChangePage: (id: string) => void;
}) {
  const [lines, setLines] = useState<{ id: string, text: string }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [shownIndices, setShownIndices] = useState<number[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeBookmark = BOOKMARKS.find(b => b.id === activePage) || BOOKMARKS[0];
  const messages = MESSAGES[activePage] || [];
  const hasMoreMessages = shownIndices.length < messages.length;
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(writingSoundFile);
    audioRef.current.loop = true;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isTyping) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    } else {
      audioRef.current.pause();
    }
  }, [isTyping]);

  // Clear lines and tracking history when switching pages
  useEffect(() => {
    setLines([]);
    setInputValue('');
    setIsTyping(false);
    setShownIndices([]);
  }, [activePage]);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, isTyping]);

  const handleReveal = (index?: number) => {
    if (isTyping) return;
    if (messages.length === 0) return;

    let chosenIndex = -1;

    if (index !== undefined) {
      // Manual input selection
      const safeIndex = (index - 1) % messages.length;
      chosenIndex = safeIndex >= 0 ? safeIndex : 0;
    } else {
      // Random selection logic
      const availableIndices = messages
        .map((_, i) => i)
        .filter(i => !shownIndices.includes(i));

      if (availableIndices.length === 0) return; // Fallback if no messages left

      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      chosenIndex = availableIndices[randomIndex];
    }

    // Add to tracking array if not already present
    setShownIndices(prev => 
      prev.includes(chosenIndex) ? prev : [...prev, chosenIndex]
    );

    setLines(prev => [...prev, { id: Math.random().toString(), text: messages[chosenIndex] }]);
    setIsTyping(true);
  };

  const handleNumberSubmit = () => {
    const num = parseInt(inputValue, 10);
    if (!isNaN(num) && num > 0) {
      handleReveal(num);
    }
    setInputValue('');
  };

  return (
    <motion.div
      key="open"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full h-full flex flex-col md:flex-row relative bg-cream-paper"
    >
      {/* LEFT PAGE - The Twist Notes */}
      <div className="w-full md:w-1/2 h-full flex flex-col p-6 md:p-8 lg:p-12 relative border-r-2 border-charcoal/20 z-10 overflow-hidden">
        {/* Book center binding gradient */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-charcoal/5 to-transparent pointer-events-none hidden md:block" />

        {/* Mobile close header */}
        <div className="md:hidden flex items-center justify-between mb-4 pb-4 border-b border-charcoal/10">
          <button
             onClick={onClose}
             className="flex items-center gap-1 px-3 py-1.5 border-[1.5px] border-charcoal rounded-[20px] shadow-subtle bg-dew-drop text-charcoal font-geist text-sm"
           >
             <ChevronLeft size={14} />
             Close
           </button>
           <div className="font-gelica text-lg text-cocoa-ink lowercase truncate ml-2">{activeBookmark.label}</div>
        </div>

        {/* Header & Controls */}
        <div className="mb-4 md:mb-6 z-20">
          <div className="flex items-center gap-3 hidden md:flex">
             <div 
               className="w-6 h-6 rounded-full border-[1.5px] border-charcoal flex items-center justify-center shadow-sm shrink-0"
               style={{ backgroundColor: activeBookmark.color }}
             >
               <PenLine size={12} className="text-charcoal" />
             </div>
             <h2 className="font-gelica text-[24px] lg:text-[32px] leading-[1.2] text-cocoa-ink lowercase">
               {activeBookmark.label}
             </h2>
          </div>
        </div>

        {/* Notes Area */}
        <div className="flex-1 relative mt-2 z-10 overflow-hidden flex flex-col">
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'linear-gradient(transparent 95%, var(--color-charcoal) 100%)',
              backgroundSize: '100% 32px',
            }}
          />
          <div 
            ref={scrollRef}
            className="relative z-10 p-1 flex-1 overflow-y-auto pb-8 scroll-smooth" 
            style={{ lineHeight: '32px' }}
          >
            {lines.map((line, idx) => (
              <div key={line.id} className="min-h-[32px] font-hand text-[20px] md:text-[24px] text-charcoal break-words flex gap-2">
                <span className="shrink-0 text-marker-orange mt-1.5 md:mt-1">-</span>
                <div className="flex-1">
                  <TypewriterText 
                    text={line.text} 
                    onComplete={() => {
                      if (idx === lines.length - 1) {
                        setIsTyping(false);
                        // Scroll to bottom again after typing finishes
                        if (scrollRef.current) {
                          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                        }
                      }
                    }} 
                  />
                </div>
              </div>
            ))}
            
            {/* Inline controls at the bottom - Only visible if typing is done and messages remain */}
            {!isTyping && hasMoreMessages && (
              <div className="min-h-[32px] font-hand text-[20px] md:text-[24px] flex items-center gap-2 mt-1">
                <span className="shrink-0 text-marker-orange">-</span>
                <button 
                  onClick={() => handleReveal()}
                  className="text-charcoal/60 hover:text-marker-orange transition-colors underline decoration-wavy decoration-charcoal/20 underline-offset-4"
                >
                  click me
                </button>
                <span className="text-charcoal/30 text-base italic ml-2">or enter #</span>
                <input 
                  type="number"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => { if(e.key === 'Enter') handleNumberSubmit() }}
                  className="w-10 bg-transparent border-b border-charcoal/30 outline-none text-center text-charcoal font-hand text-[20px] focus:border-marker-orange transition-colors"
                />
              </div>
            )}
          </div>
        </div>

        {/* Footer message (Mobile & Desktop) */}
        <div className="mt-4 font-geist text-xs text-charcoal/40 z-30">
          from clint's digital journal
        </div>

        {/* Flower Animation */}
        <motion.div
           className="absolute bottom-4 right-4 md:right-8 flex flex-col items-center z-20 pointer-events-none"
           initial={{ y: 150, opacity: 0, scale: 0.5, rotate: -15 }}
           animate={{ y: 0, opacity: 1, scale: 1, rotate: 5 }}
           transition={{ 
             delay: 0.6, 
             type: 'spring', 
             stiffness: 100, 
             damping: 12,
             mass: 1.2
           }}
        >
          <img src={flowerImg} alt="Decorative Flower" className="w-20 h-20 md:w-28 md:h-28 object-contain origin-bottom" />
          <div className="font-hand text-marker-orange text-sm md:text-base mt-1 -rotate-6 whitespace-nowrap">
            heres another flower, dont forget to smile
          </div>
        </motion.div>
      </div>

      {/* RIGHT PAGE - Index / Decor */}
      <div className="hidden md:flex w-1/2 h-full bg-dew-drop flex-col p-8 lg:p-12 relative overflow-hidden">
         {/* Book center binding gradient */}
         <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-charcoal/5 to-transparent pointer-events-none" />
         
         <button
           onClick={onClose}
           className="self-end flex items-center gap-2 px-6 py-2.5 border-[1.5px] border-charcoal rounded-[20px] shadow-subtle bg-cream-paper text-charcoal font-geist font-medium hover:bg-white transition-colors group z-20"
         >
           close notebook
           <ChevronLeft size={18} className="group-hover:translate-x-1 transition-transform rotate-180" />
         </button>

         <div className="mt-16 flex-1 z-10">
           <h2 className="font-gelica text-[46px] leading-[1.2] text-cocoa-ink lowercase mb-8">index</h2>
           <ul className="space-y-6">
             {BOOKMARKS.map((p) => (
               <li key={p.id} className="flex items-center gap-4">
                 <div 
                   className="w-4 h-4 rounded-full border-[1.5px] border-charcoal shadow-sm shrink-0"
                   style={{ backgroundColor: p.color }}
                 />
                 <button
                   onClick={() => onChangePage(p.id)}
                   className={`font-geist text-[20px] transition-colors text-left ${
                     activePage === p.id 
                      ? 'text-marker-orange font-medium' 
                      : 'text-charcoal hover:text-marker-orange'
                   }`}
                 >
                   {p.label}
                 </button>
               </li>
             ))}
           </ul>
         </div>
         
         <div className="absolute bottom-12 right-12 font-hand text-2xl text-marker-orange rotate-[5deg] z-10 text-right">
           read these<br/>whenever you need to.
         </div>
      </div>
      
    </motion.div>
  );
}