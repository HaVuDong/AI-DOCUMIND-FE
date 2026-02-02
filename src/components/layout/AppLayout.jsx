import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../../contexts/AuthContext';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const AppLayout = ({
    children,
    sessions = [],
    currentSessionId,
    onSelectSession,
    onNewSession
}) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background overflow-hidden relative">
            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar - Desktop & Tablet */}
            <div className="hidden md:block h-full">
                <Sidebar
                    sessions={sessions}
                    currentSessionId={currentSessionId}
                    onSelectSession={onSelectSession}
                    onNewSession={onNewSession}
                    isCollapsed={isSidebarCollapsed}
                    toggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                />
            </div>

            {/* Sidebar - Mobile */}
            <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: isMobileMenuOpen ? 0 : '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 z-50 md:hidden w-[280px]"
            >
                <Sidebar
                    sessions={sessions}
                    currentSessionId={currentSessionId}
                    onSelectSession={(s) => {
                        onSelectSession(s);
                        setIsMobileMenuOpen(false);
                    }}
                    onNewSession={() => {
                        onNewSession();
                        setIsMobileMenuOpen(false);
                    }}
                    isCollapsed={false}
                    toggleCollapse={() => { }}
                />
            </motion.div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full min-w-0 relative">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center p-4 border-b border-neutral-200 bg-surface/80 backdrop-blur-md">
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-2 -ml-2 text-neutral-600"
                    >
                        <Menu size={24} />
                    </button>
                    <span className="font-bold text-lg text-primary-700 ml-2">DocuMind</span>
                </div>

                <main className="flex-1 overflow-hidden relative">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
