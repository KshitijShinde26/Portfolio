import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, X, MessageCircle, Sparkles, Search } from 'lucide-react';

interface ChatMessage {
  sender: 'ai' | 'user';
  text: string;
}

interface SuggestionPrompt {
  question: string;
  answer: string;
  category: string;
  icon: string;
}

// 38 high-quality prompts and answers classified by categories
const promptsData: SuggestionPrompt[] = [
  // 📌 About Me
  {
    category: 'About Me',
    question: 'Tell me about Kshitij.',
    answer: 'Kshitij Shinde is an IT engineering student specializing in Java backend development and AI integration. He is passionate about building production-grade software.',
    icon: '👤'
  },
  {
    category: 'About Me',
    question: 'Who are you?',
    answer: 'I am a Full Stack Java Developer and a third-year IT engineering student. I build robust backends with Spring Boot and modern frontends with React.',
    icon: '💡'
  },
  {
    category: 'About Me',
    question: 'What are your career goals?',
    answer: 'My goal is to work as an AI-native Full Stack Java Developer, focusing on high-throughput backend services, security integrations, and deploying AI models into business workflows.',
    icon: '🎯'
  },
  {
    category: 'About Me',
    question: 'What makes you different from other developers?',
    answer: 'I don’t just write code. I care about database indexing, security filters, concurrent request handling, API flows, and user experience, resulting in well-designed systems.',
    icon: '✨'
  },
  {
    category: 'About Me',
    question: 'Why did you choose Java?',
    answer: 'Java offers exceptional reliability, strong typing, concurrent threads, and is the industry standard for enterprise architectures. I love its strictness and runtime optimization.',
    icon: '☕'
  },
  
  // 💻 Technical Skills
  {
    category: 'Skills',
    question: 'What is your tech stack?',
    answer: 'My core stack includes Java, Spring Boot, Spring Security (JWT), Hibernate, PostgreSQL, SQL, JavaScript, React, Tailwind CSS, and Git/Maven.',
    icon: '⚙️'
  },
  {
    category: 'Skills',
    question: 'Explain your backend expertise.',
    answer: 'I specialize in building secure, RESTful backend services using Spring Boot. I have experience with JPA mappings, transaction management, and custom filter validation.',
    icon: '🖥️'
  },
  {
    category: 'Skills',
    question: 'What Spring Boot features have you used?',
    answer: 'I work with Spring MVC, Spring Security (stateless JWT authentication), Spring Data JPA, Spring AI (LLM chat orchestration), and WebSockets.',
    icon: '🍃'
  },
  {
    category: 'Skills',
    question: 'Tell me about your React experience.',
    answer: 'I build responsive, modern React frontends using TypeScript, Tailwind CSS, and state managers. I focus on custom hooks, clean folder structures, and high performance.',
    icon: '⚛️'
  },
  {
    category: 'Skills',
    question: 'What databases have you worked with?',
    answer: 'I primarily use PostgreSQL and relational databases. I write optimized SQL queries, manage database schema migrations, and work with Hibernate\'s entity mappings.',
    icon: '🗄️'
  },
  {
    category: 'Skills',
    question: 'How do you build secure APIs?',
    answer: 'I enforce role-based access control, stateless security filters using JWT tokens, input validation, CORS configuration, and security headers using Spring Security.',
    icon: '🔒'
  },

  // 🚀 Projects
  {
    category: 'Projects',
    question: 'Tell me about your Surplus Food Marketplace.',
    answer: 'It is a real-time marketplace and donation mapping engine connecting food businesses (donors) with shelters (claimers) to minimize food waste.',
    icon: '🍕'
  },
  {
    category: 'Projects',
    question: 'Show your flagship project.',
    answer: 'My flagship project is the Real-Time Surplus Food Marketplace. It showcases my full stack skills (Spring Boot, Postgres, WebSockets, React) and Spring AI integrations.',
    icon: '🏆'
  },
  {
    category: 'Projects',
    question: 'Explain your project architecture.',
    answer: 'It uses a React client, a Spring Boot gateway and resource server, PostgreSQL for database storage, WebSockets for notification broadcasting, and Spring AI for processing descriptions.',
    icon: '🏗️'
  },
  {
    category: 'Projects',
    question: 'Which project was the most challenging?',
    answer: 'The Surplus Food Marketplace. Resolving real-time concurrency conflicts when multiple shelters attempt to claim the same food listing required database locks and robust transaction logic.',
    icon: '🔥'
  },
  {
    category: 'Projects',
    question: 'What AI features did you implement?',
    answer: 'Using Spring AI, I implemented automated food shelf-life classification from listing details, semantic search for local food items, and matching recommendations.',
    icon: '🧠'
  },
  {
    category: 'Projects',
    question: 'What problems does your project solve?',
    answer: 'It solves the operational gap between food donors and shelters. It replaces manual coordination with automated real-time matching and route indicators.',
    icon: '✅'
  },

  // 🤖 AI
  {
    category: 'AI',
    question: 'How do you use AI in your projects?',
    answer: 'I use Spring AI to integrate Large Language Models (LLMs) into my Java backend code, performing structured data extraction, classification, and vector indexing.',
    icon: '🤖'
  },
  {
    category: 'AI',
    question: 'What is Spring AI?',
    answer: 'Spring AI is an official Spring framework project that provides a standardized interface for interacting with various AI models, vector stores, and prompt templates.',
    icon: '🌱'
  },
  {
    category: 'AI',
    question: 'What LLMs have you worked with?',
    answer: 'I have integrated OpenAI (GPT-4), Anthropic (Claude), and Ollama (for local model deployments) inside Spring Boot apps.',
    icon: '💬'
  },
  {
    category: 'AI',
    question: 'What AI skills are you currently learning?',
    answer: 'I am exploring Retrieval-Augmented Generation (RAG) frameworks, embedding models, Vector Stores (like pgvector), and multi-agent system designs.',
    icon: '📖'
  },
  {
    category: 'AI',
    question: 'How would you build an AI agent?',
    answer: 'An AI agent requires: a base LLM, a system prompt defining goals, database vector memory, tools (APIs it can call), and a feedback control loop.',
    icon: '🧩'
  },

  // 📚 Learning
  {
    category: 'Learning',
    question: 'What are you learning now?',
    answer: 'Currently learning Spring Cloud for microservices distribution, Docker containers, and optimizing database indices for large relational datasets.',
    icon: '⚡'
  },
  {
    category: 'Learning',
    question: 'Which certifications have you completed?',
    answer: 'I have verified certifications in Java Platform, Spring Framework Masterclass, Spring Security implementations, and HackerRank Developer badges.',
    icon: '📜'
  },
  {
    category: 'Learning',
    question: 'What courses are you currently taking?',
    answer: 'I am taking advanced courses on system design, database internals, and integrating custom vector databases in Spring applications.',
    icon: '🎓'
  },
  {
    category: 'Learning',
    question: 'What technologies are next on your roadmap?',
    answer: 'My roadmap includes Docker/Kubernetes container orchestration, AWS cloud deployments, and advanced RAG prompt optimizations.',
    icon: '🗺️'
  },

  // 🏆 Achievements
  {
    category: 'Stats',
    question: 'Show your coding achievements.',
    answer: 'I have solved 380+ coding problems on platforms like LeetCode and CodeChef. I have a maximum LeetCode contest rating of 1620.',
    icon: '🎖️'
  },
  {
    category: 'Stats',
    question: 'Tell me about your LeetCode journey.',
    answer: 'I practice DSA daily. Solving problems taught me how to think about runtime complexity (Big O), cache lookups, and heap/stack memory operations.',
    icon: '💻'
  },
  {
    category: 'Stats',
    question: 'What is your CodeChef rating?',
    answer: 'I hold a 1540 (3-Star) rating on CodeChef, achieved through participation in competitive programming contests.',
    icon: '⭐'
  },
  {
    category: 'Stats',
    question: 'What are you most proud of?',
    answer: 'I am most proud of transitioning from simple scripts to designing secure, responsive, full stack products like my Surplus Food platform.',
    icon: '💖'
  },

  // 💼 Career
  {
    category: 'Career',
    question: 'Why should we hire you?',
    answer: 'I have solid foundational skills in Java, databases, and React. More importantly, I have a product-driven mindset: I write documentation, test edge cases, and think about performance.',
    icon: '🤝'
  },
  {
    category: 'Career',
    question: 'What internship are you looking for?',
    answer: 'I am looking for a Backend Engineer or Full Stack Developer internship where I can contribute to Spring Boot services and collaborate with senior engineers.',
    icon: '💼'
  },
  {
    category: 'Career',
    question: 'What type of company do you want to work for?',
    answer: 'I want to work at companies that build high-quality software, value clean architectures, and encourage learning and innovation.',
    icon: '🏢'
  },
  {
    category: 'Career',
    question: 'What value can you bring to a team?',
    answer: 'I bring fresh, AI-native development perspectives, rigorous testing habits, clean code principles, and an eagerness to pick up new tools and systems.',
    icon: '➕'
  },

  // 📞 Contact
  {
    category: 'Contact',
    question: 'How can I contact you?',
    answer: 'You can email me at kshitijshinde.contact@gmail.com, find me on LinkedIn, or review my code repositories on GitHub.',
    icon: '📧'
  },
  {
    category: 'Contact',
    question: 'Show your resume.',
    answer: 'Click the \'Download Resume\' button in the contact section or the navbar, or click the download CTA in this chat to fetch my resume.pdf.',
    icon: '📁'
  },
  {
    category: 'Contact',
    question: 'Open LinkedIn.',
    answer: 'You can connect with me on LinkedIn at linkedin.com/in/kshitij to discuss open roles or networking.',
    icon: '🌐'
  },
  {
    category: 'Contact',
    question: 'Show GitHub.',
    answer: 'Review my open source projects and code samples on GitHub at github.com/KshitijShinde26.',
    icon: '🐙'
  }
];

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: 'Hello! I am Kshitij’s AI Assistant. Select a preset question below or type your own query!' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  // Suggestion parameters
  const [randomPills, setRandomPills] = useState<SuggestionPrompt[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  // Shuffle and set random suggestions on mount
  useEffect(() => {
    const shuffleSuggestions = () => {
      const shuffled = [...promptsData].sort(() => 0.5 - Math.random());
      setRandomPills(shuffled.slice(0, 3));
    };
    shuffleSuggestions();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getResponse = (input: string): string => {
    const cleanInput = input.toLowerCase().trim();
    
    // 1. Direct match check
    const match = promptsData.find(p => p.question.toLowerCase() === cleanInput);
    if (match) return match.answer;
    
    // 2. Substring matching check
    const partialMatch = promptsData.find(
      p => cleanInput.includes(p.question.toLowerCase()) || p.question.toLowerCase().includes(cleanInput)
    );
    if (partialMatch) return partialMatch.answer;
    
    // 3. Fallbacks for basic terms
    if (cleanInput.includes('java')) {
      return 'Kshitij has advanced skills in Java 21, object-oriented design, multithreading, and RESTful web service optimization.';
    }
    if (cleanInput.includes('spring')) {
      return 'He works with Spring Boot, Spring Security (stateless JWT), Spring Data JPA, and Spring AI integrations.';
    }
    if (cleanInput.includes('react')) {
      return 'He builds responsive clients using React, TypeScript, and modern styling libraries like Tailwind CSS.';
    }
    if (cleanInput.includes('resume') || cleanInput.includes('cv')) {
      return 'You can download Kshitij’s resume.pdf directly from the portfolio navbar or contact sections.';
    }
    if (cleanInput.includes('project')) {
      return 'His flagship project is the Real-Time Surplus Food Marketplace, featuring Spring Boot and Spring AI matching engines.';
    }
    
    return `I'm Kshitij’s AI Assistant. I can answer queries about Kshitij’s Java skills, Spring Boot development, or his flagship projects. Try selecting one of the suggested prompts!`;
  };

  const handleSendMessage = (textToSend: string) => {
    const cleanText = textToSend.trim();
    if (!cleanText) return;

    // Append user message
    setMessages((prev) => [...prev, { sender: 'user', text: cleanText }]);
    setInputValue('');
    setIsTyping(true);

    const answer = getResponse(cleanText);

    // Simulate streaming latency
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: 'ai', text: answer }]);
    }, 1200);
  };

  const handleChipClick = (question: string) => {
    setIsDrawerOpen(false);
    handleSendMessage(question);
  };

  const categories = ['All', 'About Me', 'Skills', 'Projects', 'AI', 'Learning', 'Stats', 'Career', 'Contact'];

  // Filtering suggested prompts
  const filteredPrompts = promptsData.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      
      {/* Floating Trigger Badge */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all cursor-pointer relative group"
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-6 transition-transform" />
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center border border-white/20">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </div>
            <div className="absolute inset-0 rounded-full bg-blue-500/10 animate-ping -z-10" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Box Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-[325px] sm:w-[385px] h-[500px] glass-panel border border-white/10 shadow-2xl flex flex-col overflow-hidden text-left relative"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-blue-600/15 via-purple-600/10 to-transparent border-b border-white/5 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-white">AI Portfolio Assistant</h3>
                  <span className="text-[9px] text-green-400 font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
                    Online
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsDrawerOpen(false);
                }}
                className="text-gray-500 hover:text-gray-300 p-1 hover:bg-white/5 rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin bg-black/10"
            >
              {messages.map((msg, idx) => {
                const isAi = msg.sender === 'ai';
                return (
                  <div key={idx} className={`flex gap-2.5 max-w-[85%] ${isAi ? '' : 'ml-auto flex-row-reverse'}`}>
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center border shrink-0 ${
                      isAi ? 'bg-blue-500/10 border-blue-500/15 text-blue-400' : 'bg-purple-500/10 border-purple-500/15 text-purple-400'
                    }`}>
                      {isAi ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                      isAi ? 'bg-white/3 border border-white/5 text-gray-200' : 'bg-purple-500/10 border border-purple-500/20 text-purple-200'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Typing bubble */}
              {isTyping && (
                <div className="flex gap-2.5 max-w-[80%]">
                  <div className="w-6 h-6 rounded-md bg-blue-500/10 border border-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-3 rounded-xl bg-white/3 border border-white/5 text-gray-400 text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestions & Input Bar */}
            <div className="border-t border-white/5 bg-black/20 p-3 space-y-3 z-10">
              
              {/* Quick Suggestion Pills */}
              {!isDrawerOpen && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-gray-500 uppercase font-mono font-semibold">
                    <span>Suggested Questions</span>
                    <button
                      onClick={() => setIsDrawerOpen(true)}
                      className="text-blue-400 hover:text-blue-300 font-bold transition-colors lowercase cursor-pointer"
                    >
                      Explore all 38 suggestions &gt;
                    </button>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {randomPills.map((pill) => (
                      <button
                        key={pill.question}
                        disabled={isTyping}
                        onClick={() => handleChipClick(pill.question)}
                        className="text-[11px] text-left px-3 py-1.5 rounded-lg bg-white/3 border border-white/5 hover:border-blue-500/25 hover:bg-blue-500/5 text-gray-300 hover:text-blue-400 transition-all font-medium truncate flex items-center gap-2 cursor-pointer"
                      >
                        <span className="shrink-0">{pill.icon}</span>
                        <span className="truncate">{pill.question}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Text Input Row */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask Kshitij's AI anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage(inputValue);
                  }}
                  className="flex-1 bg-white/3 border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-200 outline-none focus:border-blue-500/50 transition-colors font-sans"
                />
                <button
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  className="w-8 h-8 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:text-gray-500 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Suggestions Overlay Drawer */}
            <AnimatePresence>
              {isDrawerOpen && (
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="absolute inset-0 bg-[#050816]/95 backdrop-blur-md flex flex-col z-20"
                >
                  {/* Drawer Header */}
                  <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between shrink-0">
                    <span className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                      Explore Suggested Prompts
                    </span>
                    <button
                      onClick={() => setIsDrawerOpen(false)}
                      className="text-gray-500 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Search and Categories bar */}
                  <div className="p-3 border-b border-white/5 space-y-3 shrink-0">
                    {/* Search Input */}
                    <div className="flex items-center gap-2 bg-white/3 border border-white/10 rounded-lg px-2.5 py-1.5">
                      <Search className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      <input
                        type="text"
                        placeholder="Search prompts by keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent border-none text-xs text-gray-200 outline-none w-full placeholder-gray-500 font-sans"
                      />
                      {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="text-gray-500 hover:text-white">
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* Scrolling Categories selector */}
                    <div className="flex overflow-x-auto gap-1.5 pb-1 scrollbar-none">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide shrink-0 transition-all cursor-pointer ${
                            selectedCategory === cat
                              ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400'
                              : 'bg-white/3 border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Prompts list grid */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
                    {filteredPrompts.length > 0 ? (
                      filteredPrompts.map((p) => (
                        <button
                          key={p.question}
                          onClick={() => handleChipClick(p.question)}
                          className="w-full text-left px-3 py-2.5 rounded-xl bg-white/3 border border-white/5 hover:border-blue-500/25 hover:bg-blue-500/5 text-gray-300 hover:text-blue-400 transition-all font-sans text-xs flex items-center gap-2.5 group cursor-pointer"
                        >
                          <span className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-sm group-hover:scale-110 transition-transform">
                            {p.icon}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                              {p.category}
                            </p>
                            <p className="font-medium text-gray-200 group-hover:text-blue-400 transition-colors truncate">
                              {p.question}
                            </p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="py-12 text-center text-xs text-gray-500">
                        No suggestions matching "{searchQuery}"
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
