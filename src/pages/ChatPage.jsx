import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import ChatArea from '../components/chat/ChatArea';
import SourcePreview from '../components/chat/SourcePreview';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../contexts/AuthContext';
import { MessageSquare, Sparkles } from 'lucide-react';

const ChatPage = () => {
    const { user } = useAuth();
    const [previewDocId, setPreviewDocId] = useState(null);
    const [previewDocTitle, setPreviewDocTitle] = useState('');

    const {
        sessions,
        currentSessionId,
        messages,
        loading,
        sendMessage,
        setCurrentSessionId,
        createNewSession
    } = useChat(user);

    const handleViewSource = (id, title) => {
        setPreviewDocId(id);
        setPreviewDocTitle(title);
    };

    const isEmptySession = !currentSessionId && messages.length === 0;

    return (
        <AppLayout
            sessions={sessions}
            currentSessionId={currentSessionId}
            onSelectSession={(session) => setCurrentSessionId(session.id)}
            onNewSession={() => createNewSession()}
        >
            <div className="h-full bg-gradient-to-br from-gray-50 to-white flex flex-col relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-black/5 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-black/5 rounded-full blur-3xl"></div>
                </div>

                {isEmptySession ? (
                    <div className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10">
                        <div className="text-center max-w-2xl w-full">
                            {/* Hero Icon */}
                            <div className="relative inline-block mb-8">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
                                    <Sparkles size={40} className="text-white" strokeWidth={2} />
                                </div>
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-white animate-pulse"></div>
                            </div>

                            {/* Welcome Text */}
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                                Chào mừng đến với <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">DocuMind</span>
                            </h1>
                            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
                                Trợ lý tài liệu thông minh của bạn. Hỏi đáp, tìm kiếm thông tin và khám phá kho tri thức.
                            </p>

                            {/* Quick Actions */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-3xl mx-auto">
                                <QuickActionCard
                                    icon="💡"
                                    title="Đặt câu hỏi"
                                    description="Nhận câu trả lời tức thì từ tài liệu của bạn"
                                />
                                <QuickActionCard
                                    icon="📚"
                                    title="Khám phá tri thức"
                                    description="Tìm kiếm thông tin chi tiết từ mọi tài liệu"
                                />
                                <QuickActionCard
                                    icon="🔍"
                                    title="Tìm nguồn dẫn"
                                    description="Xem tài liệu tham khảo và trích dẫn chi tiết"
                                />
                            </div>

                            {/* CTA Button */}
                            <button
                                onClick={() => createNewSession()}
                                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                <MessageSquare size={20} className="relative z-10" />
                                <span className="relative z-10">Bắt đầu cuộc trò chuyện mới</span>
                            </button>

                            {/* Suggested Prompts */}
                            <div className="mt-12 pt-8 border-t border-gray-200">
                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                                    Thử hỏi:
                                </p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {[
                                        "Tóm tắt các ý chính",
                                        "Những điểm chính là gì?",
                                        "Giải thích khái niệm này",
                                        "So sánh các tài liệu"
                                    ].map((prompt, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                createNewSession();
                                                setTimeout(() => sendMessage(prompt), 500);
                                            }}
                                            className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg text-sm text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all duration-200 font-medium"
                                        >
                                            {prompt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 relative z-10">
                        <ChatArea
                            messages={messages}
                            onSendMessage={sendMessage}
                            onViewSource={handleViewSource}
                            loading={loading}
                            isNewSession={false}
                        />
                    </div>
                )}

                <SourcePreview
                    isOpen={Boolean(previewDocId)}
                    documentId={previewDocId}
                    documentTitle={previewDocTitle}
                    onClose={() => setPreviewDocId(null)}
                />
            </div>
        </AppLayout>
    );
};

// Quick Action Card Component
const QuickActionCard = ({ icon, title, description }) => {
    return (
        <div className="group p-6 bg-white border-2 border-gray-100 rounded-xl hover:border-gray-900 hover:shadow-lg transition-all duration-300 cursor-default">
            <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">
                {title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default ChatPage;
