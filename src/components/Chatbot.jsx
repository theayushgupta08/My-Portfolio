import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, ChevronDown, Bot } from "lucide-react";
import ChatForm from "./componentsChatbot/ChatForm";
import ChatMessage from "./componentsChatbot/ChatMessage";
import { mydata } from "./componentsChatbot/mydata";
import { generateAIResponse } from "./componentsChatbot/chatbotLogic";
import { AnimatePresence, motion } from "framer-motion";

const Chatbot = () => {
  const [chatHistory, setChatHistory] = useState([{ hideInChat: true, role: "model", text: mydata }]);
  const [showChatbot, setShowChatbot] = useState(false);
  const chatBodyRef = useRef();

  const generateBotResponse = async (history) => {
    const updateHistory = (text, isError = false) => {
      setChatHistory(prev => [...prev.filter(msg => msg.text !== "Typing..."), { role: "model", text, isError }]);
    }

    try {
      const lastUserMessage = history
        .filter(msg => !msg.hideInChat && msg.role === "user")
        .pop();
      
      if (!lastUserMessage) {
        updateHistory("I'm here to help! Please ask me a question.", false);
        return;
      }

      const botResponse = await generateAIResponse(history);
      updateHistory(botResponse, false);

    } catch (error) {
      updateHistory(error.message || "I encountered an error connecting to the AI. Please try again or contact Ayush directly.", true);
    }
  };

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [chatHistory]);

  return (
    <>
      <button 
        onClick={() => setShowChatbot((prev) => !prev)} 
        id="chatbot-toggler"
        className={`fixed bottom-8 right-8 w-[60px] h-[60px] rounded-full flex items-center justify-center transition-all duration-300 z-[1000] shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:scale-110 ${showChatbot ? 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' : 'bg-gradient-to-r from-accent-purple to-accent-cyan'}`}
      >
        <MessageSquare className={`text-white w-6 h-6 absolute transition-all duration-300 ${showChatbot ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`} />
        <X className={`text-white w-7 h-7 absolute transition-all duration-300 ${showChatbot ? 'opacity-100 scale-100 rotate-90' : 'opacity-0 scale-0'}`} />
      </button>

      <AnimatePresence>
        {showChatbot && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="chatbot-popup fixed bottom-[110px] right-8 w-[350px] sm:w-[380px] min-w-[320px] max-w-[80vw] sm:max-w-[600px] h-[500px] z-[1000] flex flex-col bg-elevated/95 backdrop-blur-xl border border-glass-border shadow-2xl rounded-2xl overflow-hidden origin-bottom-right resize-x"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-accent-purple/20 to-transparent border-b border-glass-border px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center border border-accent-purple/30">
                  <Bot className="w-6 h-6 text-accent-purple" />
                </div>
                <div>
                  <h3 className="text-white-100 font-sora font-bold text-lg">GuptaGPT</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-secondary text-xs font-inter">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowChatbot(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-glass-hover text-secondary hover:text-white transition-colors"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div ref={chatBodyRef} className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 scrollbar-hide">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center border border-accent-purple/30 flex-shrink-0">
                  <Bot className="w-5 h-5 text-accent-purple" />
                </div>
                <div className="bg-glass-surface border border-glass-border px-4 py-3 rounded-2xl rounded-tl-sm text-secondary text-sm font-inter leading-relaxed">
                  👋 Hi there! I'm <strong>GuptaGPT</strong>, your AI assistant. <br />
                  I'm here to help answer questions about Ayush Gupta's portfolio, skills, projects, and experience. 
                  Feel free to ask me anything! 😊
                </div>
              </div>

              {chatHistory.map((chat, index) => (
                <ChatMessage key={index} chat={chat} />
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 bg-elevated border-t border-glass-border">
              <ChatForm chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotResponse={generateBotResponse} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Chatbot;
