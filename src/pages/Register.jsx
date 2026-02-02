import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Lock, User, Mail, AlertCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        fullName: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match');
        }
        setError('');
        setLoading(true);
        try {
            await register({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                fullName: formData.fullName,
                role: ["user"]
            });
            navigate('/login');
        } catch (err) {
            console.error(err);
            if (err.message === 'Network Error') {
                setError('Unable to connect to the server. Is the backend running?');
            } else {
                setError(err.response?.data?.message || 'Registration failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-primary-50 p-4 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary-200/30 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full glass-card p-8 z-10"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500 mb-2">Tham gia DocuMind</h1>
                    <p className="text-neutral-500">Tạo tài khoản để bắt đầu</p>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                        <AlertCircle size={16} />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-neutral-700 ml-1">Họ và tên</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/50 border border-neutral-200 rounded-xl focus:border-primary-400 focus:ring-[3px] focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
                                placeholder="Nguyễn Văn A"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-neutral-700 ml-1">Tên đăng nhập</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-white/50 border border-neutral-200 rounded-xl focus:border-primary-400 focus:ring-[3px] focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
                                placeholder="nguyenvana"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-neutral-700 ml-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-neutral-200 rounded-xl focus:border-primary-400 focus:ring-[3px] focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
                                placeholder="nguyen@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-neutral-700 ml-1">Mật khẩu</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-neutral-200 rounded-xl focus:border-primary-400 focus:ring-[3px] focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-neutral-700 ml-1">Xác nhận mật khẩu</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-neutral-200 rounded-xl focus:border-primary-400 focus:ring-[3px] focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-xl shadow-lg shadow-neutral-500/20 active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <span>Tạo tài khoản</span>
                                <UserPlus size={18} />
                            </>
                        )}
                    </button>

                    <p className="text-center text-neutral-500 text-sm mt-6">
                        Đã có tài khoản?{' '}
                        <Link to="/login" className="text-primary-600 hover:text-primary-800 font-medium">Đăng nhập</Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
