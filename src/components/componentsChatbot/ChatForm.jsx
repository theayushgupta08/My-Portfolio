import React, { useRef } from 'react';
import { Send } from 'lucide-react';

const ChatForm = ({ chatHistory, setChatHistory, generateBotResponse }) => {
    const inputRef = useRef();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const usermessage = inputRef.current.value.trim();
        if (!usermessage) return;
        inputRef.current.value = "";

        setChatHistory((history) => [...history, { role: "user", text: usermessage }]);

        setTimeout(() => {
            setChatHistory((history) => [...history, { role: "model", text: "Typing..." }]);
            generateBotResponse([...chatHistory, { role: "user", text: usermessage }]);
        }, 600);
    }

    return (
        <form onSubmit={handleFormSubmit} className="flex items-center gap-2 bg-glass-surface border border-glass-border rounded-xl px-2 py-1.5 focus-within:border-accent-purple/50 focus-within:ring-1 focus-within:ring-accent-purple/20 transition-all">
            <input 
                ref={inputRef} 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 bg-transparent border-none outline-none px-3 text-sm text-white-100 placeholder:text-secondary/50 font-inter"
                required
            />
            <button 
                type="submit"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-r from-accent-purple to-accent-cyan hover:scale-105 text-white transition-transform duration-300 disabled:opacity-50"
            >
                <Send className="w-4 h-4 ml-0.5" />
            </button>
        </form>
    );
}

export default ChatForm;
