import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { adminService } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const DocumentUpload = ({ onUploadSuccess }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);
    const { user } = useAuth();

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (fileList) => {
        const newFiles = Array.from(fileList).filter(file => {
            // Basic validation
            const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'application/msword'];
            return validTypes.includes(file.type) || file.name.endsWith('.txt') || file.name.endsWith('.md');
        });

        if (newFiles.length < fileList.length) {
            setError('Some files were skipped due to unsupported format. Please use PDF, DOCX, or TXT.');
        } else {
            setError(null);
        }

        setFiles(prev => [...prev, ...newFiles]);
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if (files.length === 0) return;

        setUploading(true);
        setError(null);

        try {
            // Upload files sequentially
            for (const file of files) {
                await adminService.uploadDocument(file);
            }

            setFiles([]);
            if (onUploadSuccess) onUploadSuccess();

        } catch (err) {
            console.error('Upload failed:', err);
            setError('Failed to upload one or more files. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="w-full space-y-4">
            <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer
          ${isDragging
                        ? 'border-blue-500 bg-blue-50/10'
                        : 'border-white/20 hover:border-white/40 hover:bg-white/5'
                    }
        `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    multiple
                    accept=".pdf,.docx,.doc,.txt,.md"
                    onChange={handleFileInput}
                />

                <div className="flex flex-col items-center gap-3">
                    <div className="p-3 bg-blue-500/10 rounded-full text-blue-400">
                        <Upload size={24} />
                    </div>
                    <div>
                        <p className="font-medium text-white/90">Nhấn hoặc kéo thả tệp để tải lên</p>
                        <p className="text-sm text-white/50 mt-1">PDF, DOCX, TXT (Tối đa 10MB)</p>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg"
                    >
                        <AlertCircle size={16} />
                        <span>{error}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-2 bg-white/5 rounded-xl p-4 border border-white/10"
                    >
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-sm font-medium text-white/80">Tệp đã chọn ({files.length})</h3>
                            <button
                                onClick={() => setFiles([])}
                                className="text-white/40 hover:text-white/60 text-xs"
                            >
                                Xóa tất cả
                            </button>
                        </div>

                        <div className="max-h-40 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                            {files.map((file, index) => (
                                <motion.div
                                    key={`${file.name}-${index}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="flex items-center justify-between bg-white/5 p-2 rounded-lg"
                                >
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <FileText size={16} className="text-blue-400 shrink-0" />
                                        <span className="text-sm text-white/80 truncate">{file.name}</span>
                                        <span className="text-xs text-white/40 shrink-0">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </span>
                                    </div>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                                        className="p-1 hover:bg-white/10 rounded-full text-white/40 hover:text-red-400 transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                </motion.div>
                            ))}
                        </div>

                        <button
                            onClick={handleUpload}
                            disabled={uploading}
                            className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Đang tải lên...
                                </>
                            ) : (
                                <>
                                    <Upload size={18} />
                                    Tải lên {files.length} tệp
                                </>
                            )}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DocumentUpload;
