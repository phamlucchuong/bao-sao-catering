import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, Sun, Check, User, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const notifications = [
    { id: 1, title: 'Thực đơn cần duyệt', description: 'Thực đơn tuần 07 Bếp A đang chờ bạn phê duyệt.', time: '10 phút trước', read: false },
    { id: 2, title: 'Cảnh báo chi phí', description: 'Bếp B đang vượt ngân sách 5% trong ngày hôm nay.', time: '1 giờ trước', read: false },
    { id: 3, title: 'Hệ thống cập nhật', description: 'Hệ thống Ba Sao vừa cập nhật tính năng báo cáo mới.', time: '2 giờ trước', read: true },
    { id: 4, title: 'Đăng nhập mới', description: 'Tài khoản của bạn vừa được đăng nhập từ thiết bị lạ.', time: '5 giờ trước', read: true },
];

export const Header = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const notificationRef = useRef(null);
    const profileRef = useRef(null);
    const navigate = useNavigate();

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative max-w-md w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="relative" ref={notificationRef}>
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={cn(
                            "p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors relative",
                            showNotifications && "bg-slate-100 text-primary"
                        )}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden animate-fade-in z-50">
                            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                                <h3 className="font-bold text-slate-800 text-sm">Thông báo</h3>
                                <span className="text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full uppercase">
                                    {unreadCount} mới
                                </span>
                            </div>
                            <div className="max-h-[360px] overflow-y-auto no-scrollbar">
                                {notifications.map((n) => (
                                    <div
                                        key={n.id}
                                        className={cn(
                                            "p-4 border-b border-slate-50 cursor-pointer transition-colors hover:bg-slate-50/80 group",
                                            !n.read ? "bg-blue-50/40" : "bg-white"
                                        )}
                                    >
                                        <div className="flex justify-between items-start gap-2">
                                            <p className={cn("text-xs font-bold transition-colors", !n.read ? "text-primary" : "text-slate-700 group-hover:text-primary")}>
                                                {n.title}
                                            </p>
                                            {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1" />}
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                                            {n.description}
                                        </p>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-[10px] font-medium text-slate-400 capitalize">{n.time}</span>
                                            {!n.read && (
                                                <span className="text-[10px] font-bold text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    Đánh dấu đã đọc <Check size={10} />
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-3 text-xs font-bold text-slate-500 hover:text-primary hover:bg-slate-50 transition-all uppercase tracking-widest border-t border-slate-100 bg-slate-50/30">
                                Xem tất cả thông báo
                            </button>
                        </div>
                    )}
                </div>

                <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
                    <Sun size={20} />
                </button>
                <div className="h-6 w-px bg-slate-200 mx-1" />

                <div className="relative" ref={profileRef}>
                    <div
                        onClick={() => setShowProfile(!showProfile)}
                        className="flex items-center gap-3 pl-1 cursor-pointer group"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800 group-hover:text-primary transition-colors leading-none">Admin Tristar</p>
                            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">Quản trị viên</p>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm group-hover:shadow-primary/20 transition-all border border-transparent group-hover:border-primary/20">
                            A
                        </div>
                    </div>

                    {/* Profile Dropdown */}
                    {showProfile && (
                        <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden animate-fade-in z-50">
                            <div className="p-4 border-b border-slate-100 bg-slate-50/50 sm:hidden">
                                <p className="text-sm font-bold text-slate-800">Admin Tristar</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Quản trị viên</p>
                            </div>
                            <div className="p-2">
                                <button
                                    onClick={() => {
                                        navigate('/settings/account');
                                        setShowProfile(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50 rounded-lg transition-all"
                                >
                                    <User size={18} />
                                    Cài đặt tài khoản
                                </button>
                                <button
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50 rounded-lg transition-all"
                                >
                                    <Settings size={18} />
                                    Tùy chỉnh hệ thống
                                </button>
                            </div>
                            <div className="p-2 border-t border-slate-100 bg-slate-50/30">
                                <button
                                    onClick={() => {
                                        navigate('/login');
                                        setShowProfile(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                >
                                    <LogOut size={18} />
                                    Đăng xuất
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
