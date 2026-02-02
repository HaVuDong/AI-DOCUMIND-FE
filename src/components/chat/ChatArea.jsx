import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';

const ChatArea = ({
    messages,
    onSendMessage,
    loading,
    isNewSession,
    onViewSource
}) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    return (
        <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 custom-scrollbar scroll-smooth">

                {isNewSession && messages.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full flex flex-col items-center justify-center text-center max-w-3xl mx-auto space-y-10 px-4"
                    >
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border border-white/50">
                                <Bot size={48} className="text-blue-600" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 tracking-tight">
                                Tôi có thể giúp gì cho bạn hôm nay?
                            </h1>
                            <p className="text-neutral-500 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                                Tôi là DocuMind, đối tác kiến thức thông minh của bạn. Hãy tải tài liệu lên trang Quản trị và tôi sẽ giúp bạn trích xuất thông tin chi tiết ngay lập tức.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                            {[
                                { text: "Tóm tắt các ý chính", icon: "📝" },
                                { text: "Những rủi ro được đề cập là gì?", icon: "⚠️" },
                                { text: "Trích xuất dữ liệu tài chính", icon: "📊" },
                                { text: "Soạn thảo phản hồi cho khách hàng", icon: "✉️" }
                            ].map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => onSendMessage(item.text)}
                                    className="flex items-center gap-3 p-5 bg-white hover:bg-blue-50/50 border border-neutral-200 hover:border-blue-200 rounded-2xl transition-all shadow-sm hover:shadow-md group text-left"
                                >
                                    <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                                    <span className="font-medium text-neutral-600 group-hover:text-blue-700">{item.text}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Message List */}
                <div className="space-y-6 pb-4">
                    <AnimatePresence>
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
                            <div className="w-10 h-10 rounded-full bg-surface border border-primary-200 text-primary-600 flex items-center justify-center shadow-sm">
                                <Bot size={20} />
                            </div>
                            <div className="bg-surface border border-neutral-100 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></span>
                            </div>
                        </motion.div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="bg-gradient-to-t from-background via-background to-transparent pt-10">
                <MessageInput onSend={onSendMessage} disabled={loading} />
            </div>
        </div>
    );
};

export default ChatArea;
