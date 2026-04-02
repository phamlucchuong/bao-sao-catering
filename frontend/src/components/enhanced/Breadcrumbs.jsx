import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const routeMap = {
    '': 'Trang chủ',
    'menu-planning': 'Kế hoạch thực đơn',
    'kitchens': 'Quản lý bếp',
    'dishes': 'Danh mục món ăn',
    'ingredients': 'Kiểm soát nguyên liệu',
    'users': 'Người dùng',
    'settings': 'Tùy chỉnh cơ cấu',
    'meal-structure': 'Cơ cấu suất ăn',
    'shift-window': 'Cửa phát/Ca phát',
    'constraints': 'Ràng buộc & Quy tắc',
    'revenue-tracking': 'Quản lý Doanh thu',
    'history': 'Lịch sử hoạt động',
    'classification': 'Cơ cấu phân loại & Khác',
};

export const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <nav className="flex items-center gap-2 text-xs font-medium mb-4 animate-fade-in">
            <Link
                to="/"
                className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-colors"
            >
                <Home size={14} />
                <span>Trang chủ</span>
            </Link>

            {pathnames.length > 0 && (
                <ChevronRight size={12} className="text-slate-300" />
            )}

            {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const label = routeMap[value] || value;

                return (
                    <React.Fragment key={to}>
                        {last ? (
                            <span className="text-primary font-bold">{label}</span>
                        ) : (
                            <>
                                <Link
                                    to={to}
                                    className="text-slate-400 hover:text-primary transition-colors"
                                >
                                    {label}
                                </Link>
                                <ChevronRight size={12} className="text-slate-300" />
                            </>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};
