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
      <div className="absolute left-0 top-10 bottom-0 w-8 border-r-2 border-charcoal/10 bg-charcoal/5" />
      
      {/* Added pb-16 md:pb-24 to push the centered content upwards */}
      <div className="flex-1 flex flex-col justify-center items-center ml-4 relative pb-16 md:pb-24">
        <h1 className="text-center font-gelica text-[48px] md:text-[50px] leading-[1.1] text-cocoa-ink lowercase">
          thought notebook
        </h1>
        <div className="mt-6 font-hand text-2xl text-marker-orange rotate-[-5deg]">
          to april acabo from clint
        </div>
      </div>

      {/* Name Label Sticker */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 lg:bottom-14 lg:right-14 rotate-[-5deg] bg-white border-[1.5px] border-charcoal rounded-lg p-2.5 md:p-3 lg:p-3.5 shadow-subtle w-32 md:w-36 lg:w-40 z-20">
        <div className="flex border-b border-charcoal/20 pb-1.5 mb-1.5">
          <span className="font-geist text-[10px] md:text-xs lg:text-sm text-charcoal/60 mr-1.5 mt-0.5">Date:</span>
          <span className="font-hand text-sm md:text-base lg:text-lg text-charcoal leading-none">07/10/26</span>
        </div>
        <div className="flex border-b border-charcoal/20 pb-1.5 mb-1.5">
          <span className="font-geist text-[10px] md:text-xs lg:text-sm text-charcoal/60 mr-1.5 mt-0.5">Owner:</span>
          <span className="font-hand text-sm md:text-base lg:text-lg text-charcoal leading-none">~</span>
        </div>
        <div className="flex border-b border-charcoal/20 pb-1.5 mb-1.5">
          <span className="font-geist text-[10px] md:text-xs lg:text-sm text-charcoal/60 mr-1.5 mt-0.5">Subject:</span>
          <span className="font-hand text-sm md:text-base lg:text-lg text-charcoal leading-none"></span>
        </div>
      </div>

      <div className="absolute bottom-8 left-12 font-hand text-lg text-charcoal/50 rotate-[-2deg] flex items-center gap-2 hidden md:flex">
        <ChevronLeft size={16} className="rotate-180" />
        click a bookmark to open
      </div>
    </motion.div>
  );
}