import { useState, useRef } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import {
    Plus,
    Sparkles,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    CheckCircle2,
    Calendar as CalendarIcon,
    Trash2,
    Copy,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    format,
    startOfWeek,
    endOfWeek,
    addWeeks,
    subWeeks,
    getWeek,
    parseISO,
} from 'date-fns';
import { vi } from 'date-fns/locale';
// import { DatePicker } from 'antd';


const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
const mealTypes = ['Món chính', 'Món phụ', 'Rau/Canh', 'Tráng miệng'];

const MenuPlanning = () => {
    const [loading, setLoading] = useState(false);
    const [dataGenerated, setDataGenerated] = useState(false);
    const [costTarget, setCostTarget] = useState(25000);
    const [costRatio, setCostRatio] = useState(70);
    const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

    // Date & Week State
    const [selectedDate, setSelectedDate] = useState(new Date());
    const dateInputRef = useRef(null);

    const startOfSelectedWeek = startOfWeek(selectedDate, { weekStartsOn: 1 });
    const endOfSelectedWeek = endOfWeek(selectedDate, { weekStartsOn: 1 });

    const getWeekRangeString = () => {
        const weekNum = getWeek(selectedDate, { weekStartsOn: 1 });
        const startStr = format(startOfSelectedWeek, 'dd/MM');
        const endStr = format(endOfSelectedWeek, 'dd/MM/yyyy');
        return `Tuần ${weekNum.toString().padStart(2, '0')} (${startStr} - ${endStr})`;
    };

    const handlePrevWeek = () => {
        setSelectedDate(prev => subWeeks(prev, 1));
    };

    const handleNextWeek = () => {
        setSelectedDate(prev => addWeeks(prev, 1));
    };

    const handleDateChange = (e) => {
        // if (e.target.value) {
        //     setSelectedDate(parseISO(e.target.value));
        // }

        const date = new Date(e.target.value);
        if (!isNaN(date)) {
            // Ép buộc Thứ 2 là đầu tuần và Chủ nhật là cuối tuần trên cùng 1 hàng logic
            const start = startOfWeek(date, { weekStartsOn: 1 });
            setSelectedDate(start);
        }
    };

    const budgetCap = (costTarget * costRatio) / 100;

    const [menuData, setMenuData] = useState({});

    const generateAI = () => {
        setLoading(true);
        // Simulate AI processing
        setTimeout(() => {
            const mockData = {};
            days.forEach(day => {
                mockData[day] = [
                    { type: 'Món chính', name: 'Thịt kho trứng', cost: 12000 },
                    { type: 'Món chính', name: 'Cá sốt bơ tỏi', cost: 15000 },
                    { type: 'Món phụ', name: 'Đậu phụ sốt cà chua', cost: 5000 },
                    { type: 'Rau/Canh', name: 'Rau muống xào tỏi', cost: 3000 },
                    { type: 'Tráng miệng', name: 'Dưa hấu', cost: 2000 },
                ];
            });
            setMenuData(mockData);
            setDataGenerated(true);
            setLoading(false);
        }, 2000);
    };

    const calculateDayCost = (dayItems) => {
        if (!dayItems) return 0;
        return dayItems.reduce((sum, item) => sum + item.cost, 0);
    };

    return (
        <div className="space-y-6">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Lập kế hoạch thực đơn</h1>
                    <p className="text-slate-500 text-sm">{getWeekRangeString()}</p>
                </div>
                <div className="flex items-center gap-2">
                    {/* <input
                        type="week"
                        ref={dateInputRef}
                        onChange={handleDateChange}
                        className="absolute top-full left-0 mt-1 opacity-0 w-0 h-0 overflow-hidden"
                    /> */}



                    <GradientButton variant="secondary" className="px-3" onClick={handlePrevWeek}>
                        <ChevronLeft size={18} />
                    </GradientButton>
                    <GradientButton
                        variant="secondary"
                        className="px-4 gap-2 relative"
                        onClick={() => dateInputRef.current?.showPicker ? dateInputRef.current.showPicker() : dateInputRef.current?.click()}
                    >
                        {/* <CalendarIcon size={18} />
                        <span className="capitalize">tuần {format(selectedDate, 'MMMM, yyyy', { locale: vi })}</span> */}


                        <CalendarIcon size={18} />
                        <span className="capitalize">
                            {/* Hiển thị: Tuần 07 (09/02 - 15/02) */}
                            {getWeekRangeString()}
                        </span>

                        <input
                            type="date" // Dùng type="date" thay vì "week" để dễ kiểm soát ngày
                            ref={dateInputRef}
                            onChange={handleDateChange}
                            className="shadow-lg absolute top-0 left-7 opacity-0 w-10 h-full"
                        />

                    </GradientButton>
                    <GradientButton variant="secondary" className="px-3" onClick={handleNextWeek}>
                        <ChevronRight size={18} />
                    </GradientButton>
                    <GradientButton onClick={generateAI} variant="primary" className="ml-2">
                        <Plus size={18} />
                        <span>Tạo kế hoạch mới</span>
                    </GradientButton>
                </div>
            </div>

            {/* Configuration Section */}
            <ProCard>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Chọn Bếp</label>
                        <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none">
                            <option>Bếp Ăn Nhà Máy A</option>
                            <option>Bếp Ăn Nhà Máy B</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Giá bán suất ăn</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={costTarget}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setCostTarget(val === "" ? "" : Number(val))
                                }}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 pr-8 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                placeholder="25,000"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">đ</span>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">% Cost định mức</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={costRatio}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setCostRatio(val === "" ? "" : Number(val))
                                }}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 pr-8 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                placeholder="70"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">%</span>
                        </div>
                    </div>
                    <div className="flex flex-col justify-end">
                        <div className="bg-primary/5 border border-primary/10 rounded-lg px-4 py-2 flex justify-between items-center">
                            <span className="text-xs text-primary font-medium">Cost mục tiêu:</span>
                            <span className="text-sm font-bold text-primary">{budgetCap.toLocaleString()} đ</span>
                        </div>
                    </div>
                </div>
            </ProCard>

            {/* AI Action */}
            {!dataGenerated && !loading && (
                <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl bg-white space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Sparkles size={32} />
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-slate-800">Chưa có dữ liệu thực đơn tuần này</h3>
                        <p className="text-slate-500 text-sm max-w-sm mx-auto">Sử dụng AI để tự động tạo thực đơn dựa trên cơ cấu và ngân sách đã thiết lập.</p>
                    </div>
                    <GradientButton onClick={generateAI} className="mt-2 h-11 px-8">
                        <Sparkles size={18} />
                        <span>Tạo thực đơn bằng AI</span>
                    </GradientButton>
                </div>
            )}

            {loading && (
                <div className="py-20 flex flex-col items-center justify-center space-y-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <div className="relative w-12 h-12">
                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <div className="text-center">
                        <p className="text-slate-800 font-medium font-display italic">AI đang nhặt món tối ưu cost...</p>
                        <p className="text-slate-400 text-xs mt-1">Vui lòng đợi trong giây lát</p>
                    </div>
                </div>
            )}

            {/* Grid Menu */}
            {dataGenerated && !loading && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-800">Lịch tuần</h2>
                        <div className="flex items-center gap-2">
                            <GradientButton variant="outline" className="text-sm">
                                <Copy size={16} />
                                <span>Sao chép tuần trước</span>
                            </GradientButton>
                            <GradientButton variant="primary" className="text-sm">
                                <span>Lưu & Gửi duyệt</span>
                            </GradientButton>
                        </div>
                    </div>

                    {/* Menu Summary Accordion */}
                    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mb-2">
                        <div
                            className="p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors group"
                            onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-6 flex-1">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tên Bếp</p>
                                    <p className="text-sm font-bold text-slate-800">Bếp Ăn Nhà Máy A</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-100 pl-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tuần</p>
                                    <p className="text-sm font-bold text-slate-800">Tuần {getWeek(selectedDate, { weekStartsOn: 1 }).toString().padStart(2, '0')}/{format(selectedDate, 'yyyy')}</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-100 pl-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Giá bán</p>
                                    <p className="text-sm font-bold text-slate-800">{costTarget?.toLocaleString()} đ</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-100 pl-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cost định mức</p>
                                    <p className="text-sm font-bold text-slate-800">{costRatio}%</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-100 pl-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ngày cập nhật</p>
                                    <p className="text-sm font-bold text-slate-800">{format(new Date(), 'dd/MM/yyyy')}</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-100 pl-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Trạng thái</p>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                                        <span className="text-xs font-bold text-primary uppercase tracking-tight">Đang soạn thảo</span>
                                    </div>
                                </div>
                                <div className="text-slate-400 group-hover:text-primary transition-colors">
                                    {isDetailsExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </div>
                            </div>
                        </div>

                        {/* Dropdown Content - List of dishes summary */}
                        {isDetailsExpanded && (
                            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 mx-2">
                                {days.map((day) => {
                                    const dayCost = calculateDayCost(menuData[day]);
                                    const isOverBudget = dayCost > budgetCap;

                                    return (
                                        <div key={day} className="flex flex-col h-full min-w-0">
                                            <div className={cn(
                                                "p-3 rounded-t-xl border-t border-x font-display font-bold text-sm flex justify-between items-center",
                                                isOverBudget ? "bg-green-50 border-green-200 text-green-700" : "bg-primary/5 border-primary/10 text-primary"
                                            )}>
                                                <span>{day}</span>
                                                {isOverBudget ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
                                            </div>
                                            <div className="p-1.5 border-x border-green-200 bg-white space-y-2 flex-1 min-h-[400px]">
                                                {menuData[day]?.map((item, idx) => (
                                                    <div key={idx} className="p-2 rounded-lg border border-slate-100 hover:border-primary/30 transition-colors group cursor-pointer relative bg-slate-50/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer relative bg-slate-50/50 overflow-hidden">
                                                        <div className="flex justify-between items-start gap-1">
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter shrink-0">{item.type}</span>
                                                            <span className="text-[10px] font-medium text-slate-600">{item.cost.toLocaleString()}đ</span>
                                                        </div>
                                                        <p className="text-xs font-medium text-slate-800 mt-0.5 line-clamp-2">{item.name}</p>
                                                        {/* Nút Xóa món - Trôi từ phải vào, chiếm 1/3 */}
                                                        <div
                                                            className={cn(
                                                                "absolute top-0 right-[-2px] h-full w-1/3 bg-[#229146] text-white",
                                                                "flex flex-col items-center justify-center gap-1",
                                                                "translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"
                                                            )}
                                                            onClick={(e) => {
                                                                e.stopPropagation(); // Ngăn sự kiện click vào thẻ món ăn
                                                                // Hàm xóa món ở đây

                                                            }}
                                                        >
                                                            <Trash2 size={16} />
                                                            <span className="text-[8px] font-bold uppercase tracking-tight">Xóa</span>
                                                        </div>
                                                    </div>
                                                ))}
                                                <button className="w-full py-2 border-2 border-dashed border-slate-100 rounded-lg text-slate-400 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all flex items-center justify-center gap-1 group">
                                                    <Plus size={14} className="group-hover:scale-110 transition-transform" />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">Thêm món</span>
                                                </button>
                                            </div>
                                            <div className={cn(
                                                "p-3 rounded-b-xl border-b border-x text-xs font-bold flex justify-between",
                                                isOverBudget ? "bg-green-50 border-green-200 text-green-600" : "bg-primary/5 border-primary/10 text-primary"
                                            )}>
                                                <span>TỔNG:</span>
                                                <span>{dayCost.toLocaleString()} đ</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};


export default MenuPlanning;