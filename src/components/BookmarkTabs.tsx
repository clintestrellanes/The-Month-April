import { BOOKMARKS } from '../data/bookmarks';

export function BookmarkTabs({ 
  isOpen, 
  activePage, 
  onSelect 
}: { 
  isOpen: boolean; 
  activePage: string; 
  onSelect: (id: string) => void;
}) {
  return (
    <div className="absolute left-[calc(100%-2px)] top-6 md:top-16 flex flex-col justify-start gap-1.5 md:gap-3 z-0 pointer-events-auto" style={{ paddingRight: '0px', marginRight: '0px' }}>
      {BOOKMARKS.map((page) => (
        <button
          key={page.id}
          onClick={() => onSelect(page.id)}
          className={`group relative flex items-center justify-start w-16 h-16 md:w-40 md:h-35 transition-all duration-300 overflow-hidden ${
            isOpen && activePage === page.id 
              ? 'translate-x-2 md:translate-x-3 z-10' 
              : 'z-0 -translate-x-8 md:-translate-x-24 hover:translate-x-1 md:hover:translate-x-2'
          }`}
          style={{ backgroundColor: page.image ? 'transparent' : page.color }}
          aria-label={`Open ${page.label}`}
        >
          {page.image && (
            <img 
              src={page.image} 
              alt={page.label} 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
            />
          )}
          {/* <div 
            className="relative z-10 ml-1 md:ml-4 text-charcoal font-gelica text-xs md:text-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block bg-cream-paper/70 px-1 py-2 rounded" 
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {page.label}
          </div> */}
        </button>
      ))}
    </div>
  );
}