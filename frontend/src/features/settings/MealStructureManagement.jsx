import React, { useState, useEffect } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import {
    Plus,
    Search,
    Trash2,
    GripVertical,
    AlertCircle,
    CheckCircle2,
    ChevronRight,
    Utensils,
    DollarSign,
    Target,
    Percent,
    ArrowLeftRight,
    SquarePen
} from 'lucide-react';
import { cn } from '@/lib/utils';

const dishGroupOptions = [
    'Món chính',
    'Món phụ',
    'Rau/Canh',
    'Tráng miệng',
    'Cơm/Xôi',
    'Nước uống',
    'Món khai vị',
    'Món xào',
    'Món luộc/hấp',
    'Khác',
];

const MealStructureManagement = () => {
    const [structures, setStructures] = useState([
        {
            id: 1,
            name: 'Suất VIP 35k',
            sellingPrice: 35000,
            allowableCost: 24500,
            composition: [
                { id: 'c1', name: 'Món chính', quantity: 1 },
                { id: 'c2', name: 'Món phụ', quantity: 2 },
                { id: 'c3', name: 'Rau/Canh', quantity: 1 },
                { id: 'c4', name: 'Tráng miệng', quantity: 1 },
            ]
        },
        {
            id: 2,
            name: 'Suất Công nhân 25k',
            sellingPrice: 25000,
            allowableCost: 17500,
            composition: [
                { id: 'c5', name: 'Món chính', quantity: 1 },
                { id: 'c6', name: 'Món phụ', quantity: 1 },
                { id: 'c7', name: 'Rau/Canh', quantity: 1 },
            ]
        },
    ]);

    const [selectedId, setSelectedId] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    const selectedStructure = structures.find(s => s.id === selectedId) || structures[0];

    // Local state for editing to prevent immediate updates to the main list
    const [editForm, setEditForm] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (selectedStructure) {
            setEditForm({ ...selectedStructure });
        }
    }, [selectedId]);

    const handlePriceChange = (field, value) => {
        const numValue = value === '' ? 0 : parseInt(value);
        if (field === 'sellingPrice') {
            // Recalculate allowableCost to keep same percentage
            const currentPct = editForm.sellingPrice > 0
                ? (editForm.allowableCost / editForm.sellingPrice) * 100
                : 0;
            const newCost = Math.round((currentPct / 100) * numValue);
            setEditForm(prev => ({ ...prev, sellingPrice: numValue, allowableCost: newCost }));
        } else {
            setEditForm(prev => ({ ...prev, [field]: numValue }));
        }
    };

    const handleCostAmountChange = (value) => {
        const numValue = value === '' ? 0 : parseInt(value);
        setEditForm(prev => ({ ...prev, allowableCost: numValue }));
    };

    const handleCostPercentChange = (value) => {
        const pct = value === '' ? 0 : parseFloat(value);
        const newCost = Math.round((pct / 100) * editForm.sellingPrice);
        setEditForm(prev => ({ ...prev, allowableCost: newCost }));
    };

    const handleCompositionChange = (id, field, value) => {
        setEditForm(prev => ({
            ...prev,
            composition: prev.composition.map(item =>
                item.id === id ? { ...item, [field]: value } : item
            )
        }));
    };

    const addCompositionGroup = () => {
        const newGroup = {
            id: `new-${Date.now()}`,
            name: '',
            quantity: 1
        };
        setEditForm(prev => ({
            ...prev,
            composition: [...prev.composition, newGroup]
        }));
    };

    const removeCompositionGroup = (id) => {
        setEditForm(prev => ({
            ...prev,
            composition: prev.composition.filter(item => item.id !== id)
        }));
    };

    const saveChanges = () => {
        setStructures(prev => prev.map(s => s.id === editForm.id ? editForm : s));
    };

    const addNewStructure = () => {
        const newId = Math.max(0, ...structures.map(s => s.id)) + 1;
        const newStructure = {
            id: newId,
            name: 'Cấu trúc mới',
            sellingPrice: 0,
            allowableCost: 0,
            composition: [
                { id: `comp-${Date.now()}`, name: 'Món chính', quantity: 1 }
            ]
        };
        setStructures(prev => [...prev, newStructure]);
        setSelectedId(newId);
    };

    const costPercentage = editForm ? (editForm.allowableCost / editForm.sellingPrice) * 100 : 0;
    const isOverBudget = costPercentage > 75; // Example threshold

    const filteredStructures = structures.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Quản lý Cấu trúc Suất ăn</h1>
                    <p className="text-slate-500 text-sm">Thiết lập định mức và thành phần cho các loại suất ăn</p>
                </div>
                <GradientButton variant="primary" className="gap-2" onClick={addNewStructure}>
                    <Plus size={18} />
                    <span>Thêm cấu trúc</span>
                </GradientButton>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
                {/* Left Pane: List View */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm cấu trúc..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar text-black">
                        {filteredStructures.map(s => (
                            <div
                                key={s.id}
                                onClick={() => setSelectedId(s.id)}
                                className={cn(
                                    "p-4 rounded-xl border transition-all cursor-pointer group",
                                    selectedId === s.id
                                        ? "bg-primary/5 border-primary shadow-sm"
                                        : "bg-white border-slate-100 hover:border-primary/30 hover:shadow-md"
                                )}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={cn(
                                        "font-bold transition-colors",
                                        selectedId === s.id ? "text-primary" : "text-slate-800"
                                    )}>{s.name}</h3>
                                    <ChevronRight size={16} className={cn(
                                        "transition-transform",
                                        selectedId === s.id ? "text-primary translate-x-1" : "text-slate-300"
                                    )} />
                                </div>
                                <div className="flex gap-4 text-xs font-medium text-slate-500">
                                    <div className="flex items-center gap-1">
                                        <DollarSign size={12} />
                                        <span>{s.sellingPrice.toLocaleString()}đ</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-primary">
                                        <Target size={12} />
                                        <span>{Math.round((s.allowableCost / s.sellingPrice) * 100)}% Cost</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Pane: Detail View */}
                <div className="lg:col-span-8">
                    {editForm ? (
                        <ProCard className="h-full flex flex-col">
                            <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800">{editForm.name}</h2>
                                        <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Chi tiết cấu trúc</p>
                                    </div>
                                </div>
                                {
                                    isEditing ? (
                                        <div className="flex gap-2">
                                            <GradientButton variant="secondary" onClick={() => { setEditForm({ ...selectedStructure }); setIsEditing(false); }}>Hủy</GradientButton>
                                            <GradientButton variant="primary" onClick={() => { saveChanges(); setIsEditing(false); }}>Lưu thay đổi</GradientButton>
                                        </div>
                                    ) : (
                                        <div className="flex gap-2">
                                            <GradientButton variant="secondary" icon={<SquarePen size={16} />} onClick={() => setIsEditing(true)}>Chỉnh sửa</GradientButton>
                                        </div>
                                    )
                                }
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
                                {/* Basic Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Tên cấu trúc</label>
                                        <input
                                            type="text"
                                            value={editForm.name}
                                            disabled={!isEditing}
                                            onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                                            className={cn(
                                                "w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none font-medium text-black",
                                                !isEditing && "opacity-60 cursor-not-allowed"
                                            )}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Giá bán (VNĐ)</label>
                                        <input
                                            type="number"
                                            value={editForm.sellingPrice}
                                            disabled={!isEditing}
                                            onChange={(e) => handlePriceChange('sellingPrice', e.target.value)}
                                            className={cn(
                                                "w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none font-bold text-primary",
                                                !isEditing && "opacity-60 cursor-not-allowed"
                                            )}
                                        />
                                    </div>
                                </div>

                                {/* Cost Section */}
                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 relative overflow-hidden">
                                    <div className={cn(
                                        "absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10",
                                        isOverBudget ? "bg-red-500" : "bg-primary"
                                    )} />

                                    <div className="relative z-10 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Cost định mức</label>
                                            <span className={cn(
                                                "text-sm font-bold flex items-center gap-1",
                                                isOverBudget ? "text-red-500" : "text-primary"
                                            )}>
                                                {isOverBudget ? <AlertCircle size={14} /> : <CheckCircle2 size={14} />}
                                                {isOverBudget ? 'Vượt ngưỡng 75%' : 'Trong ngưỡng cho phép'}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-11 gap-3 items-start">
                                            {/* Cost VNĐ */}
                                            <div className="col-span-5 space-y-1.5">
                                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">
                                                    <DollarSign size={10} />
                                                    Số tiền (VNĐ)
                                                </label>
                                                <input
                                                    type="number"
                                                    value={editForm.allowableCost}
                                                    disabled={!isEditing}
                                                    onChange={(e) => handleCostAmountChange(e.target.value)}
                                                    className={cn(
                                                        "w-full p-3 bg-white border rounded-xl focus:ring-2 outline-none font-bold text-lg",
                                                        isOverBudget
                                                            ? "border-red-200 text-red-600 focus:ring-red-100"
                                                            : "border-slate-200 text-slate-800 focus:ring-primary/20",
                                                        !isEditing && "opacity-60 cursor-not-allowed"
                                                    )}
                                                />
                                            </div>

                                            {/* Sync indicator */}
                                            <div className="col-span-1 flex items-center justify-center pt-7">
                                                <ArrowLeftRight size={16} className="text-slate-300" />
                                            </div>

                                            {/* Cost % */}
                                            <div className="col-span-5 space-y-1.5">
                                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">
                                                    <Percent size={10} />
                                                    % Trên giá bán
                                                </label>
                                                <input
                                                    type="number"
                                                    step="0.1"
                                                    min="0"
                                                    max="100"
                                                    value={editForm.sellingPrice > 0 ? parseFloat(costPercentage.toFixed(1)) : 0}
                                                    disabled={!isEditing}
                                                    onChange={(e) => handleCostPercentChange(e.target.value)}
                                                    className={cn(
                                                        "w-full p-3 bg-white border rounded-xl focus:ring-2 outline-none font-bold text-lg",
                                                        isOverBudget
                                                            ? "border-red-200 text-red-600 focus:ring-red-100"
                                                            : "border-slate-200 text-slate-800 focus:ring-primary/20",
                                                        !isEditing && "opacity-60 cursor-not-allowed"
                                                    )}
                                                />
                                            </div>
                                        </div>

                                        {isOverBudget && (
                                            <p className="text-[10px] text-red-500 font-medium">Cảnh báo: Cost vượt mức 75% giá bán!</p>
                                        )}
                                    </div>
                                </div>

                                {/* Composition Editor */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Thành phần cấu trúc</label>
                                        {isEditing && (
                                            <button
                                                onClick={addCompositionGroup}
                                                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                                            >
                                                <Plus size={14} /> Thêm nhóm món
                                            </button>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        {editForm.composition.map((comp, index) => (
                                            <div
                                                key={comp.id}
                                                className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-xl group hover:border-primary/30 transition-all shadow-sm"
                                            >
                                                <div className={cn("text-slate-300", isEditing ? "cursor-grab hover:text-slate-400" : "cursor-default opacity-40")}>
                                                    <GripVertical size={20} />
                                                </div>
                                                <div className="flex-1 grid grid-cols-12 gap-4">
                                                    <div className="col-span-8">
                                                        <select
                                                            value={comp.name}
                                                            disabled={!isEditing}
                                                            onChange={(e) => handleCompositionChange(comp.id, 'name', e.target.value)}
                                                            className={cn(
                                                                "w-full text-sm font-medium border-none p-0 focus:ring-0 outline-none bg-transparent appearance-none text-black",
                                                                !comp.name && 'text-slate-300',
                                                                isEditing ? "cursor-pointer" : "cursor-not-allowed opacity-60"
                                                            )}
                                                        >
                                                            {dishGroupOptions.map(opt => (
                                                                <option key={opt} className='text-black bg-white' value={opt}>{opt}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div className="col-span-4 flex items-center border-l border-slate-100 pl-4">
                                                        <label className="text-[10px] font-bold text-slate-400 uppercase mr-2 shrink-0">SL:</label>
                                                        <input
                                                            type="number"
                                                            value={comp.quantity}
                                                            disabled={!isEditing}
                                                            onChange={(e) => handleCompositionChange(comp.id, 'quantity', e.target.value)}
                                                            className={cn(
                                                                "w-full text-sm font-bold border-none p-0 focus:ring-0 outline-none text-right text-black",
                                                                !isEditing && "cursor-not-allowed opacity-60"
                                                            )}
                                                        />
                                                    </div>
                                                </div>
                                                {isEditing && (
                                                    <button
                                                        onClick={() => removeCompositionGroup(comp.id)}
                                                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ProCard>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                            <div className="p-6 bg-white rounded-full shadow-sm mb-4">
                                <Utensils size={48} className="text-slate-200" />
                            </div>
                            <p className="text-slate-400 font-medium">Chọn một cấu trúc để xem chi tiết</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MealStructureManagement;
