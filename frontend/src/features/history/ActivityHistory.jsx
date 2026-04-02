import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import StatCard from '@/components/ui/StatCard';
import {
    Search,
    ChevronUp,
    Activity,
    Plus,
    Edit2,
    Trash2,
    LogIn,
    CheckCircle2,
    AlertTriangle,
    Shield,
    Download,
    Clock,
    Users,
    UtensilsCrossed,
    ChefHat,
    BookOpen,
    Settings,
    HandCoins,
    ShoppingBasket,
    Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';

// ── Mock Data ──────────────────────────────────────────────────

const activityLog = [
    // Hôm nay - 11/02/2026
    { id: 1, timestamp: '2026-02-11T14:30:00', user: 'Admin', action: 'approve', module: 'menu', description: 'Duyệt thực đơn tuần 07/2026 cho Nhà máy A', severity: 'success', details: { target: 'Thực đơn tuần 10-16/02/2026', kitchen: 'Nhà máy A', note: 'Đã duyệt toàn bộ 7 ngày' } },
    { id: 2, timestamp: '2026-02-11T13:15:00', user: 'Nguyễn Văn A', action: 'edit', module: 'kitchen', description: 'Cập nhật thông tin Bếp Ăn Nhà Máy B', severity: 'info', details: { target: 'Bếp Ăn Nhà Máy B', changes: 'Sức chứa: 1500 → 1800, SĐT: 0907654321 → 0907654322' } },
    { id: 3, timestamp: '2026-02-11T11:00:00', user: 'Hệ thống', action: 'warning', module: 'ingredient', description: 'Cảnh báo: Tồn kho Thịt heo nạc dăm thấp hơn mức an toàn', severity: 'warning', details: { target: 'Thịt heo nạc dăm', currentStock: '12 kg', safetyLevel: '50 kg' } },
    { id: 4, timestamp: '2026-02-11T10:45:00', user: 'Trần Thị B', action: 'add', module: 'dish', description: 'Thêm món ăn mới: Canh bí đỏ nấu tôm', severity: 'info', details: { target: 'Canh bí đỏ nấu tôm', cost: '4.500đ', category: 'Rau/Canh' } },
    { id: 5, timestamp: '2026-02-11T09:20:00', user: 'Admin', action: 'login', module: 'auth', description: 'Đăng nhập hệ thống thành công', severity: 'neutral', details: { ip: '192.168.1.100', browser: 'Chrome 120', device: 'Desktop' } },
    { id: 6, timestamp: '2026-02-11T08:30:00', user: 'Lê Văn C', action: 'edit', module: 'settings', description: 'Cập nhật cấu trúc suất ăn Suất VIP 35k', severity: 'info', details: { target: 'Suất VIP 35k', changes: 'Cost định mức: 22.000đ → 24.500đ' } },

    // Hôm qua - 10/02/2026
    { id: 7, timestamp: '2026-02-10T17:45:00', user: 'Admin', action: 'delete', module: 'dish', description: 'Xóa món ăn: Mì xào hải sản (D006)', severity: 'danger', details: { target: 'Mì xào hải sản', reason: 'Ngưng phục vụ do giá nguyên liệu tăng cao' } },
    { id: 8, timestamp: '2026-02-10T16:30:00', user: 'Phạm Văn D', action: 'add', module: 'ingredient', description: 'Thêm nguyên liệu: Nấm hương khô', severity: 'info', details: { target: 'Nấm hương khô', unit: 'kg', price: '180.000đ/kg' } },
    { id: 9, timestamp: '2026-02-10T14:00:00', user: 'Admin', action: 'edit', module: 'user', description: 'Cập nhật quyền: Phạm Văn D → Bếp trưởng', severity: 'info', details: { target: 'Phạm Văn D', oldRole: 'Nhân viên bếp', newRole: 'Bếp trưởng' } },
    { id: 10, timestamp: '2026-02-10T11:30:00', user: 'Hệ thống', action: 'warning', module: 'revenue', description: 'Doanh thu Nhà máy C giảm 15% so với tuần trước', severity: 'warning', details: { target: 'Nhà máy C', thisWeek: '42.500.000đ', lastWeek: '50.000.000đ' } },
    { id: 11, timestamp: '2026-02-10T09:00:00', user: 'Nguyễn Văn A', action: 'login', module: 'auth', description: 'Đăng nhập hệ thống thành công', severity: 'neutral', details: { ip: '192.168.1.105', browser: 'Firefox 121', device: 'Desktop' } },

    // 09/02/2026
    { id: 12, timestamp: '2026-02-09T15:20:00', user: 'Trần Thị B', action: 'edit', module: 'menu', description: 'Thay đổi món Thứ 4 trong thực đơn tuần 06', severity: 'info', details: { target: 'Thực đơn Thứ 4', oldDish: 'Cá kho tộ', newDish: 'Cá điêu hồng chiên giòn' } },
    { id: 13, timestamp: '2026-02-09T13:00:00', user: 'Admin', action: 'approve', module: 'user', description: 'Duyệt tài khoản mới: Võ Minh K', severity: 'success', details: { target: 'Võ Minh K', role: 'Nhân viên bếp', kitchen: 'Nhà máy C' } },
    { id: 14, timestamp: '2026-02-09T10:10:00', user: 'Lê Văn C', action: 'add', module: 'kitchen', description: 'Thêm bếp mới: Bếp Ăn Nhà Máy D', severity: 'info', details: { target: 'Bếp Ăn Nhà Máy D', address: 'KCN Long Thành, Đồng Nai', capacity: '1200 suất' } },
    { id: 15, timestamp: '2026-02-09T08:45:00', user: 'Hệ thống', action: 'warning', module: 'ingredient', description: 'Giá Trứng gà ta biến động tăng 8% trong 7 ngày', severity: 'warning', details: { target: 'Trứng gà ta', oldPrice: '3.200đ/quả', newPrice: '3.500đ/quả' } },
];

const modules = [
    { value: 'all', label: 'Tất cả module' },
    { value: 'menu', label: 'Kế hoạch thực đơn' },
    { value: 'kitchen', label: 'Quản lý bếp' },
    { value: 'dish', label: 'Món ăn' },
    { value: 'ingredient', label: 'Nguyên liệu' },
    { value: 'user', label: 'Người dùng' },
    { value: 'settings', label: 'Cài đặt' },
    { value: 'revenue', label: 'Doanh thu' },
    { value: 'auth', label: 'Xác thực' },
];

const actions = [
    { value: 'all', label: 'Tất cả hành động' },
    { value: 'add', label: 'Thêm mới' },
    { value: 'edit', label: 'Chỉnh sửa' },
    { value: 'delete', label: 'Xóa' },
    { value: 'approve', label: 'Duyệt' },
    { value: 'login', label: 'Đăng nhập' },
    { value: 'warning', label: 'Cảnh báo' },
];

// ── Helpers ────────────────────────────────────────────────────

const severityConfig = {
    success: { color: 'bg-emerald-500', ring: 'ring-emerald-100', text: 'text-emerald-600', bg: 'bg-emerald-50' },
    info: { color: 'bg-blue-500', ring: 'ring-blue-100', text: 'text-blue-600', bg: 'bg-blue-50' },
    warning: { color: 'bg-amber-500', ring: 'ring-amber-100', text: 'text-amber-600', bg: 'bg-amber-50' },
    danger: { color: 'bg-red-500', ring: 'ring-red-100', text: 'text-red-600', bg: 'bg-red-50' },
    neutral: { color: 'bg-slate-400', ring: 'ring-slate-100', text: 'text-slate-500', bg: 'bg-slate-50' },
};

const actionIcons = {
    add: Plus,
    edit: Edit2,
    delete: Trash2,
    approve: CheckCircle2,
    login: LogIn,
    warning: AlertTriangle,
};

const moduleIcons = {
    menu: UtensilsCrossed,
    kitchen: ChefHat,
    dish: BookOpen,
    ingredient: ShoppingBasket,
    user: Users,
    settings: Settings,
    revenue: HandCoins,
    auth: Shield,
};

const actionLabels = { add: 'Thêm', edit: 'Sửa', delete: 'Xóa', approve: 'Duyệt', login: 'Đăng nhập', warning: 'Cảnh báo' };
const moduleLabels = { menu: 'Menu', kitchen: 'Bếp', dish: 'Món ăn', ingredient: 'Nguyên liệu', user: 'Người dùng', settings: 'Cài đặt', revenue: 'Doanh thu', auth: 'Xác thực' };

function formatTime(isoString) {
    const date = new Date(isoString);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(isoString) {
    const date = new Date(isoString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Hôm nay';
    if (date.toDateString() === yesterday.toDateString()) return 'Hôm qua';
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function groupByDate(logs) {
    const groups = {};
    logs.forEach(log => {
        const key = new Date(log.timestamp).toDateString();
        if (!groups[key]) groups[key] = { label: formatDate(log.timestamp), items: [] };
        groups[key].items.push(log);
    });
    return Object.values(groups);
}

// ── Component ──────────────────────────────────────────────────

const ActivityHistory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [moduleFilter, setModuleFilter] = useState('all');
    const [actionFilter, setActionFilter] = useState('all');
    const [expandedId, setExpandedId] = useState(null);
    const [visibleCount, setVisibleCount] = useState(10);

    const filtered = activityLog.filter(log => {
        const matchSearch = log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.user.toLowerCase().includes(searchQuery.toLowerCase());
        const matchModule = moduleFilter === 'all' || log.module === moduleFilter;
        const matchAction = actionFilter === 'all' || log.action === actionFilter;
        return matchSearch && matchModule && matchAction;
    });

    const visible = filtered.slice(0, visibleCount);
    const grouped = groupByDate(visible);

    const todayCount = activityLog.filter(l => new Date(l.timestamp).toDateString() === new Date().toDateString()).length;
    const warningCount = activityLog.filter(l => l.severity === 'warning').length;
    const uniqueUsers = new Set(activityLog.filter(l => l.user !== 'Hệ thống' && new Date(l.timestamp).toDateString() === new Date().toDateString()).map(l => l.user)).size;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Lịch sử hoạt động</h1>
                    <p className="text-slate-500 text-sm">Theo dõi tất cả các thao tác và sự kiện trên hệ thống</p>
                </div>
                <GradientButton variant="secondary" className="gap-2 self-start">
                    <Download size={16} />
                    <span>Xuất dữ liệu</span>
                </GradientButton>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Tổng hoạt động" value={activityLog.length.toString()} icon={Activity} color="bg-blue-500/10" iconColor="text-blue-500" />
                <StatCard title="Hôm nay" value={todayCount.toString()} icon={Clock} color="bg-primary/10" iconColor="text-primary" percentage="12%" direction={true} />
                <StatCard title="Cảnh báo" value={warningCount.toString()} icon={AlertTriangle} color="bg-amber-500/10" iconColor="text-amber-500" />
                <StatCard title="User hoạt động" value={uniqueUsers.toString()} icon={Users} color="bg-violet-500/10" iconColor="text-violet-500" />
            </div>

            {/* Filters */}
            <ProCard className="!p-4">
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm hoạt động, người dùng..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                    </div>
                    <select
                        value={moduleFilter}
                        onChange={(e) => setModuleFilter(e.target.value)}
                        className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer min-w-[180px]"
                    >
                        {modules.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                    <select
                        value={actionFilter}
                        onChange={(e) => setActionFilter(e.target.value)}
                        className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer min-w-[180px]"
                    >
                        {actions.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
                    </select>
                </div>
            </ProCard>

            {/* Timeline */}
            <div className="space-y-6">
                {grouped.map((group, gi) => (
                    <div key={gi}>
                        {/* Date Separator */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-px flex-1 bg-slate-100" />
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">{group.label}</span>
                            <div className="h-px flex-1 bg-slate-100" />
                        </div>

                        {/* Items */}
                        <div className="space-y-3">
                            {group.items.map(log => {
                                const sev = severityConfig[log.severity];
                                const ActionIcon = actionIcons[log.action] || Activity;
                                const ModuleIcon = moduleIcons[log.module] || Activity;
                                const isExpanded = expandedId === log.id;

                                return (
                                    <div
                                        key={log.id}
                                        className={cn(
                                            "bg-white border rounded-2xl transition-all hover:shadow-md",
                                            isExpanded ? "border-primary/30 shadow-md" : "border-slate-100"
                                        )}
                                    >
                                        {/* Main Row */}
                                        <div className="flex items-center gap-4 p-4">
                                            {/* Severity Dot + Icon */}
                                            <div className={cn("relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0", sev.bg)}>
                                                <ActionIcon size={18} className={sev.text} />
                                                <div className={cn("absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white", sev.color)} />
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="text-sm font-bold text-slate-800 truncate">{log.description}</span>
                                                </div>
                                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                                                        <Clock size={11} />
                                                        {formatTime(log.timestamp)}
                                                    </span>
                                                    <span className="text-xs text-slate-400">•</span>
                                                    <span className="text-xs text-slate-500 font-medium">{log.user}</span>
                                                </div>
                                            </div>

                                            {/* Tags */}
                                            <div className="hidden sm:flex items-center gap-2 shrink-0">
                                                <span className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1", sev.bg, sev.text)}>
                                                    <ModuleIcon size={11} />
                                                    {moduleLabels[log.module]}
                                                </span>
                                                <span className="px-2.5 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                                                    {actionLabels[log.action]}
                                                </span>
                                            </div>

                                            {/* Expand Button */}
                                            <button
                                                onClick={() => setExpandedId(isExpanded ? null : log.id)}
                                                className={cn(
                                                    "p-2 rounded-lg transition-all shrink-0",
                                                    isExpanded ? "bg-primary/10 text-primary" : "text-slate-300 hover:text-primary hover:bg-primary/5"
                                                )}
                                            >
                                                {isExpanded ? <ChevronUp size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <div className="px-4 pb-4 pt-0">
                                                <div className="border-t border-dashed border-slate-100 pt-4 ml-14">
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                        {Object.entries(log.details).map(([key, value]) => (
                                                            <div key={key} className="bg-slate-50 rounded-xl p-3">
                                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                                                    {key === 'target' ? 'Đối tượng' :
                                                                        key === 'changes' ? 'Thay đổi' :
                                                                            key === 'kitchen' ? 'Bếp' :
                                                                                key === 'note' ? 'Ghi chú' :
                                                                                    key === 'reason' ? 'Lý do' :
                                                                                        key === 'cost' ? 'Giá vốn' :
                                                                                            key === 'category' ? 'Phân loại' :
                                                                                                key === 'unit' ? 'Đơn vị' :
                                                                                                    key === 'price' ? 'Giá' :
                                                                                                        key === 'ip' ? 'Địa chỉ IP' :
                                                                                                            key === 'browser' ? 'Trình duyệt' :
                                                                                                                key === 'device' ? 'Thiết bị' :
                                                                                                                    key === 'oldRole' ? 'Quyền cũ' :
                                                                                                                        key === 'newRole' ? 'Quyền mới' :
                                                                                                                            key === 'oldDish' ? 'Món cũ' :
                                                                                                                                key === 'newDish' ? 'Món mới' :
                                                                                                                                    key === 'currentStock' ? 'Tồn kho' :
                                                                                                                                        key === 'safetyLevel' ? 'Mức an toàn' :
                                                                                                                                            key === 'role' ? 'Vai trò' :
                                                                                                                                                key === 'address' ? 'Địa chỉ' :
                                                                                                                                                    key === 'capacity' ? 'Sức chứa' :
                                                                                                                                                        key === 'thisWeek' ? 'Tuần này' :
                                                                                                                                                            key === 'lastWeek' ? 'Tuần trước' :
                                                                                                                                                                key === 'oldPrice' ? 'Giá cũ' :
                                                                                                                                                                    key === 'newPrice' ? 'Giá mới' :
                                                                                                                                                                        key}
                                                                </p>
                                                                <p className="text-sm font-medium text-slate-700">{value}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More */}
            {visibleCount < filtered.length && (
                <button
                    onClick={() => setVisibleCount(prev => prev + 10)}
                    className="w-full py-3 text-sm font-bold text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-all"
                >
                    Xem thêm ({filtered.length - visibleCount} hoạt động còn lại)
                </button>
            )}

            {/* Empty State */}
            {filtered.length === 0 && (
                <div className="text-center py-16">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Activity size={32} className="text-slate-200" />
                    </div>
                    <p className="text-slate-400 font-medium">Không tìm thấy hoạt động nào</p>
                    <p className="text-slate-300 text-sm mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                </div>
            )}
        </div>
    );
};

export default ActivityHistory;
