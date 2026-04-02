import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import {
    ChevronDown,
    ChefHat,
    DollarSign,
    ArrowUpRight,
    Search,
    Phone,
    User,
    MapPin,
    Hash,
    EllipsisVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

const kitchens = ['Tất cả bếp', 'Nhà máy A', 'Nhà máy B', 'Nhà máy C', 'Nhà máy D'];

const revenueData = {
    'Tất cả bếp': [
        { name: 'T1', revenue: 1250 }, { name: 'T2', revenue: 1580 }, { name: 'T3', revenue: 1100 },
        { name: 'T4', revenue: 1890 }, { name: 'T5', revenue: 2300 }, { name: 'T6', revenue: 2100 },
        { name: 'T7', revenue: 2500 }, { name: 'T8', revenue: 2800 }, { name: 'T9', revenue: 2400 },
        { name: 'T10', revenue: 3100 }, { name: 'T11', revenue: 3400 }, { name: 'T12', revenue: 3800 },
    ],
    'Nhà máy A': [
        { name: 'T1', revenue: 450 }, { name: 'T2', revenue: 520 }, { name: 'T3', revenue: 480 },
        { name: 'T4', revenue: 610 }, { name: 'T5', revenue: 550 }, { name: 'T6', revenue: 670 },
        { name: 'T7', revenue: 720 }, { name: 'T8', revenue: 680 }, { name: 'T9', revenue: 750 },
        { name: 'T10', revenue: 820 }, { name: 'T11', revenue: 890 }, { name: 'T12', revenue: 950 },
    ],
    // Dummy data for others
};

const mealTypeData = [
    { name: 'Suất VIP', value: 35, color: '#10b981' },
    { name: 'Suất Thường', value: 45, color: '#3b82f6' },
    { name: 'Suất Công nhân', value: 15, color: '#f59e0b' },
    { name: 'Suất Khác', value: 5, color: '#6366f1' },
];

const topKitchens = [
    { id: 'K001', name: 'Nhà máy Samsung A1', address: 'KCN Yên Phong, Bắc Ninh', manager: 'Nguyễn Văn A', phone: '0987.654.321', revenue: 1250000000 },
    { id: 'K002', name: 'Nhà máy LG Display', address: 'KCN Tràng Duệ, Hải Phòng', manager: 'Trần Thị B', phone: '0912.345.678', revenue: 980000000 },
    { id: 'K003', name: 'Nhà máy Canon Quế Võ', address: 'KCN Quế Võ, Bắc Ninh', manager: 'Lê Văn C', phone: '0905.111.222', revenue: 850000000 },
    { id: 'K004', name: 'Nhà máy Honda VN', address: 'Phúc Thắng, Vĩnh Phúc', manager: 'Phạm Văn D', phone: '0888.999.000', revenue: 720000000 },
    { id: 'K005', name: 'Nhà máy VinFast', address: 'Khu kinh tế Đình Vũ, Hải Phòng', manager: 'Hoàng Văn E', phone: '0977.888.666', revenue: 650000000 },
];

const RevenueTracking = () => {
    const [selectedKitchen, setSelectedKitchen] = useState('Tất cả bếp');
    const [isKitchenMenuOpen, setIsKitchenMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const activeData = revenueData[selectedKitchen] || revenueData['Tất cả bếp'];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Quản lý Doanh thu</h1>
                    <p className="text-slate-500 text-sm">Phân tích hiệu quả kinh doanh và dòng tiền hệ thống</p>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setIsKitchenMenuOpen(!isKitchenMenuOpen)}
                        className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 rounded-xl hover:border-primary/50 transition-all shadow-sm min-w-[200px]"
                    >
                        <ChefHat size={18} className="text-primary" />
                        <span className="flex-1 text-left font-medium text-slate-700">{selectedKitchen}</span>
                        <ChevronDown size={16} className={cn("text-slate-400 transition-transform", isKitchenMenuOpen && "rotate-180")} />
                    </button>

                    {isKitchenMenuOpen && (
                        <div className="absolute top-full right-0 mt-2 w-full bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in">
                            {kitchens.map(k => (
                                <button
                                    key={k}
                                    onClick={() => {
                                        setSelectedKitchen(k);
                                        setIsKitchenMenuOpen(false);
                                    }}
                                    className="w-full px-4 py-3 text-left text-sm hover:bg-slate-50 transition-colors"
                                >
                                    <span className={cn(selectedKitchen === k ? "text-primary font-bold" : "text-slate-600")}>{k}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Trend Chart */}
                <div className="lg:col-span-2">
                    <ProCard>
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-tight text-sm">
                                    <DollarSign size={16} className="text-primary" />
                                    Xu hướng doanh thu
                                </h3>
                                <p className="text-xs text-slate-400">Dữ liệu doanh thu theo từng tháng trong năm</p>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">
                                <ArrowUpRight size={14} />
                                +12.5% so với năm trước
                            </div>
                        </div>

                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={activeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#229146" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#229146" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            borderRadius: '12px',
                                            border: 'none',
                                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                                            padding: '12px'
                                        }}
                                        itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#229146"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                        animationDuration={1500}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </ProCard>
                </div>

                {/* Meal Type Distribution */}
                <div>
                    <ProCard>
                        <div className="mb-8">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-tight text-sm">
                                <Activity size={16} className="text-primary" />
                                Cơ cấu doanh thu suất ăn
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">Phân bổ theo loại suất phục vụ</p>
                        </div>

                        <div className="h-[288px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={mealTypeData}
                                        innerRadius={80}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {mealTypeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => `${value}%`}
                                        contentStyle={{ fontSize: '13px', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-4">
                            {mealTypeData.map((item) => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{item.name}</span>
                                    <span className="text-[10px] font-bold text-slate-400">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </ProCard>
                </div>
            </div>

            {/* Top Kitchens table */}
            <ProCard>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-tight text-sm">
                            <Store size={16} className="text-primary" />
                            Xếp hạng doanh thu bếp ăn
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">Danh sách các bếp có hiệu suất cao nhất trên hệ thống</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Tìm bếp..."
                                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-primary/20 outline-none w-full sm:w-64"
                            />
                        </div>

                        <div onClick={() => navigate('/kitchens')} className='p-2 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors'>
                            <EllipsisVertical size={16} className="text-slate-400" />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-4">Thông tin bếp</th>
                                <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Địa chỉ</th>
                                <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quản lý</th>
                                <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right pr-4">Doanh thu</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {topKitchens.map((kitchen) => (
                                <tr key={kitchen.id} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 pl-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                                                {kitchen.id}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">{kitchen.name}</p>
                                                <p className="text-[10px] text-slate-400 font-medium">Mã bếp: {kitchen.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2 text-slate-500">
                                            <MapPin size={12} className="shrink-0" />
                                            <span className="text-xs font-medium truncate max-w-[200px]">{kitchen.address}</span>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-slate-700 font-bold text-xs">
                                                <User size={12} className="text-slate-400" />
                                                {kitchen.manager}
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-400 font-medium text-[10px]">
                                                <Phone size={10} />
                                                {kitchen.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 pr-4 text-right">
                                        <div className="inline-flex flex-col items-end">
                                            <span className="text-sm font-bold text-slate-800">
                                                {kitchen.revenue.toLocaleString()}đ
                                            </span>
                                            <div className="mt-1 w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${(kitchen.revenue / topKitchens[0].revenue) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ProCard>
        </div>
    );
};

// Simple icons for the table that aren't in the main import if needed
const Store = ({ size, className }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
        <path d="M2 7h20" />
        <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7" />
    </svg>
);

const Activity = ({ size, className }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
);

export default RevenueTracking;
