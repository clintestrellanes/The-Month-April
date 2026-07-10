import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { BOOKMARKS } from './data/bookmarks';
import { NotebookCover } from './components/NotebookCover';
import { NotebookOpen } from './components/NotebookOpen';
import { BookmarkTabs } from './components/BookmarkTabs';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState(BOOKMARKS[0].id);

  return (
    <div className="min-h-[100dvh] bg-cream-paper flex items-center justify-center p-4 md:p-8 font-geist text-charcoal overflow-hidden relative">
      
      {/* Decorative Stickers on Background */}
      <div className="absolute top-12 left-12 md:left-24 rotate-[-12deg] text-sky-sticker z-0">
        <Sparkles size={48} strokeWidth={1.5} />
      </div>
      <div className="absolute bottom-24 right-12 md:right-24 rotate-[15deg] text-bubblegum-sticker hidden md:block z-0">
        <Sparkles size={64} strokeWidth={1.5} />
      </div>

      <div className="relative flex w-full justify-center z-10 h-[80vh] md:h-[650px] min-h-[500px]">
        {/* Notebook Main Container */}
        <motion.div
          layout
          className="relative z-10 flex h-full"
          animate={{
            width: isOpen ? '900px' : '450px',
          }}
          style={{
            maxWidth: 'calc(100vw - 48px)', // Reserve space for the tabs on mobile
          }}
          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
        >
          {/* Notebook Main Body */}
          <div className="relative z-10 border-2 border-charcoal rounded-xl shadow-lg flex overflow-hidden w-full h-full bg-dew-drop">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <NotebookCover key="closed" onOpen={() => setIsOpen(true)} />
              ) : (
                <NotebookOpen 
                  key="open" 
                  activePage={activePage} 
                  onClose={() => setIsOpen(false)} 
                  onChangePage={setActivePage}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Notebook Bookmarks / Tabs */}
          <BookmarkTabs 
            isOpen={isOpen} 
            activePage={activePage} 
            onSelect={(id) => {
              setActivePage(id);
              setIsOpen(true);
            }} 
          />
        </motion.div>
      </div>

      {/* Footer Brand Band */}
      <div className="fixed bottom-0 left-0 right-0 h-10 md:h-12 bg-marker-orange rounded-t-[40px] md:rounded-t-[56px] border-t-2 border-charcoal flex items-center justify-center z-50 transform translate-y-4 md:translate-y-6 hover:translate-y-0 transition-transform cursor-pointer">
        <span className="font-gelica text-base md:text-[20px] text-cream-paper lowercase">superrbook</span>
      </div>
    </div>
  );
}
