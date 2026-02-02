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
    ChevronRight,
    LayoutDashboard,
    Trash2,
    Edit3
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
    const [hoveredSession, setHoveredSession] = useState(null);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <motion.div
            initial={{ width: isCollapsed ? 80 : 280 }}
            animate={{ width: isCollapsed ? 80 : 280 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="h-screen bg-white border-r border-gray-200 flex flex-col z-20 relative shadow-xl"
        >
// ... imports

            // ... inside component
            {/* Header / Branding */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between h-[72px] bg-gradient-to-r from-gray-50 to-white">
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="font-bold text-xl text-gray-900 tracking-tight flex items-center gap-2"
                    >
                        <div className="w-8 h-8 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center">
                            <LayoutDashboard size={18} className="text-white" />
                        </div>
                        DocuMind
                    </motion.div>
                )}

                <button
                    onClick={onNewSession}
                    className={clsx(
                        "group relative overflow-hidden bg-gray-900 text-white hover:bg-gray-800 transition-all flex items-center justify-center font-semibold shadow-lg hover:shadow-xl",
                        isCollapsed ? "mx-auto w-12 h-12 rounded-xl" : "px-4 py-2.5 rounded-xl"
                    )}
                    title="Đoạn chat mới"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Plus size={20} className="relative z-10" strokeWidth={2.5} />
                    {!isCollapsed && <span className="ml-2 relative z-10">Chat mới</span>}
                </button>
            </div>

            {/* Sessions List */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-2 custom-scrollbar">
                {!isCollapsed && (
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-3 mt-2">
                        Gần đây
                    </div>
                )}

                <AnimatePresence>
                    {sessions.map((session, index) => (
                        // ... (keep session mapping logic mostly same, just checking for english strings inside if any)
                        <motion.button
                            // ... props
                            title={session.title}
                        >
                            {/* ... Content ... */}
                        </motion.button>
                    ))}
                </AnimatePresence>

                {sessions.length === 0 && !isCollapsed && (
                    <div className="text-center py-8 px-4">
                        <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                            <MessageSquare size={24} className="text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Chưa có đoạn chat nào</p>
                        <p className="text-xs text-gray-400 mt-1">Bắt đầu chat để khởi tạo</p>
                    </div>
                )}
            </div>

            {/* Knowledge Base Link */}
            <div className="p-3 border-t border-gray-200 bg-gray-50/50">
                <button
                    onClick={() => navigate('/admin')}
                    className={clsx(
                        "flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white hover:shadow-md text-gray-700 transition-all border border-transparent hover:border-gray-200 font-medium",
                        isCollapsed && "justify-center"
                    )}
                    title="Kho kiến thức"
                >
                    <div className="p-2 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg">
                        <Database size={18} className="text-gray-700" />
                    </div>
                    {!isCollapsed && <span className="text-sm">Kho kiến thức</span>}
                </button>
            </div>

            {/* User Profile */}
            <div className="p-3 border-t border-gray-200 bg-white">
                <div className={clsx(
                    "flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-200",
                    isCollapsed && "justify-center flex-col"
                )}>
                    {/* ... User Avatar ... */}

                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">
                                {user?.fullName || user?.username}
                            </p>
                            <button
                                onClick={handleLogout}
                                className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 transition-colors font-medium mt-0.5 group"
                            >
                                <LogOut size={12} className="group-hover:translate-x-0.5 transition-transform" />
                                Đăng xuất
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Collapse Toggle */}
            <button
                onClick={toggleCollapse}
                className="absolute -right-3 top-20 w-6 h-6 bg-white border border-gray-300 shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-900 z-30 hidden md:flex hover:scale-110 transition-all"
            >
                {isCollapsed ? <ChevronRight size={14} strokeWidth={3} /> : <ChevronLeft size={14} strokeWidth={3} />}
            </button>
        </motion.div>
    );
};

export default Sidebar;
