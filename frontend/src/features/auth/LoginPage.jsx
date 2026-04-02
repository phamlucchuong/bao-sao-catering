import React, { useState } from 'react';
import { GradientButton } from '@/components/enhanced/GradientButton';
import { UtensilsCrossed, Lock, Mail, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLogin } from '@/hooks/useLogin';
import logo from '@/assets/images/tristar_logo.png';

const LoginPage = () => {
    const { login, isLoading } = useLogin();
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('123456');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(username, password);
        } catch (err) {
            // Error is already handled by the hook
            console.error('Login failed:', err);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50 font-sans">
            {/* Left Side - Visual Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

                <div className="relative z-10 text-white max-w-md text-center">
                    <div className="w-30 h-30 bg-white rounded-2xl flex items-center justify-center text-primary mx-auto mb-8 shadow-2xl shadow-black/20">
                        <img src={logo} alt="" />
                    </div>
                    <h1 className="text-4xl font-display font-bold mb-4">Tristar Smart Menu</h1>
                    <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
                        Hệ thống quản lý bếp ăn công nghiệp thông minh tối ưu hóa chi phí và dinh dưỡng bằng AI.
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-left">
                        <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                            <h3 className="font-bold text-xl mb-1">95%</h3>
                            <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Chính xác AI</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
                            <h3 className="font-bold text-xl mb-1">20%</h3>
                            <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Tiết kiệm Cost</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center lg:text-left">
                        <div className="lg:hidden w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                            <UtensilsCrossed size={24} />
                        </div>
                        <h2 className="text-3xl font-display font-bold text-slate-800">Đăng nhập</h2>
                        <p className="text-slate-500 mt-2">Chào mừng bạn quay lại với hệ thống Tristar.</p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Tên đăng nhập</label>
                                <div className="relative group">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                    <input
                                        type="text"
                                        required
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        disabled={isLoading}
                                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="tên đăng nhập"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between mb-1.5 mx-1">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Mật khẩu</label>
                                    <a href="#" className="text-xs font-bold text-primary hover:underline">Quên mật khẩu?</a>
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isLoading}
                                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="mật khẩu"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center mx-1">
                            <input id="remember-me" type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded" />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">Ghi nhớ đăng nhập</label>
                        </div>

                        <GradientButton
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-12 text-lg shadow-xl shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    <span>Đang đăng nhập...</span>
                                </>
                            ) : (
                                <>
                                    <span>Bắt đầu ngay</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </GradientButton>
                    </form>

                    <div className="text-center text-sm text-slate-400">
                        Phiên bản Enterprise v1.1.0 • © 2026 Tristar Catering
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
