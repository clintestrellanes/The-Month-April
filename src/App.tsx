import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { BOOKMARKS } from './data/bookmarks';
import { NotebookCover } from './components/NotebookCover';
import { NotebookOpen } from './components/NotebookOpen';
import { BookmarkTabs } from './components/BookmarkTabs';
import background from './assets/background.webp';
import flower1 from './assets/flower1.webp';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState(BOOKMARKS[0].id);
  const [isMuted, setIsMuted] = useState(false);
  const [showModal, setShowModal] = useState(true);

  return (
    <div
      className="min-h-[100dvh] flex items-center justify-center p-4 md:p-8 font-geist text-charcoal overflow-hidden relative bg-cover bg-center"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      {/* Noise texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.15] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Audio Control Anchor — Matches top-right structural styling rules */}
      {/*<button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-50 flex items-center justify-center p-2.5 border-[1.5px] border-charcoal rounded-[20px] bg-cream-paper/80 backdrop-blur-sm shadow-subtle hover:bg-white transition-colors text-charcoal"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>*/}

      <div className="relative flex w-full justify-center z-10 h-[65dvh] md:h-[520px] min-h-[350px] max-h-[550px]">
        {/* Notebook Main Container */}
        <motion.div
          layout
          className="relative z-10 flex h-full"
          animate={{
            width: isOpen ? '750px' : '320px',
          }}
          style={{
            maxWidth: 'calc(100vw - 80px)',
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

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm cursor-pointer p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
              className="flex flex-col items-center justify-center max-w-sm w-full"
            >
              <motion.img
                src={flower1}
                alt="A flower for April"
                className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-2xl"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
              <motion.h2 
                className="mt-6 text-4xl md:text-5xl font-gelica text-cream-paper tracking-wider text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
              >
                a flower for april
              </motion.h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}