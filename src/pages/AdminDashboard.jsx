import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, FileText, Users, Activity } from 'lucide-react';
import DocumentUpload from '../components/admin/DocumentUpload';
import DocumentList from '../components/admin/DocumentList';
import { adminService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const AdminDashboard = () => {
    const { isAdmin } = useAuth();
    const [refreshList, setRefreshList] = useState(0);
    const [stats, setStats] = useState({
        totalDocuments: 0,
        totalUsers: 0,
        processedDocuments: 0
    });

    useEffect(() => {
        fetchStats();
    }, [refreshList]);

    const fetchStats = async () => {
        try {
            const data = await adminService.getStatistics();
            if (data) setStats(data);
        } catch (err) {
            console.error('Failed to fetch stats:', err);
        }
    };

    const handleUploadSuccess = () => {
        setRefreshList(prev => prev + 1);
        fetchStats();
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-10">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Quản lý Cơ sở Tri thức
                </h1>
                <p className="text-white/60">Tải lên và quản lý tài liệu cho quá trình xử lý RAG</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    icon={<FileText size={24} />}
                    label="Tổng số tài liệu"
                    value={stats.totalDocuments}
                    color="blue"
                />
                <StatCard
                    icon={<Database size={24} />}
                    label="Đã xử lý & Sẵn sàng"
                    value={stats.processedDocuments}
                    color="green"
                />
                <StatCard
                    icon={<Users size={24} />}
                    label="Người dùng hoạt động"
                    value={stats.totalUsers}
                    color="purple"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Section - Only for Admin */}
                {isAdmin && (
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full"
                        >
                            <h2 className="text-xl font-semibold text-white/90 mb-6 flex items-center gap-2">
                                <Activity size={20} className="text-blue-400" />
                                Tải lên nội dung mới
                            </h2>
                            <DocumentUpload onUploadSuccess={handleUploadSuccess} />
                        </motion.div>
                    </div>
                )}

                {/* List Section */}
                <div className={isAdmin ? "lg:col-span-2" : "lg:col-span-3"}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 min-h-[500px]"
                    >
                        <DocumentList refreshTrigger={refreshList} />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }) => {
    const colors = {
        blue: "bg-blue-500/10 text-blue-400",
        green: "bg-green-500/10 text-green-400",
        purple: "bg-purple-500/10 text-purple-400"
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex items-center gap-4"
        >
            <div className={`p-4 rounded-xl ${colors[color] || colors.blue}`}>
                {icon}
            </div>
            <div>
                <p className="text-white/50 text-sm font-medium">{label}</p>
                <h3 className="text-2xl font-bold text-white/90">{value}</h3>
            </div>
        </motion.div>
    );
};

export default AdminDashboard;
