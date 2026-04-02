import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import {
    User,
    Mail,
    Phone,
    Lock,
    LogOut,
    Camera,
    Save,
    ShieldCheck
} from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

const AccountSettings = () => {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: 'Admin Tristar',
        username: 'admin_tristar',
        email: 'admin@tristar.vn',
        phone: '0987654321',
        password: '*************'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast.success('Cập nhật thông tin tài khoản thành công!');
        }, 1000);
    };

    const handleLogout = () => {
        toast.warning('Đang thực hiện đăng xuất...');
        // Mock logout
        setTimeout(() => {
            window.location.href = '/login';
        }, 1500);
    };

    return (
        <div className="max-w-8xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Cài đặt tài khoản</h1>
                    <p className="text-slate-500 text-sm">Quản lý thông tin cá nhân và bảo mật tài khoản của bạn.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Photo Sidebar */}
                <ProCard className="md:col-span-1 flex flex-col items-center p-8 text-center">
                    <div className="relative group cursor-pointer">
                        <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold border-4 border-white shadow-xl group-hover:bg-primary/20 transition-all">
                            A
                        </div>
                        <div className="absolute bottom-1 right-1 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-500 hover:text-primary transition-colors border border-slate-100">
                            <Camera size={20} />
                        </div>
                    </div>

                    <div className="mt-6">
                        <h2 className="text-lg font-bold text-slate-800">{formData.fullName}</h2>
                        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mt-1">Quản trị viên</p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-50 w-full space-y-3">
                        <div className="flex items-center gap-3 text-slate-600 text-sm justify-center">
                            <ShieldCheck size={18} className="text-primary" />
                            <span className="font-medium">Tài khoản đã xác minh</span>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-8 flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-red-500 hover:bg-red-50 font-bold transition-all border border-transparent hover:border-red-100"
                    >
                        <LogOut size={18} />
                        Đăng xuất
                    </button>
                </ProCard>

                {/* Form Fields Section */}
                <div className="md:col-span-2 space-y-6">
                    <ProCard title="Thông tin cá nhân" className="p-6">
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                        <User size={14} /> Tên đầy đủ
                                    </label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-slate-700"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                        Tên đăng nhập
                                    </label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        disabled
                                        className="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-4 text-sm text-slate-400 cursor-not-allowed font-medium"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                    <Mail size={14} /> Email liên hệ
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-slate-700"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                    <Phone size={14} /> Số điện thoại
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-slate-700"
                                />
                            </div>
                        </div>
                    </ProCard>

                    <ProCard title="Bảo mật" className="p-6">
                        <div className="space-y-4">
                            <div className="space-y-1.5 text-left">
                                <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                                    <Lock size={14} /> Mật khẩu hiện tại
                                </label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        disabled
                                        className="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-4 text-sm text-slate-400 cursor-not-allowed font-medium"
                                    />
                                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-primary hover:text-primary/80 transition-colors">
                                        Thay đổi
                                    </button>
                                </div>
                            </div>
                        </div>
                    </ProCard>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <GradientButton variant="secondary" className="px-6 py-2.5">
                            Hủy bỏ
                        </GradientButton>
                        <GradientButton
                            variant="primary"
                            className="px-8 py-2.5"
                            onClick={handleSave}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Save size={18} />
                                    <span>Lưu thay đổi</span>
                                </div>
                            )}
                        </GradientButton>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
