import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  cursorColor?: string;
  start?: boolean;
  isAlreadyRead?: boolean;
  onComplete?: () => void;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({ 
  text, 
  speed = 30, 
  className = '',
  cursorColor = 'bg-slate-400',
  start = false,
  isAlreadyRead = false,
  onComplete
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // If already read (scrolled past), show full text immediately
  useEffect(() => {
    if (isAlreadyRead) {
      setDisplayedText(text);
      setIsComplete(true);
    }
  }, [isAlreadyRead, text]);

  // Typing logic
  useEffect(() => {
    if (start && !isAlreadyRead && !isComplete) {
      const typeChar = () => {
        const currentIndex = indexRef.current;
        
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          indexRef.current++;
          
          // Slight randomness for human feel
          const randomVariance = Math.random() * 20 - 10;
          const currentSpeed = Math.max(10, speed + randomVariance);
          
          timeoutRef.current = setTimeout(typeChar, currentSpeed);
        } else {
          setIsComplete(true);
          if (onComplete) onComplete();
        }
      };

      typeChar();

      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }
  }, [start, isAlreadyRead, isComplete, text, speed, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {start && !isComplete && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className={`inline-block w-[2px] h-[1em] ml-1 align-middle ${cursorColor}`}
        />
      )}
    </span>
  );
};

export default TypewriterText;