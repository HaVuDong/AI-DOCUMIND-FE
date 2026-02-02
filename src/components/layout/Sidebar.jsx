import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    MessageSquare,
    MoreVertical,
    LogOut,
    User,
    Settings,
    Database,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const Sidebar = ({
    sessions,
    currentSessionId,
    onSelectSession,
    onNewSession,
    isCollapsed,
    toggleCollapse
}) => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <motion.div
            initial={{ width: isCollapsed ? 80 : 280 }}
            animate={{ width: isCollapsed ? 80 : 280 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-screen bg-surface border-r border-neutral-200 flex flex-col z-20 relative shadow-[4px_0_24px_rgba(0,0,0,0.02)]"
        >
            {/* Header / New Chat */}
            <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-bold text-xl text-primary-700 tracking-tight"
                    >
                        DocuMind
                    </motion.div>
                )}

                <button
                    onClick={onNewSession}
                    className={clsx(
                        "p-2 rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors shadow-sm",
                        isCollapsed && "mx-auto"
                    )}
                    title="New Chat"
                >
                    <Plus size={20} />
                </button>
            </div>

            {/* Session List */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-2 custom-scrollbar">
                {!isCollapsed && (
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider px-3 mb-2">
                        Gần đây
                    </div>
                )}

                {sessions.map((session) => (
                    <motion.button
                        key={session.id}
                        onClick={() => onSelectSession(session)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={clsx(
                            "w-full text-left p-3 rounded-xl transition-all duration-200 group relative",
                            currentSessionId === session.id
                                ? "bg-primary-50 text-primary-900 shadow-sm border border-primary-100"
                                : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 border border-transparent"
                        )}
                        title={session.title}
                    >
                        <div className="flex items-center gap-3">
                            <MessageSquare size={18} className={currentSessionId === session.id ? "text-primary-500" : "text-neutral-400"} />
                            {!isCollapsed && (
                                <div className="flex-1 min-w-0">
                                    <p className="truncate text-sm font-medium">{session.title}</p>
                                    <p className="truncate text-xs text-neutral-400">
                                        {new Date(session.lastMessageTime).toLocaleDateString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.button>
                ))}
            </div>

            <div className="p-3 border-t border-neutral-100">
                <button
                    onClick={() => navigate('/admin')}
                    className={clsx(
                        "flex items-center gap-3 w-full p-3 rounded-xl hover:bg-neutral-50 text-neutral-600 transition-colors",
                        isCollapsed && "justify-center"
                    )}
                    title="Quản lý tài liệu"
                >
                    <Database size={20} className="text-orange-500" />
                    {!isCollapsed && <span className="text-sm font-medium">Kho tài liệu</span>}
                </button>
            </div>

            {/* User & Settings */}
            <div className="p-3 border-t border-neutral-100 bg-neutral-50/50">
                <div className={clsx("flex items-center gap-3", isCollapsed && "justify-center flex-col")}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                        {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
                    </div>

                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-neutral-800 truncate">{user?.fullName || user?.username}</p>
                            <p className="text-xs text-neutral-500 truncate">{user?.email}</p>
                        </div>
                    )}

                    <button
                        onClick={handleLogout}
                        className="text-neutral-400 hover:text-red-500 transition-colors p-1"
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>

            {/* Collapse Toggle */}
            <button
                onClick={toggleCollapse}
                className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-surface border border-neutral-200 shadow-sm rounded-full flex items-center justify-center text-neutral-400 hover:text-primary-500 z-30 hidden md:flex"
            >
                {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
        </motion.div>
    );
};

export default Sidebar;
