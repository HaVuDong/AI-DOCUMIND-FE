import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, FileText, LayoutDashboard, Terminal } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ChatArea = ({
    messages,
    onSendMessage,
    loading,
    isNewSession,
    onViewSource
}) => {
    const messagesEndRef = useRef(null);
    const { user } = useAuth();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    return (
        <div className="flex-1 flex flex-col h-full bg-neutral-50/50 relative overflow-hidden">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 custom-scrollbar scroll-smooth">

                {isNewSession && messages.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-8 px-4"
                    >
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-neutral-200">
                            <Bot size={32} className="text-primary-600" />
                        </div>

                        <div className="space-y-3">
                            <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
                                Hello, {user?.fullName?.split(' ')[0] || 'User'}
                            </h1>
                            <p className="text-neutral-500 text-lg leading-relaxed">
                                I'm DocuMind, your intelligent knowledge partner. Upload documents in the Admin Dashboard and I'll help you extract insights instantly.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                            {[
                                { text: "Summarize key points", icon: <FileText size={18} /> },
                                { text: "What are the risks?", icon: <Terminal size={18} /> },
                                { text: "Extract financial data", icon: <LayoutDashboard size={18} /> },
                                { text: "Draft a response", icon: <FileText size={18} /> }
                            ].map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => onSendMessage(item.text)}
                                    className="flex items-center gap-3 p-4 bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-primary-300 rounded-xl transition-all shadow-sm hover:shadow-md text-left group"
                                >
                                    <span className="text-neutral-400 group-hover:text-primary-600 transition-colors">{item.icon}</span>
                                    <span className="font-medium text-neutral-700 group-hover:text-primary-700 transition-colors text-sm">{item.text}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Message List */}
                <div className="space-y-6 pb-4">
                    <AnimatePresence initial={false}>
                        {messages.map((msg, index) => (
                            <MessageBubble
                                key={index}
                                message={{ ...msg, onViewSource }}
                                isUser={msg.role === 'USER'}
                            />
                        ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex gap-4 max-w-4xl mx-auto w-full"
                        >
                            <div className="w-8 h-8 rounded-full bg-white border border-neutral-200 text-primary-600 flex items-center justify-center shrink-0">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white border border-neutral-200 px-4 py-3 rounded-xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></span>
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="bg-neutral-50/80 backdrop-blur-sm border-t border-neutral-200 pt-6">
                <MessageInput onSend={onSendMessage} disabled={loading} placeholder="Ask about your documents..." />
            </div>
        </div>
    );
};

export default ChatArea;
