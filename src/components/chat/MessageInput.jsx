import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MessageInput = ({ onSend, disabled, placeholder = "Hỏi DocuMind bất cứ điều gì..." }) => {
    const [message, setMessage] = useState('');
    const textareaRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSend(message.trim());
            setMessage('');
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
        }
    }, [message]);

    return (
        <div className="w-full max-w-3xl mx-auto px-4 pb-6">
            <form
                onSubmit={handleSubmit}
                className="relative group"
            >
                <div className="relative flex items-end gap-2 p-2 bg-white rounded-2xl border border-neutral-300 shadow-sm focus-within:shadow-md focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500 transition-all duration-200">

                    <button
                        type="button"
                        className="p-2.5 text-neutral-400 hover:text-primary-600 hover:bg-neutral-100 rounded-xl transition-colors mb-[1px]"
                        title="Đính kèm file (Sắp ra mắt)"
                        disabled
                    >
                        <Paperclip size={20} />
                    </button>

                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Hỏi DocuMind bất cứ điều gì..."
                        disabled={disabled}
                        rows={1}
                        className="flex-1 max-h-[120px] py-2.5 bg-transparent border-none outline-none resize-none text-neutral-800 placeholder:text-neutral-400 text-base"
                        style={{ minHeight: '44px' }}
                    />

                    <AnimatePresence>
                        {message.trim() ? (
                            <motion.button
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                type="submit"
                                disabled={disabled}
                                className="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all mb-[1px]"
                            >
                                <Send size={18} />
                            </motion.button>
                        ) : (
                            <div className="w-[42px]" /> // Spacer to prevent jumping
                        )}
                    </AnimatePresence>
                </div>

                <div className="text-center mt-2">
                    <p className="text-[10px] text-neutral-400 uppercase tracking-wide font-medium">
                        AI có thể mắc lỗi. Hãy kiểm tra lại thông tin quan trọng.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default MessageInput;
