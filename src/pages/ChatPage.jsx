import React, { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import ChatArea from '../components/chat/ChatArea';
import SourcePreview from '../components/chat/SourcePreview';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../contexts/AuthContext';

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

    return (
        <AppLayout
            sessions={sessions}
            currentSessionId={currentSessionId}
            onSelectSession={(session) => setCurrentSessionId(session.id)}
            onNewSession={() => createNewSession()}
        >
            <ChatArea
                messages={messages}
                onSendMessage={sendMessage}
                onViewSource={handleViewSource}
                loading={loading}
                isNewSession={!currentSessionId && messages.length === 0}
            />
            <SourcePreview
                isOpen={Boolean(previewDocId)}
                documentId={previewDocId}
                documentTitle={previewDocTitle}
                onClose={() => setPreviewDocId(null)}
            />
        </AppLayout>
    );
};

export default ChatPage;
