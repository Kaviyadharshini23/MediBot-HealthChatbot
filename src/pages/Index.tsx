import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ChatMessage, type Message } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { HealthSidebar } from "@/components/HealthSidebar";
import { analyzeSymptoms, getGreeting } from "@/lib/symptomAnalyzer";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: `${getGreeting()}! 👋 I'm **MediBot**, your AI health assistant.\n\nI can help you understand your symptoms and provide preliminary health guidance. Simply describe what you're feeling, and I'll analyze your symptoms to suggest possible conditions, precautions, and remedies.\n\n⚠️ **Disclaimer:** I'm not a substitute for professional medical advice. Always consult a doctor for proper diagnosis.\n\nHow can I help you today?`,
  timestamp: new Date(),
};

export default function Index() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, 100);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(
    (text: string) => {
      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        content: text,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      // Simulate AI processing delay
      setTimeout(() => {
        const analysis = analyzeSymptoms(text);

        let responseContent: string;
        if (analysis) {
          const hasEmergency = analysis.conditions.some((c) => c.emergency);
          if (hasEmergency) {
            responseContent =
              "🚨 **Critical Alert!** Based on your symptoms, this could be a serious condition that requires immediate medical attention. Please call emergency services or visit the nearest hospital right away.\n\nHere's my preliminary analysis:";
          } else {
            responseContent =
              "Based on your symptoms, here's my analysis. Please review the possible conditions below:";
          }
        } else {
          responseContent =
            "I couldn't identify specific symptoms from your message. Could you please describe your symptoms more clearly? For example:\n\n• What are you feeling? (pain, discomfort, etc.)\n• Where is it located?\n• How long have you had these symptoms?\n\nYou can also try the quick symptom buttons below.";
        }

        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: responseContent,
          timestamp: new Date(),
          analysis: analysis || undefined,
        };

        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 1200 + Math.random() * 800);
    },
    []
  );

  const showQuickSymptoms = messages.length <= 2;

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-card border-r border-border transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="lg:hidden absolute top-3 right-3">
          <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-muted">
            <X className="w-5 h-5" />
          </button>
        </div>
        <HealthSidebar />
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 flex items-center justify-between px-4 border-b border-border bg-card/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-medical-green animate-pulse" />
              <span className="text-sm font-medium">MediBot is online</span>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-teal-gradient flex items-center justify-center">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-primary-foreground"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">MediBot is analyzing...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
          <ChatInput onSend={handleSend} disabled={isTyping} showQuickSymptoms={showQuickSymptoms} />
        </div>
      </main>
    </div>
  );
}
