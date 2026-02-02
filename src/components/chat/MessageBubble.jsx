import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { User, Bot, FileText, Sparkles, Copy, Check } from 'lucide-react';
import clsx from 'clsx';

const MessageBubble = ({ message, isUser }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(message.message);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
                "flex gap-4 max-w-4xl mx-auto w-full mb-6",
                isUser ? "flex-row-reverse" : "flex-row"
            )}
        >
            {/* Avatar */}
            <div className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                isUser
                    ? "bg-primary-100 border-primary-200 text-primary-700"
                    : "bg-white border-neutral-200 text-primary-600"
            )}>
                {isUser ? <User size={16} /> : <Bot size={16} />}
            </div>

            {/* Message Content */}
            <div className={clsx(
                "flex-1 min-w-0 max-w-[85%]",
                isUser ? "items-end flex flex-col" : "items-start"
            )}>
                <div className={clsx(
                    "rounded-xl p-4 shadow-sm text-sm md:text-base leading-relaxed overflow-hidden relative group border transition-all duration-200",
                    isUser
                        ? "bg-primary-600 border-primary-700 text-white rounded-tr-sm"
                        : "bg-white border-neutral-200 text-neutral-800 rounded-tl-sm hover:border-neutral-300"
                )}>
                    {/* Copy Button */}
                    {!isUser && (
                        <button
                            onClick={handleCopy}
                            className="absolute top-2 right-2 p-1.5 text-neutral-400 hover:text-primary-600 bg-white border border-neutral-200 hover:border-primary-200 rounded-md opacity-0 group-hover:opacity-100 transition-all shadow-sm z-10"
                            title="Copy to clipboard"
                        >
                            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                        </button>
                    )}

                    {isUser ? (
                        <p className="whitespace-pre-wrap">{message.message}</p>
                    ) : (
                        <div className="prose prose-sm md:prose-base prose-neutral max-w-none">
                            <ReactMarkdown>{message.message}</ReactMarkdown>
                        </div>
                    )}
                </div>

                {/* Source Documents & Confidence (Only for AI) */}
                {!isUser && (
                    <SourceChips
                        sources={message.sourceDocuments}
                        confidence={message.confidenceScore}
                        onViewSource={message.onViewSource}
                    />
                )}

                <div className="text-[10px] text-neutral-400 mt-1 px-1">
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </motion.div>
    );
};

const SourceChips = ({ sources, confidence, onViewSource }) => {
    let parsedSources = [];

    try {
        if (Array.isArray(sources)) {
            parsedSources = sources;
        } else if (typeof sources === 'string') {
            parsedSources = JSON.parse(sources);
        }
    } catch (e) {
        console.warn("Failed to parse sources", e);
        // Fallback for non-JSON strings
        if (typeof sources === 'string' && sources.length > 0) {
            parsedSources = [sources];
        }
    }

    if (!parsedSources || parsedSources.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-2 ml-1 space-y-2"
        >
            <div className="flex flex-wrap gap-2">
                {parsedSources.slice(0, 3).map((doc, idx) => {
                    // Safety check for null/undefined
                    if (!doc) return null;

                    const isObj = typeof doc === 'object';
                    const docId = isObj ? doc.id : doc;
                    const rawName = isObj ? doc.name : String(doc);
                    const docName = rawName.startsWith('Document') ? rawName : `Document ${rawName}`;

                    return (<div
                        key={idx}
                        onClick={() => onViewSource && onViewSource(docId, docName)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-neutral-200 rounded-md shadow-sm text-xs font-medium text-neutral-600 hover:border-primary-300 hover:text-primary-700 transition-colors cursor-pointer"
                        title="Click to view full content"
                    >
                        <FileText size={12} className="text-primary-500" />
                        <span className="truncate max-w-[150px]">{docName}</span>
                    </div>
                    );
                })}
                {parsedSources.length > 3 && (
                    <div className="px-2.5 py-1.5 bg-neutral-100 text-xs text-neutral-500 rounded-md border border-neutral-200">
                        +{parsedSources.length - 3} more
                    </div>
                )}
            </div>

            {confidence > 0 && (
                <div className="flex items-center gap-2 text-xs text-neutral-400 pl-1">
                    <Sparkles size={12} className="text-amber-500" />
                    <span>Confidence: {Math.round(confidence * 100)}%</span>
                </div>
            )}
        </motion.div>
    );
};

export default MessageBubble;
