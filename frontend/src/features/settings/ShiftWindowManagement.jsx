import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import {
    Plus,
    Clock,
    Store,
    Edit2,
    Trash2,
    ChevronDown,
    X,
    Check,
    ChefHat,
    CalendarDays,
    Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mealStructures = [
    { id: 'ms1', name: 'Suất VIP 35k' },
    { id: 'ms2', name: 'Suất Công nhân 25k' },
    { id: 'ms3', name: 'Suất Văn phòng 30k' },
];

const daysOfWeek = [
    { id: 'mon', name: 'Thứ 2' },
    { id: 'tue', name: 'Thứ 3' },
    { id: 'wed', name: 'Thứ 4' },
    { id: 'thu', name: 'Thứ 5' },
    { id: 'fri', name: 'Thứ 6' },
    { id: 'sat', name: 'Thứ 7' },
    { id: 'sun', name: 'Chủ Nhật' },
];

const cuisineStyles = [
    { id: 'cs1', name: 'Món Việt', icon: '🇻🇳' },
    { id: 'cs2', name: 'Món Âu', icon: '🇪🇺' },
    { id: 'cs3', name: 'Món Hàn', icon: '🇰🇷' },
    { id: 'cs4', name: 'Món Nhật', icon: '🇯🇵' },
    { id: 'cs5', name: 'Món Trung', icon: '🇨🇳' },
    { id: 'cs6', name: 'Món Thái', icon: '🇹🇭' },
    { id: 'cs7', name: 'Món Ấn', icon: '🇮🇳' },
    { id: 'cs8', name: 'Fusion', icon: '🌍' },
];

const ShiftWindowManagement = () => {
    const [selectedKitchen, setSelectedKitchen] = useState('Nhà máy A');
    const [isKitchenMenuOpen, setIsKitchenMenuOpen] = useState(false);

    const [shifts, setShifts] = useState([
        { id: 's1', name: 'Ca Sáng', startTime: '06:00', endTime: '09:00' },
        { id: 's2', name: 'Ca Trưa', startTime: '11:00', endTime: '13:30' },
        { id: 's3', name: 'Ca Chiều', startTime: '17:00', endTime: '19:00' },
    ]);

    const [windows, setWindows] = useState([
        { id: 'w1', name: 'Món Việt', shiftIds: ['s1', 's2'], mealStructureIds: ['ms1', 'ms2'], dayIds: ['mon', 'tue', 'wed', 'thu', 'fri'], cuisineIds: ['cs1'] },
        { id: 'w2', name: 'Món Hàn', shiftIds: ['s2'], mealStructureIds: ['ms1'], dayIds: ['mon', 'wed', 'fri'], cuisineIds: ['cs3'] },
        { id: 'w3', name: 'Món Trung', shiftIds: ['s2', 's3'], mealStructureIds: ['ms2'], dayIds: ['tue', 'thu', 'sat'], cuisineIds: ['cs5'] },
    ]);

    const [editingShiftId, setEditingShiftId] = useState(null);
    const [editingWindowId, setEditingWindowId] = useState(null);

    const handleEditShift = (shift) => {
        setEditingShiftId(shift.id);
    };

    const handleEditWindow = (window) => {
        setEditingWindowId(window.id);
    };

    const toggleShiftForWindow = (windowId, shiftId) => {
        setWindows(prev => prev.map(win => {
            if (win.id === windowId) {
                const newShiftIds = win.shiftIds.includes(shiftId)
                    ? win.shiftIds.filter(id => id !== shiftId)
                    : [...win.shiftIds, shiftId];
                return { ...win, shiftIds: newShiftIds };
            }
            return win;
        }));
    };

    const toggleMealStructureForWindow = (windowId, structureId) => {
        setWindows(prev => prev.map(win => {
            if (win.id === windowId) {
                const newStructureIds = win.mealStructureIds?.includes(structureId)
                    ? win.mealStructureIds.filter(id => id !== structureId)
                    : [...(win.mealStructureIds || []), structureId];
                return { ...win, mealStructureIds: newStructureIds };
            }
            return win;
        }));
    };

    const toggleDayForWindow = (windowId, dayId) => {
        setWindows(prev => prev.map(win => {
            if (win.id === windowId) {
                const newDayIds = win.dayIds?.includes(dayId)
                    ? win.dayIds.filter(id => id !== dayId)
                    : [...(win.dayIds || []), dayId];
                return { ...win, dayIds: newDayIds };
            }
            return win;
        }));
    };

    const toggleCuisineForWindow = (windowId, cuisineId) => {
        setWindows(prev => prev.map(win => {
            if (win.id === windowId) {
                const newCuisineIds = win.cuisineIds?.includes(cuisineId)
                    ? win.cuisineIds.filter(id => id !== cuisineId)
                    : [...(win.cuisineIds || []), cuisineId];
                return { ...win, cuisineIds: newCuisineIds };
            }
            return win;
        }));
    };

    const addNewShift = () => {
        const newId = `s${Date.now()}`;
        const newShift = { id: newId, name: 'Ca mới', startTime: '00:00', endTime: '00:00' };
        setShifts(prev => [...prev, newShift]);
        setEditingShiftId(newId);
    };

    const addNewWindow = () => {
        const newId = `w${Date.now()}`;
        const newWindow = { id: newId, name: 'Cửa mới', shiftIds: [], mealStructureIds: [], dayIds: [], cuisineIds: [] };
        setWindows(prev => [...prev, newWindow]);
        setEditingWindowId(newId);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Quản lý Cửa / Ca phát</h1>
                    <p className="text-slate-500 text-sm">Cấu hình thời gian và các quầy phục vụ cho từng bếp</p>
                </div>

                {/* Kitchen Selector */}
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
                            {['Nhà máy A', 'Nhà máy B', 'Nhà máy C'].map(kitchen => (
                                <button
                                    key={kitchen}
                                    onClick={() => {
                                        setSelectedKitchen(kitchen);
                                        setIsKitchenMenuOpen(false);
                                    }}
                                    className="w-full px-4 py-3 text-left text-sm hover:bg-slate-50 transition-colors flex items-center justify-between group"
                                >
                                    <span className={cn(selectedKitchen === kitchen ? "text-primary font-bold" : "text-slate-600")}>{kitchen}</span>
                                    {selectedKitchen === kitchen && <Check size={14} className="text-primary" />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Section: Shifts */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-2">
                            <Clock size={20} className="text-slate-400" />
                            <h2 className="text-lg font-bold text-slate-700">Ca phát</h2>
                        </div>
                        <button
                            onClick={addNewShift}
                            className="text-primary font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:underline"
                        >
                            <Plus size={14} /> Thêm ca
                        </button>
                    </div>

                    <div className="space-y-3">
                        {shifts.map(shift => (
                            <div key={shift.id} className="group">
                                {editingShiftId === shift.id ? (
                                    <div className="bg-white border-2 border-primary rounded-2xl p-4 shadow-lg animate-scale-in">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Tên ca</label>
                                                <input defaultValue={shift.name} className="w-full text-sm font-bold border-none p-0 focus:ring-0 outline-none block mt-1 text-black" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Bắt đầu</label>
                                                    <input type="time" defaultValue={shift.startTime} className="w-full text-sm font-medium border-none p-0 focus:ring-0 outline-none block mt-1 text-black" />
                                                </div>
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Kết thúc</label>
                                                    <input type="time" defaultValue={shift.endTime} className="w-full text-sm font-medium border-none p-0 focus:ring-0 outline-none block mt-1 text-black" />
                                                </div>
                                            </div>
                                            <div className="flex gap-2 pt-2 border-t border-slate-50">
                                                <GradientButton variant="secondary" className="flex-1 py-1 text-xs" onClick={() => setEditingShiftId(null)}>Hủy</GradientButton>
                                                <GradientButton variant="primary" className="flex-1 py-1 text-xs" onClick={() => setEditingShiftId(null)}>Lưu</GradientButton>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-primary/30 transition-all hover:shadow-md">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                <Clock size={20} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-800">{shift.name}</h3>
                                                <p className="text-xs text-slate-400">{shift.startTime} - {shift.endTime}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleEditShift(shift)} className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Section: Windows */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="flex items-center gap-2">
                            <Store size={20} className="text-slate-400" />
                            <h2 className="text-lg font-bold text-slate-700">Cửa phát</h2>
                        </div>
                        <button
                            onClick={addNewWindow}
                            className="text-primary font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:underline"
                        >
                            <Plus size={14} /> Thêm cửa
                        </button>
                    </div>

                    <div className="space-y-3">
                        {windows.map(win => {
                            const activeShifts = shifts.filter(s => win.shiftIds.includes(s.id));
                            const activeMealStructures = mealStructures.filter(ms => win.mealStructureIds?.includes(ms.id));
                            const activeDays = daysOfWeek.filter(d => win.dayIds?.includes(d.id));
                            const activeCuisines = cuisineStyles.filter(c => win.cuisineIds?.includes(c.id));
                            return (
                                <div key={win.id} className="group">
                                    {editingWindowId === win.id ? (
                                        <div className="bg-white border-2 border-primary rounded-2xl p-4 shadow-lg animate-scale-in">
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Tên cửa</label>
                                                    <input defaultValue={win.name} className="w-full text-sm font-bold border-none p-0 focus:ring-0 outline-none block mt-1 text-black" />
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Gán cho ca phát (Chọn nhiều)</label>
                                                        <div className="mt-2 space-y-2 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                                                            {shifts.map(s => (
                                                                <label key={s.id} className="flex items-center gap-3 cursor-pointer group/item">
                                                                    <div
                                                                        onClick={() => toggleShiftForWindow(win.id, s.id)}
                                                                        className={cn(
                                                                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                                                                            win.shiftIds.includes(s.id) ? "bg-primary border-primary" : "border-slate-200 group-hover/item:border-primary/50"
                                                                        )}
                                                                    >
                                                                        {win.shiftIds.includes(s.id) && <Check size={12} className="text-white" />}
                                                                    </div>
                                                                    <span className={cn("text-xs font-medium", win.shiftIds.includes(s.id) ? "text-primary" : "text-slate-600")}>{s.name}</span>
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black">Cấu hình suất ăn (Chọn nhiều)</label>
                                                        <div className="mt-2 space-y-2 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                                                            {mealStructures.map(ms => (
                                                                <label key={ms.id} className="flex items-center gap-3 cursor-pointer group/item">
                                                                    <div
                                                                        onClick={() => toggleMealStructureForWindow(win.id, ms.id)}
                                                                        className={cn(
                                                                            "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                                                                            win.mealStructureIds?.includes(ms.id) ? "bg-emerald-500 border-emerald-500" : "border-slate-200 group-hover/item:border-emerald-500/50"
                                                                        )}
                                                                    >
                                                                        {win.mealStructureIds?.includes(ms.id) && <Check size={12} className="text-white" />}
                                                                    </div>
                                                                    <span className={cn("text-xs font-medium", win.mealStructureIds?.includes(ms.id) ? "text-emerald-600" : "text-slate-600")}>{ms.name}</span>
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* Ngày trong tuần */}
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black flex items-center gap-1.5">
                                                        <CalendarDays size={12} />
                                                        Ngày hoạt động trong tuần
                                                    </label>
                                                    <div className="mt-2 flex flex-wrap gap-2">
                                                        {daysOfWeek.map(day => (
                                                            <button
                                                                key={day.id}
                                                                onClick={() => toggleDayForWindow(win.id, day.id)}
                                                                className={cn(
                                                                    "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border-2",
                                                                    win.dayIds?.includes(day.id)
                                                                        ? "bg-blue-500 border-blue-500 text-white shadow-md shadow-blue-500/20"
                                                                        : "bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-500"
                                                                )}
                                                            >
                                                                {day.name}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                {/* Phong cách món */}
                                                <div>
                                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-black flex items-center gap-1.5">
                                                        <Globe size={12} />
                                                        Phong cách món (Chọn nhiều)
                                                    </label>
                                                    <div className="mt-2 flex flex-wrap gap-2">
                                                        {cuisineStyles.map(cuisine => (
                                                            <button
                                                                key={cuisine.id}
                                                                onClick={() => toggleCuisineForWindow(win.id, cuisine.id)}
                                                                className={cn(
                                                                    "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border-2 flex items-center gap-1.5",
                                                                    win.cuisineIds?.includes(cuisine.id)
                                                                        ? "bg-violet-500 border-violet-500 text-white shadow-md shadow-violet-500/20"
                                                                        : "bg-white border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-500"
                                                                )}
                                                            >
                                                                <span>{cuisine.icon}</span>
                                                                <span>{cuisine.name}</span>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 pt-2 border-t border-slate-50">
                                                    <GradientButton variant="secondary" className="flex-1 py-1 text-xs" onClick={() => setEditingWindowId(null)}>Hủy</GradientButton>
                                                    <GradientButton variant="primary" className="flex-1 py-1 text-xs" onClick={() => setEditingWindowId(null)}>Lưu</GradientButton>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-primary/30 transition-all hover:shadow-md">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                    <Store size={20} />
                                                </div>
                                                <div className="space-y-1">
                                                    <h3 className="font-bold text-slate-800">{win.name}</h3>
                                                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 w-full">
                                                        {/* Row 1, Col 1: Ca */}
                                                        <div className="flex flex-wrap gap-1 items-start">
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mr-1 shrink-0">Ca:</span>
                                                            <div className="flex flex-wrap gap-1 flex-1 min-w-0">
                                                                {activeShifts.map(s => (
                                                                    <span key={s.id} className="px-2 py-0.5 bg-primary/5 text-primary text-[10px] font-bold rounded-full uppercase tracking-tighter">
                                                                        {s.name}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        {/* Row 1, Col 2: Ngày */}
                                                        <div className="flex flex-wrap gap-1 items-start">
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mr-1 shrink-0">Ngày:</span>
                                                            <div className="flex flex-wrap gap-1 flex-1 min-w-0">
                                                                {activeDays.map(d => (
                                                                    <span key={d.id} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-tighter">
                                                                        {d.name}
                                                                    </span>
                                                                ))}
                                                                {activeDays.length === 0 && <span className="text-[10px] text-slate-400 italic">Chưa cấu hình ngày</span>}
                                                            </div>
                                                        </div>
                                                        {/* Row 2, Col 1: Suất */}
                                                        <div className="flex flex-wrap gap-1 items-start">
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mr-1 shrink-0">Suất:</span>
                                                            <div className="flex flex-wrap gap-1 flex-1 min-w-0">
                                                                {activeMealStructures.map(ms => (
                                                                    <span key={ms.id} className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-tighter">
                                                                        {ms.name}
                                                                    </span>
                                                                ))}
                                                                {activeMealStructures.length === 0 && <span className="text-[10px] text-slate-400 italic">Chưa cấu hình suất</span>}
                                                            </div>
                                                        </div>
                                                        {/* Row 2, Col 2: Phong cách */}
                                                        <div className="flex flex-wrap gap-1 items-start">
                                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mr-1 shrink-0">Phong cách:</span>
                                                            <div className="flex flex-wrap gap-1 flex-1 min-w-0">
                                                                {activeCuisines.map(c => (
                                                                    <span key={c.id} className="px-2 py-0.5 bg-violet-50 text-violet-600 text-[10px] font-bold rounded-full tracking-tighter inline-flex items-center gap-1">
                                                                        <span>{c.icon}</span>
                                                                        <span>{c.name}</span>
                                                                    </span>
                                                                ))}
                                                                {activeCuisines.length === 0 && <span className="text-[10px] text-slate-400 italic">Chưa chọn phong cách</span>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEditWindow(win)} className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShiftWindowManagement;
