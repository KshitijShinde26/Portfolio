import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EasterEgg({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [history, setHistory] = useState<string[]>([
    '==================================================',
    '        KSHITIJ SHINDE - RECRUITER PORTAL v1.0.0   ',
    '==================================================',
    'Welcome, Recruiter! Type "help" to see all commands.',
    'System: Java 21, Spring Boot, Spring Security, MySQL connected.',
    ''
  ]);
  const [inputVal, setInputVal] = useState('');
  const [quizStep, setQuizStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let response: string[] = [];

    // If quiz is in progress
    if (quizStep > 0) {
      handleQuiz(trimmed);
      return;
    }

    if (trimmed === '') {
      setHistory((prev) => [...prev, '$']);
      return;
    }

    setHistory((prev) => [...prev, `$ ${cmdStr}`]);

    switch (trimmed) {
      case 'help':
        response = [
          'Available commands:',
          '  help      - Display this help manual',
          '  about     - Learn about Kshitij’s professional mission',
          '  skills    - View Java, Backend, and Database stack breakdown',
          '  hire      - Generate instant hiring contract parameters',
          '  quiz      - Start the "Recruiter Alignment Quiz" (Easter Egg)',
          '  matrix    - Load digital rain background sequence',
          '  clear     - Wipe out terminal logs',
          '  exit      - Return to standard UI'
        ];
        break;
      case 'about':
        response = [
          'Name: Kshitij Shinde',
          'Title: Java Backend Developer',
          'Education: 3rd Year Information Technology Engineering',
          'Vision: Building secure, high-performance backend systems with Java,',
          '        Spring Boot, Spring Security, Hibernate and MySQL.'
        ];
        break;
      case 'skills':
        response = [
          'Backend: Java, Spring Boot, Spring Security, JPA, Hibernate, Maven',
          'Frontend: React, JavaScript, HTML, CSS, Tailwind CSS',
          'Database: SQL, PostgreSQL, Hibernate',
          'Tools: Git, GitHub, Postman, Maven'
        ];
        break;
      case 'hire':
        response = [
          'Hiring Decision Matrix:',
          '---------------------------------------',
          '  [✓] Passion for Scalable Code: YES',
          '  [✓] Full Stack Competency: YES',
          '  [✓] Database & Security Optimization: YES',
          '  [✓] Ready for Internships/Roles: YES',
          '---------------------------------------',
          'Recommendation: Add Kshitij to the interview loop immediately.'
        ];
        break;
      case 'quiz':
        setQuizStep(1);
        response = [
          'Starting Recruiter Quiz...',
          'Question 1: Does your company build high-quality, impactful software?',
          'Type "yes" or "no" to answer.'
        ];
        break;
      case 'matrix':
        response = [
          '01001010 01000001 01010110 01000001 (J-A-V-A)',
          '01010011 01010000 01010010 01001001 01001110 01000111 (S-P-R-I-N-G)',
          'Wake up, recruiter...',
          'Follow the white rabbit...'
        ];
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      case 'exit':
        onClose();
        return;
      default:
        response = [`Command not found: "${trimmed}". Type "help" for a list of commands.`];
    }

    setHistory((prev) => [...prev, ...response, '']);
    setInputVal('');
  };

  const handleQuiz = (ans: string) => {
    setHistory((prev) => [...prev, `$ ${ans}`]);

    if (quizStep === 1) {
      if (ans.includes('yes') || ans.includes('y')) {
        setHistory((prev) => [
          ...prev,
          '✓ Match confirmed!',
          'Question 2: Are you looking for a proactive engineer who designs clean systems and writes documentation?',
          'Type "yes" or "no".'
        ]);
        setQuizStep(2);
      } else {
        setHistory((prev) => [
          ...prev,
          '❌ Quiz failed: Kshitij only works on teams that value impact and high quality.',
          'Resetting quiz...',
          ''
        ]);
        setQuizStep(0);
      }
    } else if (quizStep === 2) {
      if (ans.includes('yes') || ans.includes('y')) {
        setHistory((prev) => [
          ...prev,
          '✓ Perfect Match!',
          'Final Step: Contact Kshitij at kshitijshinde.contact@gmail.com and schedule a chat.',
          'Type "finish" to complete the sequence.'
        ]);
        setQuizStep(3);
      } else {
        setHistory((prev) => [
          ...prev,
          '❌ Quiz terminated: Kshitij seeks teams committed to building standard engineering systems.',
          'Resetting...',
          ''
        ]);
        setQuizStep(0);
      }
    } else if (quizStep === 3) {
      setHistory((prev) => [
        ...prev,
        'Congratulations! Quiz successfully completed. Secret unlocked: Recruiter Code 4026.',
        'Hiring Score: 10/10.',
        ''
      ]);
      setQuizStep(0);
    }
    setInputVal('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* CRT Terminal Screen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl bg-black border border-green-500/30 rounded-lg shadow-[0_0_30px_rgba(34,197,94,0.15)] overflow-hidden font-mono"
          >
            {/* Scanlines Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-terminal-scanlines z-10 opacity-[0.03]" />

            {/* Terminal Header */}
            <div className="bg-[#0c0c0c] border-b border-green-500/20 px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 inline-block animate-pulse" />
                <span className="text-[11px] text-green-500/80 uppercase tracking-widest font-bold">
                  Recruiter Console
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-[10px] text-green-500/60 hover:text-green-400 border border-green-500/30 px-2 py-0.5 rounded transition-all hover:bg-green-500/10"
              >
                [EXIT]
              </button>
            </div>

            {/* Logs Area */}
            <div
              ref={containerRef}
              onClick={() => inputRef.current?.focus()}
              className="h-[350px] overflow-y-auto p-4 text-xs md:text-sm text-green-500 space-y-1.5 scrollbar-thin select-text"
            >
              {history.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                  {line}
                </div>
              ))}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-green-400 font-bold select-none">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="bg-transparent text-green-300 outline-none flex-1 border-none font-mono"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>

          <style dangerouslySetInnerHTML={{ __html: `
            .bg-terminal-scanlines {
              background: linear-gradient(
                rgba(18, 16, 16, 0) 50%, 
                rgba(0, 0, 0, 0.25) 50%
              ), linear-gradient(
                90deg, 
                rgba(255, 0, 0, 0.06), 
                rgba(0, 255, 0, 0.02), 
                rgba(0, 0, 255, 0.06)
              );
              background-size: 100% 3px, 3px 100%;
            }
          `}} />
        </div>
      )}
    </AnimatePresence>
  );
}
