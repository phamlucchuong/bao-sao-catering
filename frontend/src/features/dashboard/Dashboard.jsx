import { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import StatCard from '@/components/ui/StatCard';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/useToast';
import {
    Users,
    Utensils,
    ChefHat,
    NotepadText,
    DollarSign,
    ArrowUpRight,
    Activity,
    EllipsisVertical
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { cn } from '@/lib/utils';
const chartData = {
    week: [
        { name: 'Thứ 2', revenue: 4500, cost: 3300, profit: 1200 },
        { name: 'Thứ 3', revenue: 5200, cost: 3700, profit: 1500 },
        { name: 'Thứ 4', revenue: 4800, cost: 3700, profit: 1100 },
        { name: 'Thứ 5', revenue: 6100, cost: 4000, profit: 2100 },
        { name: 'Thứ 6', revenue: 5500, cost: 3700, profit: 1800 },
        { name: 'Thứ 7', revenue: 6700, cost: 4200, profit: 2500 },
        { name: 'Chủ Nhật', revenue: 7200, cost: 4100, profit: 3100 },
    ],
    month: [
        { name: 'Ngày 1', revenue: 33425, cost: 24774, profit: 8651 },
        { name: 'Ngày 2', revenue: 32668, cost: 23914, profit: 8754 },
        { name: 'Ngày 3', revenue: 29556, cost: 20103, profit: 9453 },
        { name: 'Ngày 4', revenue: 23562, cost: 16466, profit: 7096 },
        { name: 'Ngày 5', revenue: 20777, cost: 16921, profit: 3856 },
        { name: 'Ngày 6', revenue: 46832, cost: 33017, profit: 13815 },
        { name: 'Ngày 7', revenue: 31328, cost: 26232, profit: 5096 },
        { name: 'Ngày 8', revenue: 30541, cost: 22286, profit: 8255 },
        { name: 'Ngày 9', revenue: 29321, cost: 22043, profit: 7278 },
        { name: 'Ngày 10', revenue: 40943, cost: 30845, profit: 10098 },
        { name: 'Ngày 11', revenue: 25393, cost: 16934, profit: 8459 },
        { name: 'Ngày 12', revenue: 27416, cost: 22085, profit: 5331 },
        { name: 'Ngày 13', revenue: 52256, cost: 37625, profit: 14631 },
        { name: 'Ngày 14', revenue: 50686, cost: 39248, profit: 11438 },
        { name: 'Ngày 15', revenue: 33549, cost: 26779, profit: 6770 },
        { name: 'Ngày 16', revenue: 44430, cost: 37476, profit: 6954 },
        { name: 'Ngày 17', revenue: 26332, cost: 20549, profit: 5783 },
        { name: 'Ngày 18', revenue: 45145, cost: 37653, profit: 7492 },
        { name: 'Ngày 19', revenue: 42751, cost: 28004, profit: 14747 },
        { name: 'Ngày 20', revenue: 54133, cost: 38733, profit: 15400 },
        { name: 'Ngày 21', revenue: 50535, cost: 36302, profit: 14233 },
        { name: 'Ngày 22', revenue: 42712, cost: 31726, profit: 10986 },
        { name: 'Ngày 23', revenue: 33114, cost: 27077, profit: 6037 },
        { name: 'Ngày 24', revenue: 33556, cost: 21952, profit: 11604 },
        { name: 'Ngày 25', revenue: 31063, cost: 25114, profit: 5949 },
        { name: 'Ngày 26', revenue: 41846, cost: 28660, profit: 13186 },
        { name: 'Ngày 27', revenue: 53827, cost: 39362, profit: 14465 },
        { name: 'Ngày 28', revenue: 56887, cost: 44731, profit: 12156 },
        { name: 'Ngày 29', revenue: 35281, cost: 29271, profit: 6010 },
        { name: 'Ngày 30', revenue: 44254, cost: 30503, profit: 13751 },
        { name: 'Ngày 31', revenue: 45329, cost: 38518, profit: 6811 },
    ],
    year: [
        { name: 'T1', revenue: 145000, cost: 113000, profit: 32000 },
        { name: 'T2', revenue: 152000, cost: 107000, profit: 45000 },
        { name: 'T3', revenue: 148000, cost: 107000, profit: 41000 },
        { name: 'T4', revenue: 161000, cost: 110000, profit: 51000 },
        { name: 'T5', revenue: 155000, cost: 107000, profit: 48000 },
        { name: 'T6', revenue: 177000, cost: 117500, profit: 59500 },
        { name: 'T7', revenue: 182000, cost: 120000, profit: 62000 },
        { name: 'T8', revenue: 195000, cost: 124000, profit: 71000 },
        { name: 'T9', revenue: 188000, cost: 123000, profit: 65000 },
        { name: 'T10', revenue: 205000, cost: 124000, profit: 81000 },
        { name: 'T11', revenue: 215000, cost: 127000, profit: 88000 },
        { name: 'T12', revenue: 235000, cost: 137000, profit: 98000 },
    ]
};

const Dashboard = () => {
    const [timeRange, setTimeRange] = useState('week'); // week, month, year
    const [metric, setMetric] = useState('revenue'); // revenue, profit
    const navigate = useNavigate();
    const { toast } = useToast();

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold text-slate-800">Tổng quan</h1>
                    <p className="text-slate-500 text-sm">Chào mừng bạn trở lại, đây là tóm tắt hệ thống hôm nay.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Tổng số món ăn"
                    value="8,000"
                    icon={Utensils}
                    color="bg-blue-500/10"
                    iconColor="text-blue-500"
                    percentage="10%" direction={true}
                    onClick={() => navigate('/dishes')}
                />
                <StatCard
                    title="Thực đơn hoạt động"
                    value="21"
                    icon={NotepadText}
                    color="bg-primary/10"
                    iconColor="text-primary"
                    percentage="10%" direction={true}
                    onClick={() => navigate('/menu-planning')}
                />
                <StatCard
                    title="Số bếp quản lý"
                    value="12"
                    icon={ChefHat}
                    color="bg-amber-500/10"
                    iconColor="text-amber-500"
                    percentage="10%" direction={false}
                    onClick={() => navigate('/kitchens')}
                />
                <StatCard
                    title="Người dùng"
                    value="24"
                    icon={Users}
                    color="bg-indigo-500/10"
                    iconColor="text-indigo-500"
                    percentage="10%" direction={false}
                    onClick={() => navigate('/users')}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                    <ProCard>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div>
                                <h3 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-tight text-sm">
                                    <DollarSign size={16} className="text-primary" />
                                    Theo dõi lợi nhuận
                                </h3>
                                <p className="text-xs text-slate-500 mt-1">Phân tích mức độ tăng trưởng doanh thu theo thời gian</p>
                            </div>

                            <div className='flex'>
                                <div className="flex items-center gap-2 p-1 bg-slate-50 rounded-xl border border-slate-100">
                                    <button
                                        onClick={() => setTimeRange('week')}
                                        className={cn(
                                            "px-3 py-1.5 text-xs font-bold rounded-lg transition-all",
                                            timeRange === 'week' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
                                        )}
                                    >
                                        Tuần
                                    </button>
                                    <button
                                        onClick={() => setTimeRange('month')}
                                        className={cn(
                                            "px-3 py-1.5 text-xs font-bold rounded-lg transition-all",
                                            timeRange === 'month' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
                                        )}
                                    >
                                        Tháng
                                    </button>
                                    <button
                                        onClick={() => setTimeRange('year')}
                                        className={cn(
                                            "px-3 py-1.5 text-xs font-bold rounded-lg transition-all",
                                            timeRange === 'year' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
                                        )}
                                    >
                                        Năm
                                    </button>
                                </div>
                                <button
                                    onClick={() => navigate("/revenue-tracking")}
                                    className={cn(
                                        "px-3 py-1.5 text-xs font-bold rounded-lg transition-all",
                                        "text-slate-400 hover:text-slate-600"
                                    )}
                                    title="Xem chi tiết"
                                >
                                    <EllipsisVertical />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 mb-8">
                            <button
                                onClick={() => setMetric('revenue')}
                                className={cn(
                                    "flex flex-col p-4 rounded-2xl border transition-all flex-1 text-left group",
                                    metric === 'revenue'
                                        ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10"
                                        : "bg-white border-slate-100 hover:border-slate-200"
                                )}
                            >
                                <span className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                                    <div className={cn("w-2 h-2 rounded-full", metric === 'revenue' ? "bg-primary" : "bg-slate-300")} />
                                    Tổng doanh thu
                                </span>
                                <div className="flex items-end justify-between">
                                    <span className={cn("text-lg font-bold transition-colors", metric === 'revenue' ? "text-primary" : "text-slate-600")}>854.2M</span>
                                    <ArrowUpRight size={16} className={cn("transition-colors", metric === 'revenue' ? "text-primary" : "text-slate-300")} />
                                </div>
                            </button>

                            <button
                                onClick={() => setMetric('profit')}
                                className={cn(
                                    "flex flex-col p-4 rounded-2xl border transition-all flex-1 text-left group",
                                    metric === 'profit'
                                        ? "bg-primary/5 border-primary/20 ring-1 ring-primary/10"
                                        : "bg-white border-slate-100 hover:border-slate-200"
                                )}
                            >
                                <span className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1">
                                    <div className={cn("w-2 h-2 rounded-full", metric === 'profit' ? "bg-primary" : "bg-slate-300")} />
                                    Lợi nhuận ròng
                                </span>
                                <div className="flex items-end justify-between">
                                    <span className={cn("text-lg font-bold transition-colors", metric === 'profit' ? "text-primary" : "text-slate-600")}>142.8M</span>
                                    <ArrowUpRight size={16} className={cn("transition-colors", metric === 'profit' ? "text-primary" : "text-slate-300")} />
                                </div>
                            </button>
                        </div>

                        {/* <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData[timeRange]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f51b0bff" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#f51b0bff" stopOpacity={0} />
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
                                        domain={['dataMin - 1000', 'auto']}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            borderRadius: '12px',
                                            border: 'none',
                                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                                            padding: '12px'
                                        }}
                                    />

                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        name="Doanh thu"
                                        stroke="#10b981"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                    />

                                    <Area
                                        type="monotone"
                                        dataKey="profit"
                                        name="Lợi nhuận"
                                        stroke="#f59e0b"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorProfit)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div> */}

                        <div className="h-[300px] w-full">

                            <ResponsiveContainer width="100%" height="100%">

                                <AreaChart data={chartData[timeRange]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>

                                    <defs>

                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">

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

                                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',

                                            padding: '12px'

                                        }}

                                        itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#1e293b' }}

                                        labelStyle={{ fontSize: '10px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 'bold' }}

                                    />

                                    <Area

                                        type="monotone"

                                        dataKey={metric}

                                        stroke="#229146"

                                        strokeWidth={3}

                                        fillOpacity={1}

                                        fill="url(#colorValue)"

                                        animationDuration={1500}

                                    />

                                </AreaChart>

                            </ResponsiveContainer>

                        </div>
                    </ProCard>
                </div>

                <ProCard title="Hoạt động gần đây">
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-3 items-start pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                                <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                                    <Activity size={18} className="text-slate-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-800">Admin đã duyệt thực đơn</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Yêu cầu từ Bếp A • 10 phút trước</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => navigate('/history')} className="w-full mt-6 py-2.5 text-xs font-bold text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-all">
                        Xem tất cả hoạt động
                    </button>
                </ProCard>
            </div>
        </div>
    );
};

export default Dashboard;
