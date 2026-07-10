import { useState, useEffect, useRef } from 'react';
import { Pen } from 'lucide-react';

export function TypewriterText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setIsTyping(true);
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i > text.length) {
        clearInterval(interval);
        setIsTyping(false);
        onCompleteRef.current?.();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="relative inline-block w-full">
      {displayedText}
      {isTyping && (
        <span className="inline-flex items-center ml-1 animate-pulse text-marker-orange align-middle">
          <Pen size={18} />
        </span>
      )}
    </span>
  );
}
