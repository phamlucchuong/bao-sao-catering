import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import { Modal } from '@/components/enhanced/Modal';
import {
    Search,
    Filter,
    Edit,
    Trash2,
    Eye,
    Plus,
    XCircle,
    RotateCcw,
    Activity,
    PowerOff,
    ChevronLeft,
    ChevronRight,
    ArrowRightLeft,
    CalendarRange,
    UtensilsCrossed,
    Tag,
    Hash,
    Timer,
    ToggleLeft,
    MessageSquare,
    PenLine,
    Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatCard from '@/components/ui/StatCard';

const reasonOptions = [
    'Trùng nhóm đạm cao',
    'Tính nóng cao',
    'Trùng lặp thành phần',
    'Xung đột dinh dưỡng',
    'Phản ứng thực phẩm',
    'Trùng lặp hương vị',
];

const dishCategoryOptions = [
    'Món chính - Hải sản',
    'Món chính - Thịt bò',
    'Món chính - Thịt heo',
    'Món chính - Thịt gà',
    'Món canh - Canh chua',
    'Món canh - Canh ngọt',
    'Món xào',
    'Món luộc / hấp',
    'Tráng miệng - Chè',
    'Tráng miệng - Trái cây',
];

const exclusionRules = [
    { id: 'EX001', dishA: 'Thịt kho trứng', dishB: 'Cá sốt bơ tỏi', reason: 'Trùng nhóm đạm cao', status: 'Hoạt động' },
    { id: 'EX002', dishA: 'Canh bí đỏ', dishB: 'Chè đỗ xanh', reason: 'Tính nóng cao', status: 'Hoạt động' },
    { id: 'EX003', dishA: 'Đậu phụ sốt', dishB: 'Sữa đậu nành', reason: 'Trùng lặp thành phần đậu', status: 'Đã tắt' },
];

const repetitionRules = [
    { id: 'RP001', category: 'Món chính - Hải sản', maxPerWeek: 2, minInterval: 2, status: 'Hoạt động' },
    { id: 'RP002', category: 'Món chính - Thịt bò', maxPerWeek: 3, minInterval: 1, status: 'Hoạt động' },
    { id: 'RP003', category: 'Món canh - Canh chua', maxPerWeek: 2, minInterval: 2, status: 'Hoạt động' },
    { id: 'RP004', category: 'Tráng miệng - Chè', maxPerWeek: 2, minInterval: 2, status: 'Hoạt động' },
];

const emptyExclusion = { ruleType: 'exclusion', dishA: '', dishB: '', reasonMode: 'select', reason: '', customReason: '', status: 'Hoạt động' };
const emptyRepetition = { ruleType: 'repetition', dishName: '', category: '', maxPerWeek: '', minInterval: '', status: 'Hoạt động' };

const ConstraintManagement = () => {
    const [activeTab, setActiveTab] = useState('exclusion');
    const [startIndex, setStartIndex] = useState(0);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRule, setEditingRule] = useState(null); // null = add mode
    const [formData, setFormData] = useState(emptyExclusion);
    const [formErrors, setFormErrors] = useState({});

    const handleOpenAdd = () => {
        setEditingRule(null);
        setFormData(activeTab === 'exclusion' ? { ...emptyExclusion } : { ...emptyRepetition });
        setFormErrors({});
        setIsModalOpen(true);
    };

    const handleOpenEdit = (rule, type) => {
        setEditingRule(rule);
        if (type === 'exclusion') {
            const isCustom = !reasonOptions.includes(rule.reason);
            setFormData({
                ruleType: 'exclusion',
                dishA: rule.dishA,
                dishB: rule.dishB,
                reasonMode: isCustom ? 'custom' : 'select',
                reason: isCustom ? '' : rule.reason,
                customReason: isCustom ? rule.reason : '',
                status: rule.status,
            });
        } else {
            setFormData({
                ruleType: 'repetition',
                dishName: rule.category.split(' - ')[1] || '',
                category: rule.category,
                maxPerWeek: String(rule.maxPerWeek),
                minInterval: String(rule.minInterval),
                status: rule.status,
            });
        }
        setFormErrors({});
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingRule(null);
    };

    const handleFormChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: '' }));
    };

    const handleRuleTypeChange = (type) => {
        if (type === formData.ruleType) return;
        setFormData(type === 'exclusion' ? { ...emptyExclusion } : { ...emptyRepetition });
        setFormErrors({});
    };

    const validateForm = () => {
        const errors = {};
        if (formData.ruleType === 'exclusion') {
            if (!formData.dishA.trim()) errors.dishA = 'Vui lòng nhập tên món A';
            if (!formData.dishB.trim()) errors.dishB = 'Vui lòng nhập tên món B';
            if (formData.reasonMode === 'select' && !formData.reason) errors.reason = 'Vui lòng chọn lý do';
            if (formData.reasonMode === 'custom' && !formData.customReason.trim()) errors.customReason = 'Vui lòng nhập lý do';
        } else {
            if (!formData.dishName.trim()) errors.dishName = 'Vui lòng nhập tên món';
            if (!formData.category) errors.category = 'Vui lòng chọn loại món';
            if (!formData.maxPerWeek || Number(formData.maxPerWeek) < 1) errors.maxPerWeek = 'Vui lòng nhập số lần hợp lệ';
            if (!formData.minInterval || Number(formData.minInterval) < 0) errors.minInterval = 'Vui lòng nhập khoảng cách hợp lệ';
        }
        return errors;
    };

    const handleSubmit = () => {
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        // TODO: Call API
        console.log(editingRule ? 'Update rule:' : 'Add rule:', formData);
        setIsModalOpen(false);
        setEditingRule(null);
    };

    const stats = [
        { title: "Quy tắc loại trừ", value: "12", icon: XCircle, color: "bg-red-500/10", iconColor: "text-red-500", percentage: "5%", direction: true },
        { title: "Quy tắc lặp món", value: "8", icon: RotateCcw, color: "bg-blue-500/10", iconColor: "text-blue-500", percentage: "2%", direction: true },
        { title: "Tổng quy tắc", value: "20", icon: Activity, color: "bg-primary/10", iconColor: "text-primary", percentage: "10%", direction: true },
        { title: "Quy tắc đã tắt", value: "3", icon: PowerOff, color: "bg-slate-500/10", iconColor: "text-slate-500", percentage: "0%", direction: false },
    ];

    const visibleCards = 4;

    const nextStats = () => {
        if (startIndex + visibleCards < stats.length) {
            setStartIndex(startIndex + 1);
        }
    };

    const prevStats = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Ràng buộc & Quy tắc</h1>
                    <p className="text-slate-500 text-sm">Thiết lập các quy tắc loại trừ và tần suất lặp lại để tối ưu thực đơn.</p>
                </div>
                <GradientButton variant="primary" onClick={handleOpenAdd}>
                    <Plus size={18} />
                    <span>Thêm quy tắc</span>
                </GradientButton>
            </div>

            {/* Stats Carousel */}
            <div className="flex items-center gap-4 group relative">
                <button
                    onClick={prevStats}
                    disabled={startIndex === 0}
                    className="absolute left-0 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg text-slate-400 hover:text-primary hover:border-primary disabled:opacity-0 disabled:pointer-events-none transition-all -ml-5"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="w-full overflow-hidden px-1">
                    <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${startIndex * (100 / visibleCards)}%)` }}
                    >
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="min-w-full md:min-w-[50%] lg:min-w-[25%] p-2"
                            >
                                <StatCard {...stat} />
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={nextStats}
                    disabled={startIndex + visibleCards >= stats.length}
                    className="absolute right-0 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 shadow-lg text-slate-400 hover:text-primary hover:border-primary disabled:opacity-0 disabled:pointer-events-none transition-all -mr-5"
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            <ProCard>
                {/* Navigation Tabs */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl mb-6 w-full">
                    <button
                        onClick={() => setActiveTab('exclusion')}
                        className={cn(
                            "flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex-1",
                            activeTab === 'exclusion'
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                        )}
                    >
                        <ArrowRightLeft size={18} />
                        <span>Quy tắc loại trừ</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('repetition')}
                        className={cn(
                            "flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex-1",
                            activeTab === 'repetition'
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                        )}
                    >
                        <CalendarRange size={18} />
                        <span>Quy tắc lặp món</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    {activeTab === 'exclusion' ? (
                        <table className="w-full text-left border-collapse animate-in slide-in-from-left-4 duration-300">
                            <thead>
                                <tr className="border-b border-slate-100 uppercase">
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Món A</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Món B</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Lý do loại trừ</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Trạng thái</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {exclusionRules.map((rule) => (
                                    <tr key={rule.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-4 py-4 text-sm font-bold text-slate-800">{rule.dishA}</td>
                                        <td className="px-4 py-4 text-sm font-bold text-slate-800">{rule.dishB}</td>
                                        <td className="px-4 py-4 text-sm text-slate-600">{rule.reason}</td>
                                        <td className="px-4 py-4">
                                            <span className={cn(
                                                "inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                                                rule.status === 'Hoạt động' ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                                            )}>
                                                {rule.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <button onClick={() => handleOpenEdit(rule, 'exclusion')} className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all">
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-red-500 transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <table className="w-full text-left border-collapse animate-in slide-in-from-right-4 duration-300">
                            <thead>
                                <tr className="border-b border-slate-100 uppercase">
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Nhóm món</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Số lần / Tuần</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Khoảng cách tối thiểu</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Trạng thái</th>
                                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {repetitionRules.map((rule) => (
                                    <tr key={rule.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-4 py-4 text-sm font-bold text-slate-800">{rule.category}</td>
                                        <td className="px-4 py-4 text-sm font-bold text-primary">
                                            Tối đa {rule.maxPerWeek} lần
                                        </td>
                                        <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                                            {rule.minInterval} ngày
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className={cn(
                                                "inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                                                rule.status === 'Hoạt động' ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                                            )}>
                                                {rule.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <button onClick={() => handleOpenEdit(rule, 'repetition')} className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all">
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-red-500 transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-50">
                    <p className="text-xs text-slate-500">
                        Hiển thị <span className="font-bold text-slate-800">1-{activeTab === 'exclusion' ? exclusionRules.length : repetitionRules.length}</span> / <span className="font-bold">20</span> kết quả
                    </p>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs" disabled>Trước</GradientButton>
                        <GradientButton variant="outline" className="px-3 py-1 text-xs bg-primary/10 border-primary/20">1</GradientButton>
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs">Sau</GradientButton>
                    </div>
                </div>
            </ProCard>

            {/* Add / Edit Rule Modal */}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingRule ? 'Cập nhật quy tắc' : 'Thêm quy tắc mới'} className="max-w-xl">
                <div className="space-y-5">
                    {/* Rule Type Selector */}
                    {!editingRule && (
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                <Tag size={15} className="text-primary" />
                                Loại quy tắc
                            </label>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleRuleTypeChange('exclusion')}
                                    className={cn(
                                        "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all border-2",
                                        formData.ruleType === 'exclusion'
                                            ? "bg-red-50 border-red-300 text-red-600 shadow-sm"
                                            : "bg-white border-slate-200 text-slate-500 hover:border-red-200 hover:text-red-400"
                                    )}
                                >
                                    <ArrowRightLeft size={16} />
                                    Loại trừ
                                </button>
                                <button
                                    onClick={() => handleRuleTypeChange('repetition')}
                                    className={cn(
                                        "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all border-2",
                                        formData.ruleType === 'repetition'
                                            ? "bg-blue-50 border-blue-300 text-blue-600 shadow-sm"
                                            : "bg-white border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-400"
                                    )}
                                >
                                    <CalendarRange size={16} />
                                    Lặp
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Exclusion Form */}
                    {formData.ruleType === 'exclusion' && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            {/* Dish A */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <UtensilsCrossed size={15} className="text-red-500" />
                                    Món A <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="VD: Thịt kho trứng"
                                    value={formData.dishA}
                                    onChange={(e) => handleFormChange('dishA', e.target.value)}
                                    className={cn(
                                        "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                        formErrors.dishA ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200'
                                    )}
                                />
                                {formErrors.dishA && <p className="text-xs text-red-500 mt-1.5">{formErrors.dishA}</p>}
                            </div>

                            {/* Dish B */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <UtensilsCrossed size={15} className="text-orange-500" />
                                    Món B <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="VD: Cá sốt bơ tỏi"
                                    value={formData.dishB}
                                    onChange={(e) => handleFormChange('dishB', e.target.value)}
                                    className={cn(
                                        "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                        formErrors.dishB ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200'
                                    )}
                                />
                                {formErrors.dishB && <p className="text-xs text-red-500 mt-1.5">{formErrors.dishB}</p>}
                            </div>

                            {/* Reason */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <MessageSquare size={15} className="text-primary" />
                                    Lý do loại trừ <span className="text-red-400">*</span>
                                </label>
                                {/* Toggle: Select / Custom */}
                                <div className="flex items-center gap-2 mb-2">
                                    <button
                                        onClick={() => handleFormChange('reasonMode', 'select')}
                                        className={cn(
                                            "px-3 py-1 rounded-lg text-xs font-bold transition-all border",
                                            formData.reasonMode === 'select'
                                                ? "bg-primary/10 border-primary/30 text-primary"
                                                : "bg-white border-slate-200 text-slate-400 hover:border-primary/20"
                                        )}
                                    >
                                        Chọn từ danh sách
                                    </button>
                                    <button
                                        onClick={() => handleFormChange('reasonMode', 'custom')}
                                        className={cn(
                                            "px-3 py-1 rounded-lg text-xs font-bold transition-all border flex items-center gap-1",
                                            formData.reasonMode === 'custom'
                                                ? "bg-primary/10 border-primary/30 text-primary"
                                                : "bg-white border-slate-200 text-slate-400 hover:border-primary/20"
                                        )}
                                    >
                                        <PenLine size={12} />
                                        Nhập tùy chỉnh
                                    </button>
                                </div>
                                {formData.reasonMode === 'select' ? (
                                    <>
                                        <select
                                            value={formData.reason}
                                            onChange={(e) => handleFormChange('reason', e.target.value)}
                                            className={cn(
                                                "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer",
                                                formErrors.reason ? 'border-red-300' : 'border-slate-200',
                                                !formData.reason && 'text-slate-400'
                                            )}
                                        >
                                            <option value="" disabled>Chọn lý do</option>
                                            {reasonOptions.map(r => (
                                                <option key={r} value={r}>{r}</option>
                                            ))}
                                        </select>
                                        {formErrors.reason && <p className="text-xs text-red-500 mt-1.5">{formErrors.reason}</p>}
                                    </>
                                ) : (
                                    <>
                                        <input
                                            type="text"
                                            placeholder="Nhập lý do tùy chỉnh..."
                                            value={formData.customReason}
                                            onChange={(e) => handleFormChange('customReason', e.target.value)}
                                            className={cn(
                                                "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                                formErrors.customReason ? 'border-red-300' : 'border-slate-200'
                                            )}
                                        />
                                        {formErrors.customReason && <p className="text-xs text-red-500 mt-1.5">{formErrors.customReason}</p>}
                                    </>
                                )}
                            </div>

                            {/* Status */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <ToggleLeft size={15} className="text-primary" />
                                    Trạng thái
                                </label>
                                <div className="flex gap-2">
                                    {['Hoạt động', 'Đã tắt'].map(s => (
                                        <button
                                            key={s}
                                            onClick={() => handleFormChange('status', s)}
                                            className={cn(
                                                "px-4 py-2 rounded-lg text-sm font-bold transition-all border-2",
                                                formData.status === s
                                                    ? (s === 'Hoạt động' ? "bg-primary/10 border-primary/30 text-primary" : "bg-slate-100 border-slate-300 text-slate-600")
                                                    : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                                            )}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Repetition Form */}
                    {formData.ruleType === 'repetition' && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            {/* Dish Name */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <UtensilsCrossed size={15} className="text-blue-500" />
                                    Tên món <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="VD: Cá sốt bơ tỏi"
                                    value={formData.dishName}
                                    onChange={(e) => handleFormChange('dishName', e.target.value)}
                                    className={cn(
                                        "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                        formErrors.dishName ? 'border-red-300' : 'border-slate-200'
                                    )}
                                />
                                {formErrors.dishName && <p className="text-xs text-red-500 mt-1.5">{formErrors.dishName}</p>}
                            </div>

                            {/* Category */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <Tag size={15} className="text-blue-500" />
                                    Loại món <span className="text-red-400">*</span>
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => handleFormChange('category', e.target.value)}
                                    className={cn(
                                        "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer",
                                        formErrors.category ? 'border-red-300' : 'border-slate-200',
                                        !formData.category && 'text-slate-400'
                                    )}
                                >
                                    <option value="" disabled>Chọn loại món</option>
                                    {dishCategoryOptions.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                {formErrors.category && <p className="text-xs text-red-500 mt-1.5">{formErrors.category}</p>}
                            </div>

                            {/* Max per week + Min interval */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Hash size={15} className="text-blue-500" />
                                        Tối đa / Tuần <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        placeholder="VD: 2"
                                        value={formData.maxPerWeek}
                                        onChange={(e) => handleFormChange('maxPerWeek', e.target.value)}
                                        className={cn(
                                            "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                            formErrors.maxPerWeek ? 'border-red-300' : 'border-slate-200'
                                        )}
                                    />
                                    {formErrors.maxPerWeek && <p className="text-xs text-red-500 mt-1.5">{formErrors.maxPerWeek}</p>}
                                </div>
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Timer size={15} className="text-blue-500" />
                                        Khoảng cách (ngày) <span className="text-red-400">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="VD: 2"
                                        value={formData.minInterval}
                                        onChange={(e) => handleFormChange('minInterval', e.target.value)}
                                        className={cn(
                                            "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                            formErrors.minInterval ? 'border-red-300' : 'border-slate-200'
                                        )}
                                    />
                                    {formErrors.minInterval && <p className="text-xs text-red-500 mt-1.5">{formErrors.minInterval}</p>}
                                </div>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <ToggleLeft size={15} className="text-primary" />
                                    Trạng thái
                                </label>
                                <div className="flex gap-2">
                                    {['Hoạt động', 'Đã tắt'].map(s => (
                                        <button
                                            key={s}
                                            onClick={() => handleFormChange('status', s)}
                                            className={cn(
                                                "px-4 py-2 rounded-lg text-sm font-bold transition-all border-2",
                                                formData.status === s
                                                    ? (s === 'Hoạt động' ? "bg-primary/10 border-primary/30 text-primary" : "bg-slate-100 border-slate-300 text-slate-600")
                                                    : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                                            )}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                        <GradientButton variant="secondary" onClick={handleCloseModal}>
                            Hủy bỏ
                        </GradientButton>
                        <GradientButton variant="primary" onClick={handleSubmit}>
                            <Check size={16} />
                            <span>{editingRule ? 'Cập nhật' : 'Thêm quy tắc'}</span>
                        </GradientButton>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ConstraintManagement;
