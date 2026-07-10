import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

export function NotebookCover({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      key="closed"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full h-full flex flex-col relative p-8 md:p-12 bg-dew-drop"
    >
      <div className="absolute left-0 top-0 bottom-0 w-8 border-r-2 border-charcoal/10 bg-charcoal/5" />
      
      <div className="flex-1 flex flex-col justify-center items-center ml-4 relative">
        <h1 className="text-center font-gelica text-[48px] md:text-[64px] leading-[1.1] text-cocoa-ink lowercase">
          To April Acabo
        </h1>
        <div className="mt-6 font-hand text-3xl text-marker-orange rotate-[-5deg]">
          from -Clint
        </div>
      </div>

      {/* Name Label Sticker */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 rotate-[-5deg] bg-white border-[1.5px] border-charcoal rounded-lg p-3 md:p-4 shadow-subtle w-40 md:w-48 z-20">
        <div className="flex border-b border-charcoal/20 pb-2 mb-2">
          <span className="font-geist text-xs md:text-sm text-charcoal/60 mr-2 mt-1">To:</span>
          <span className="font-hand text-base md:text-lg text-charcoal leading-none">April</span>
        </div>
        <div className="flex border-b border-charcoal/20 pb-2 mb-2">
          <span className="font-geist text-xs md:text-sm text-charcoal/60 mr-2 mt-1">From:</span>
          <span className="font-hand text-base md:text-lg text-charcoal leading-none">Clint</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-12 font-hand text-lg text-charcoal/50 rotate-[-2deg] flex items-center gap-2 hidden md:flex">
        <ChevronLeft size={16} className="rotate-180" />
        click a bookmark to open
      </div>
    </motion.div>
  );
}
