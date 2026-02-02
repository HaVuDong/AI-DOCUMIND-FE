import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, X } from 'lucide-react';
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
            <motion.form
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onSubmit={handleSubmit}
                className="relative group"
            >
                <div className="relative flex items-end gap-2 p-2 bg-surface rounded-3xl border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.08)] focus-within:border-primary-300 transition-all duration-300">

                    <button
                        type="button"
                        className="p-3 text-neutral-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors mb-[1px]"
                        title="Đính kèm tệp (Sắp ra mắt)"
                        disabled
                    >
                        <Paperclip size={20} />
                    </button>

                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        disabled={disabled}
                        rows={1}
                        className="flex-1 max-h-[120px] py-3 bg-transparent border-none outline-none resize-none text-neutral-700 placeholder:text-neutral-400 text-base"
                        style={{ minHeight: '48px' }}
                    />

                    <AnimatePresence>
                        {message.trim() && (
                            <motion.button
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                type="submit"
                                disabled={disabled}
                                className="p-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all mb-[1px]"
                            >
                                <Send size={18} />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>

                <div className="text-center mt-2">
                    <p className="text-[10px] text-neutral-400">
                        AI có thể mắc lỗi. Vui lòng kiểm tra lại thông tin quan trọng.
                    </p>
                </div>
            </motion.form>
        </div>
    );
};

export default MessageInput;
