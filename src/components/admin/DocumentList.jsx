import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/api';
import { FileText, Trash2, Calendar, File, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

const DocumentList = ({ refreshTrigger }) => {
    const { isAdmin } = useAuth();
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        fetchDocuments();
    }, [refreshTrigger]);

    const fetchDocuments = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAllDocuments();
            setDocuments(data || []);
            setError(null);
        } catch (err) {
            console.error('Failed to fetch documents:', err);
            setError('Could not load documents');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa tài liệu này không? Hành động này sẽ xóa nó khỏi cơ sở tri thức.')) return;

        setDeletingId(id);
        try {
            await adminService.deleteDocument(id);
            setDocuments(prev => prev.filter(doc => doc.id !== id));
        } catch (err) {
            console.error('Failed to delete document:', err);
            alert('Không thể xóa tài liệu');
        } finally {
            setDeletingId(null);
        }
    };

    if (loading && documents.length === 0) {
        return (
            <div className="flex justify-center items-center py-12">
                <Loader2 className="animate-spin text-blue-500" size={32} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-500/10 text-red-400 p-4 rounded-xl text-center">
                {error}
                <button
                    onClick={fetchDocuments}
                    className="block mx-auto mt-2 text-sm underline hover:text-red-300"
                >
                    Thử lại
                </button>
            </div>
        );
    }

    if (documents.length === 0) {
        return (
            <div className="text-center py-12 text-white/40">
                <File size={48} className="mx-auto mb-3 opacity-50" />
                <p>Chưa có tài liệu nào được tải lên.</p>
                <p className="text-sm mt-1">Tải lên tài liệu để bắt đầu xây dựng cơ sở tri thức của bạn.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white/90 mb-4">Tài liệu đã tải lên ({documents.length})</h3>
            <AnimatePresence>
                {documents.map((doc) => (
                    <motion.div
                        key={doc.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-center gap-4 overflow-hidden">
                            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                                <FileText size={20} />
                            </div>
                            <div className="min-w-0">
                                <h4 className="font-medium text-white/90 truncate">{doc.filename || doc.originalFilename}</h4>
                                <div className="flex items-center gap-3 text-xs text-white/50 mt-1">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        {doc.uploadDate ? new Date(doc.uploadDate).toLocaleDateString() : 'Vừa xong'}
                                    </span>
                                    <span>•</span>
                                    <span>{doc.fileSizeFormatted || (doc.fileSize ? (doc.fileSize / 1024).toFixed(2) + ' KB' : 'Không xác định')}</span>
                                    {doc.processed ? (
                                        <>
                                            <span>•</span>
                                            <span className="flex items-center gap-1 text-green-500 font-medium">
                                                <CheckCircle size={12} />
                                                Sẵn sàng
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span>•</span>
                                            <span className="flex items-center gap-1 text-amber-500 font-medium animate-pulse">
                                                <Loader2 size={12} className="animate-spin" />
                                                Đang xử lý
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {isAdmin && (
                            <button
                                onClick={() => handleDelete(doc.id)}
                                disabled={deletingId === doc.id}
                                className="p-2 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
                                title="Xóa tài liệu"
                            >
                                {deletingId === doc.id ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    <Trash2 size={18} />
                                )}
                            </button>
                        )}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default DocumentList;
