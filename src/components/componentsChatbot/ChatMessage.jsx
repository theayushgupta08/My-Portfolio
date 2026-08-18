import { Bot, User } from "lucide-react";
import TypingIndicator from "./TypingIndicator";

const ChatMessage = ({ chat }) => {
    if (chat.hideInChat) return null;

    const isBot = chat.role === "model";
    const isTyping = chat.text === "Typing...";

    return (
        <div className={`flex gap-3 ${isBot ? "" : "flex-row-reverse"}`}>
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                isBot 
                  ? "bg-accent-purple/20 border-accent-purple/30 text-accent-purple" 
                  : "bg-accent-cyan/20 border-accent-cyan/30 text-accent-cyan"
            }`}>
                {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
            </div>

            {/* Message Bubble */}
            <div className={`px-4 py-3 max-w-[80%] rounded-2xl text-sm font-inter leading-relaxed ${
                isBot 
                  ? `bg-glass-surface border ${chat.isError ? "border-red-500/30 text-red-400 bg-red-500/10" : "border-glass-border text-secondary"} rounded-tl-sm`
                  : "bg-gradient-to-r from-accent-purple to-accent-cyan text-white border-transparent rounded-tr-sm"
            }`}>
                {isTyping ? <TypingIndicator /> : <p className="whitespace-pre-line break-words break-all">{chat.text}</p>}
            </div>
        </div>
    );
};

export default ChatMessage;
