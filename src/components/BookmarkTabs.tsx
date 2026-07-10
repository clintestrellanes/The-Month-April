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
    <div className="absolute left-[calc(100%-2px)] top-8 md:top-16 flex flex-col justify-start gap-2 md:gap-3 z-0 pointer-events-auto">
      {BOOKMARKS.map((page) => (
        <button
          key={page.id}
          onClick={() => onSelect(page.id)}
          className={`group flex items-center justify-start w-8 h-16 md:w-16 md:h-28 border-2 border-l-0 border-charcoal rounded-r-2xl shadow-subtle transition-all duration-300 hover:translate-x-1 ${
            isOpen && activePage === page.id ? 'translate-x-1 md:translate-x-2 z-10' : 'z-0 hover:w-10 md:hover:w-20'
          }`}
          style={{ backgroundColor: page.color }}
          aria-label={`Open ${page.label}`}
        >
          <div 
            className="ml-1 md:ml-4 text-charcoal font-gelica text-xs md:text-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block" 
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {page.label}
          </div>
        </button>
      ))}
    </div>
  );
}
