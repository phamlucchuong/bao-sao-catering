import React from 'react';
import {
    LayoutDashboard,
    UtensilsCrossed,
    ChefHat,
    BookOpen,
    ShoppingBasket,
    Users,
    Settings,
    ChevronLeft,
    Menu,
    ChevronDown,
    ChevronUp,
    HandCoins,
    History
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
    { icon: LayoutDashboard, label: 'Tổng quan', path: '/' },
    { icon: UtensilsCrossed, label: 'Kế hoạch thực đơn', path: '/menu-planning' },
    { icon: ChefHat, label: 'Quản lý bếp', path: '/kitchens' },
    {
        icon: BookOpen,
        label: 'Danh mục thực phẩm',
        children: [
            { label: 'Nguyên liệu', path: '/ingredients' },
            { label: 'Danh mục món ăn', path: '/dishes' },
        ]
    },
    { icon: Users, label: 'Người dùng', path: '/users' },
    {
        icon: Settings,
        label: 'Tùy chỉnh cơ cấu',
        children: [
            { label: 'Cơ cấu suất ăn', path: '/settings/meal-structure' },
            { label: 'Cửa phát/Ca phát', path: '/settings/shift-window' },
            { label: 'Ràng buộc & Quy tắc', path: '/settings/constraints' },
            { label: 'Cơ cấu phân loại & Khác', path: '/settings/classification' },
        ]
    },
    { icon: HandCoins, label: 'Doanh số', path: '/revenue-tracking' },
    { icon: History, label: 'Lịch sử hoạt động', path: '/history' },
];

export const Sidebar = () => {
    const location = useLocation();
    const [collapsed, setCollapsed] = React.useState(false);
    const [openMenus, setOpenMenus] = React.useState(['Danh mục món ăn']);

    const toggleMenu = (label) => {
        setOpenMenus(prev =>
            prev.includes(label)
                ? prev.filter(item => item !== label)
                : [...prev, label]
        );
    };

    return (
        <aside
            className={cn(
                "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col h-screen sticky top-0",
                collapsed ? "w-20" : "w-64"
            )}
        >
            <div className="p-4 flex items-center justify-between border-b border-slate-100 h-16">
                {!collapsed && (
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shrink-0">
                            <UtensilsCrossed size={20} />
                        </div>
                        <span className="font-display font-bold text-lg text-slate-800 uppercase tracking-tighter">Ba Sao</span>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors mx-auto"
                >
                    {collapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar">
                {navItems.map((item) => {
                    const hasChildren = item.children && item.children.length > 0;
                    const isOpen = openMenus.includes(item.label);
                    const isParentActive = hasChildren && item.children.some(child => location.pathname === child.path);
                    const isActive = !hasChildren && location.pathname === item.path;

                    if (hasChildren) {
                        return (
                            <div key={item.label} className="space-y-1">
                                <button
                                    onClick={() => !collapsed && toggleMenu(item.label)}
                                    className={cn(
                                        "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                                        isParentActive ? "text-primary font-medium" : "text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon
                                            size={20}
                                            className={cn(
                                                "transition-colors",
                                                isParentActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600"
                                            )}
                                        />
                                        {!collapsed && <span>{item.label}</span>}
                                    </div>
                                    {!collapsed && (
                                        isOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />
                                    )}
                                    {collapsed && (
                                        <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                                            {item.label}
                                        </div>
                                    )}
                                </button>

                                {isOpen && !collapsed && (
                                    <div className="ml-9 space-y-1 border-l border-slate-100 pl-2 animate-fade-in">
                                        {item.children.map((child) => {
                                            const isChildActive = location.pathname === child.path;
                                            return (
                                                <Link
                                                    key={child.path}
                                                    to={child.path}
                                                    className={cn(
                                                        "block py-2 px-3 text-sm rounded-lg transition-all duration-200",
                                                        isChildActive
                                                            ? "text-primary font-bold bg-primary/5"
                                                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                                    )}
                                                >
                                                    {child.label}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                                isActive
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <item.icon
                                size={20}
                                className={cn(
                                    "transition-colors",
                                    isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600"
                                )}
                            />
                            {!collapsed && <span>{item.label}</span>}
                            {collapsed && (
                                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                                    {item.label}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <div className={cn(
                    "flex items-center gap-3 p-2 rounded-xl bg-slate-50",
                    collapsed ? "justify-center" : ""
                )}>
                    <div className="w-8 h-8 rounded-full bg-slate-300 shrink-0" />
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-slate-700 truncate">Admin User</p>
                            <p className="text-xs text-slate-500 truncate">admin@tristar.vn</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};
