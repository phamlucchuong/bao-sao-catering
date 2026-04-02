import React, { useState } from 'react';
import { ProCard } from '@/components/enhanced/ProCard';
import { GradientButton } from '@/components/enhanced/GradientButton';
import { Modal } from '@/components/enhanced/Modal';
import {
    Plus,
    Pencil,
    Trash2,
    Scale,
    Tag,
    Search,
    Check,
    X,
    GripVertical,
    Beaker,
    ChefHat,
    Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ───────── DATA ───────── */
const initialUnits = [
    { id: 1, symbol: 'kg', name: 'Kilogram', nameVi: 'Ki-lô-gam' },
    { id: 2, symbol: 'g', name: 'Gram', nameVi: 'Gam' },
    { id: 3, symbol: 'l', name: 'Liter', nameVi: 'Lít' },
    { id: 4, symbol: 'ml', name: 'Milliliter', nameVi: 'Mi-li-lít' },
    { id: 5, symbol: 'pcs', name: 'Piece', nameVi: 'Cái / Miếng' },
    { id: 6, symbol: 'tbsp', name: 'Tablespoon', nameVi: 'Thìa canh' },
    { id: 7, symbol: 'tsp', name: 'Teaspoon', nameVi: 'Thìa cà phê' },
];

const initialCategories = [
    { id: 1, name: 'Món chính', color: '#ef4444', desc: 'Món ăn chính trong bữa' },
    { id: 2, name: 'Món phụ', color: '#f97316', desc: 'Món ăn kèm, phụ' },
    { id: 3, name: 'Canh', color: '#22c55e', desc: 'Các loại canh, súp' },
    { id: 4, name: 'Rau', color: '#10b981', desc: 'Rau luộc, rau sống, salad' },
    { id: 5, name: 'Món xào', color: '#3b82f6', desc: 'Các món xào' },
    { id: 6, name: 'Món luộc/hấp', color: '#6366f1', desc: 'Món luộc, hấp, thanh đạm' },
    { id: 7, name: 'Bún/Phở', color: '#a855f7', desc: 'Bún, phở, hủ tiếu, mì' },
    { id: 8, name: 'Món Hàn', color: '#ec4899', desc: 'Các món Hàn Quốc' },
    { id: 9, name: 'Tráng miệng', color: '#f59e0b', desc: 'Trái cây, chè, bánh' },
    { id: 10, name: 'Nước uống', color: '#06b6d4', desc: 'Nước, trà, sữa' },
];

const initialCuisines = [
    { id: 1, name: 'Món Việt', icon: '🇻🇳', desc: 'Ẩm thực Việt Nam truyền thống' },
    { id: 2, name: 'Món Âu', icon: '🇪🇺', desc: 'Phong cách Ẩu - Mỹ' },
    { id: 3, name: 'Món Hàn', icon: '🇰🇷', desc: 'Ẩm thực Hàn Quốc' },
    { id: 4, name: 'Món Nhật', icon: '🇯🇵', desc: 'Ẩm thực Nhật Bản' },
    { id: 5, name: 'Món Trung', icon: '🇨🇳', desc: 'Ẩm thực Trung Hoa' },
    { id: 6, name: 'Món Thái', icon: '🇹🇭', desc: 'Ẩm thực Thái Lan' },
    { id: 7, name: 'Món Ấn', icon: '🇮🇳', desc: 'Ẩm thực Ấn Độ' },
    { id: 8, name: 'Fusion', icon: '🌍', desc: 'Kết hợp nhiều phong cách' },
];

const emptyUnit = { symbol: '', name: '', nameVi: '' };
const emptyCategory = { name: '', color: '#3b82f6', desc: '' };
const emptyCuisine = { name: '', icon: '🌍', desc: '' };

/* ───────── COMPONENT ───────── */
const ClassificationManagement = () => {
    /* — Units state — */
    const [units, setUnits] = useState(initialUnits);
    const [unitSearch, setUnitSearch] = useState('');
    const [unitModal, setUnitModal] = useState(false);
    const [editingUnit, setEditingUnit] = useState(null);
    const [unitForm, setUnitForm] = useState(emptyUnit);
    const [unitErrors, setUnitErrors] = useState({});

    /* — Categories state — */
    const [categories, setCategories] = useState(initialCategories);
    const [catSearch, setCatSearch] = useState('');
    const [catModal, setCatModal] = useState(false);
    const [editingCat, setEditingCat] = useState(null);
    const [catForm, setCatForm] = useState(emptyCategory);
    const [catErrors, setCatErrors] = useState({});

    /* — Cuisine styles state — */
    const [cuisines, setCuisines] = useState(initialCuisines);
    const [cuisineSearch, setCuisineSearch] = useState('');
    const [cuisineModal, setCuisineModal] = useState(false);
    const [editingCuisine, setEditingCuisine] = useState(null);
    const [cuisineForm, setCuisineForm] = useState(emptyCuisine);
    const [cuisineErrors, setCuisineErrors] = useState({});

    /* ─── Unit handlers ─── */
    const openAddUnit = () => { setEditingUnit(null); setUnitForm(emptyUnit); setUnitErrors({}); setUnitModal(true); };
    const openEditUnit = (u) => { setEditingUnit(u); setUnitForm({ symbol: u.symbol, name: u.name, nameVi: u.nameVi }); setUnitErrors({}); setUnitModal(true); };
    const closeUnitModal = () => { setUnitModal(false); setEditingUnit(null); };

    const validateUnit = () => {
        const errs = {};
        if (!unitForm.symbol.trim()) errs.symbol = 'Bắt buộc';
        if (!unitForm.name.trim()) errs.name = 'Bắt buộc';
        if (!unitForm.nameVi.trim()) errs.nameVi = 'Bắt buộc';
        setUnitErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const submitUnit = () => {
        if (!validateUnit()) return;
        if (editingUnit) {
            setUnits(prev => prev.map(u => u.id === editingUnit.id ? { ...u, ...unitForm } : u));
        } else {
            setUnits(prev => [...prev, { id: Date.now(), ...unitForm }]);
        }
        closeUnitModal();
    };

    const deleteUnit = (id) => setUnits(prev => prev.filter(u => u.id !== id));

    /* ─── Category handlers ─── */
    const openAddCat = () => { setEditingCat(null); setCatForm(emptyCategory); setCatErrors({}); setCatModal(true); };
    const openEditCat = (c) => { setEditingCat(c); setCatForm({ name: c.name, color: c.color, desc: c.desc }); setCatErrors({}); setCatModal(true); };
    const closeCatModal = () => { setCatModal(false); setEditingCat(null); };

    const validateCat = () => {
        const errs = {};
        if (!catForm.name.trim()) errs.name = 'Bắt buộc';
        setCatErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const submitCat = () => {
        if (!validateCat()) return;
        if (editingCat) {
            setCategories(prev => prev.map(c => c.id === editingCat.id ? { ...c, ...catForm } : c));
        } else {
            setCategories(prev => [...prev, { id: Date.now(), ...catForm }]);
        }
        closeCatModal();
    };

    const deleteCat = (id) => setCategories(prev => prev.filter(c => c.id !== id));

    /* ─── Filtered lists ─── */
    const filteredUnits = units.filter(u =>
        u.symbol.toLowerCase().includes(unitSearch.toLowerCase()) ||
        u.name.toLowerCase().includes(unitSearch.toLowerCase()) ||
        u.nameVi.toLowerCase().includes(unitSearch.toLowerCase())
    );

    const filteredCats = categories.filter(c =>
        c.name.toLowerCase().includes(catSearch.toLowerCase())
    );

    /* ─── Cuisine handlers ─── */
    const openAddCuisine = () => { setEditingCuisine(null); setCuisineForm(emptyCuisine); setCuisineErrors({}); setCuisineModal(true); };
    const openEditCuisine = (c) => { setEditingCuisine(c); setCuisineForm({ name: c.name, icon: c.icon, desc: c.desc }); setCuisineErrors({}); setCuisineModal(true); };
    const closeCuisineModal = () => { setCuisineModal(false); setEditingCuisine(null); };

    const validateCuisine = () => {
        const errs = {};
        if (!cuisineForm.name.trim()) errs.name = 'Bắt buộc';
        setCuisineErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const submitCuisine = () => {
        if (!validateCuisine()) return;
        if (editingCuisine) {
            setCuisines(prev => prev.map(c => c.id === editingCuisine.id ? { ...c, ...cuisineForm } : c));
        } else {
            setCuisines(prev => [...prev, { id: Date.now(), ...cuisineForm }]);
        }
        closeCuisineModal();
    };

    const deleteCuisine = (id) => setCuisines(prev => prev.filter(c => c.id !== id));

    const filteredCuisines = cuisines.filter(c =>
        c.name.toLowerCase().includes(cuisineSearch.toLowerCase())
    );

    /* ─── Reusable field ─── */
    const Field = ({ label, icon: Icon, error, children }) => (
        <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter flex items-center gap-1.5">
                {Icon && <Icon size={12} className="text-primary" />}
                {label}
            </label>
            {children}
            {error && <p className="text-[11px] text-red-500 font-medium">{error}</p>}
        </div>
    );

    const inputClass = "w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium text-black transition-all";

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Cơ cấu phân loại & Khác</h1>
                <p className="text-slate-500 text-sm">Quản lý đơn vị định lượng, phân loại món ăn và phong cách ẩm thực</p>
            </div>

            {/* Two-column grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* ════════════ LEFT: Đơn vị định lượng ════════════ */}
                <ProCard>
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                                <Scale size={20} />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-slate-800">Đơn vị định lượng</h2>
                                <p className="text-[11px] text-slate-400">{units.length} đơn vị</p>
                            </div>
                        </div>
                        <GradientButton variant="primary" className="gap-1.5 text-xs px-3 py-2" onClick={openAddUnit}>
                            <Plus size={14} />
                            <span>Thêm</span>
                        </GradientButton>
                    </div>

                    {/* Search */}
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                        <input
                            type="text"
                            placeholder="Tìm đơn vị..."
                            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                            value={unitSearch}
                            onChange={(e) => setUnitSearch(e.target.value)}
                        />
                    </div>

                    {/* Table */}
                    <div className="overflow-hidden rounded-xl border border-slate-100">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider font-bold">
                                    <th className="px-4 py-2.5 text-left">Ký hiệu</th>
                                    <th className="px-4 py-2.5 text-left">Tên tiếng Anh</th>
                                    <th className="px-4 py-2.5 text-left">Tên tiếng Việt</th>
                                    <th className="px-4 py-2.5 text-right w-20"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredUnits.map(u => (
                                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-4 py-2.5">
                                            <span className="inline-flex items-center justify-center min-w-[36px] px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-lg text-xs">
                                                {u.symbol}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5 font-medium text-slate-700">{u.name}</td>
                                        <td className="px-4 py-2.5 text-slate-500">{u.nameVi}</td>
                                        <td className="px-4 py-2.5 text-right">
                                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => openEditUnit(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                                    <Pencil size={13} />
                                                </button>
                                                <button onClick={() => deleteUnit(u.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all">
                                                    <Trash2 size={13} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredUnits.length === 0 && (
                                    <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400 text-xs italic">Không tìm thấy đơn vị nào</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </ProCard>

                {/* ════════════ RIGHT: Loại món ăn ════════════ */}
                <ProCard>
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                                <ChefHat size={20} />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-slate-800">Loại món ăn</h2>
                                <p className="text-[11px] text-slate-400">{categories.length} phân loại</p>
                            </div>
                        </div>
                        <GradientButton variant="primary" className="gap-1.5 text-xs px-3 py-2" onClick={openAddCat}>
                            <Plus size={14} />
                            <span>Thêm</span>
                        </GradientButton>
                    </div>

                    {/* Search */}
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                        <input
                            type="text"
                            placeholder="Tìm loại món..."
                            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                            value={catSearch}
                            onChange={(e) => setCatSearch(e.target.value)}
                        />
                    </div>

                    {/* Category cards */}
                    <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1 custom-scrollbar">
                        {filteredCats.map(cat => (
                            <div
                                key={cat.id}
                                className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:border-slate-200 hover:shadow-sm transition-all group"
                            >
                                {/* Color dot */}
                                <div
                                    className="w-3 h-3 rounded-full shrink-0 ring-2 ring-offset-1"
                                    style={{ backgroundColor: cat.color, ringColor: cat.color + '40' }}
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-800 truncate">{cat.name}</p>
                                    {cat.desc && <p className="text-[11px] text-slate-400 truncate">{cat.desc}</p>}
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                    <button onClick={() => openEditCat(cat)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                        <Pencil size={13} />
                                    </button>
                                    <button onClick={() => deleteCat(cat.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all">
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {filteredCats.length === 0 && (
                            <div className="py-8 text-center text-slate-400 text-xs italic">Không tìm thấy loại món nào</div>
                        )}
                    </div>
                </ProCard>
            </div>

            {/* ════════════ FULL WIDTH: Phong cách món ════════════ */}
            <ProCard>
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-violet-50 text-violet-600 rounded-xl">
                            <Globe size={20} />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-800">Phong cách món</h2>
                            <p className="text-[11px] text-slate-400">{cuisines.length} phong cách</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <input
                                type="text"
                                placeholder="Tìm phong cách..."
                                className="w-56 pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                value={cuisineSearch}
                                onChange={(e) => setCuisineSearch(e.target.value)}
                            />
                        </div>
                        <GradientButton variant="primary" className="gap-1.5 text-xs px-3 py-2" onClick={openAddCuisine}>
                            <Plus size={14} />
                            <span>Thêm</span>
                        </GradientButton>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                    {filteredCuisines.map(c => (
                        <div
                            key={c.id}
                            className="relative p-4 bg-white border border-slate-100 rounded-2xl hover:border-violet-200 hover:shadow-md transition-all group text-center"
                        >
                            <div className="text-3xl mb-2">{c.icon}</div>
                            <p className="text-sm font-bold text-slate-800">{c.name}</p>
                            {c.desc && <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{c.desc}</p>}

                            {/* Hover actions */}
                            <div className="absolute top-2 right-2 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openEditCuisine(c)} className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                    <Pencil size={12} />
                                </button>
                                <button onClick={() => deleteCuisine(c.id)} className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all">
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredCuisines.length === 0 && (
                        <div className="col-span-full py-8 text-center text-slate-400 text-xs italic">Không tìm thấy phong cách nào</div>
                    )}
                </div>
            </ProCard>

            {/* ════════════ UNIT MODAL ════════════ */}
            <Modal isOpen={unitModal} onClose={closeUnitModal} title={editingUnit ? 'Cập nhật đơn vị' : 'Thêm đơn vị mới'} className="max-w-md">
                <div className="space-y-4 p-1">
                    <Field label="Ký hiệu" icon={Beaker} error={unitErrors.symbol}>
                        <input
                            type="text"
                            placeholder="VD: kg, g, ml..."
                            value={unitForm.symbol}
                            onChange={(e) => setUnitForm(p => ({ ...p, symbol: e.target.value }))}
                            className={cn(inputClass, unitErrors.symbol && 'border-red-300 focus:ring-red-100')}
                        />
                    </Field>
                    <Field label="Tên tiếng Anh" icon={Tag} error={unitErrors.name}>
                        <input
                            type="text"
                            placeholder="VD: Kilogram, Gram..."
                            value={unitForm.name}
                            onChange={(e) => setUnitForm(p => ({ ...p, name: e.target.value }))}
                            className={cn(inputClass, unitErrors.name && 'border-red-300 focus:ring-red-100')}
                        />
                    </Field>
                    <Field label="Tên tiếng Việt" icon={Tag} error={unitErrors.nameVi}>
                        <input
                            type="text"
                            placeholder="VD: Ki-lô-gam, Gam..."
                            value={unitForm.nameVi}
                            onChange={(e) => setUnitForm(p => ({ ...p, nameVi: e.target.value }))}
                            className={cn(inputClass, unitErrors.nameVi && 'border-red-300 focus:ring-red-100')}
                        />
                    </Field>

                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                        <GradientButton variant="secondary" onClick={closeUnitModal}>
                            <X size={14} />
                            <span>Hủy</span>
                        </GradientButton>
                        <GradientButton variant="primary" onClick={submitUnit}>
                            <Check size={14} />
                            <span>{editingUnit ? 'Cập nhật' : 'Thêm'}</span>
                        </GradientButton>
                    </div>
                </div>
            </Modal>

            {/* ════════════ CATEGORY MODAL ════════════ */}
            <Modal isOpen={catModal} onClose={closeCatModal} title={editingCat ? 'Cập nhật loại món' : 'Thêm loại món mới'} className="max-w-md">
                <div className="space-y-4 p-1">
                    <Field label="Tên loại món" icon={ChefHat} error={catErrors.name}>
                        <input
                            type="text"
                            placeholder="VD: Món chính, Canh, Rau..."
                            value={catForm.name}
                            onChange={(e) => setCatForm(p => ({ ...p, name: e.target.value }))}
                            className={cn(inputClass, catErrors.name && 'border-red-300 focus:ring-red-100')}
                        />
                    </Field>
                    <Field label="Màu nhãn" icon={Tag}>
                        <div className="flex items-center gap-3">
                            <input
                                type="color"
                                value={catForm.color}
                                onChange={(e) => setCatForm(p => ({ ...p, color: e.target.value }))}
                                className="w-10 h-10 rounded-xl border border-slate-200 cursor-pointer p-0.5"
                            />
                            <span className="text-xs text-slate-400 font-mono">{catForm.color}</span>
                            {/* Quick color presets */}
                            <div className="flex gap-1.5 ml-auto">
                                {['#ef4444', '#f97316', '#f59e0b', '#22c55e', '#3b82f6', '#6366f1', '#a855f7', '#ec4899'].map(c => (
                                    <button
                                        key={c}
                                        onClick={() => setCatForm(p => ({ ...p, color: c }))}
                                        className={cn(
                                            "w-6 h-6 rounded-full border-2 transition-all hover:scale-110",
                                            catForm.color === c ? "border-slate-800 scale-110" : "border-transparent"
                                        )}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                        </div>
                    </Field>
                    <Field label="Mô tả (tùy chọn)">
                        <input
                            type="text"
                            placeholder="Mô tả ngắn về loại món..."
                            value={catForm.desc}
                            onChange={(e) => setCatForm(p => ({ ...p, desc: e.target.value }))}
                            className={inputClass}
                        />
                    </Field>

                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                        <GradientButton variant="secondary" onClick={closeCatModal}>
                            <X size={14} />
                            <span>Hủy</span>
                        </GradientButton>
                        <GradientButton variant="primary" onClick={submitCat}>
                            <Check size={14} />
                            <span>{editingCat ? 'Cập nhật' : 'Thêm'}</span>
                        </GradientButton>
                    </div>
                </div>
            </Modal>

            {/* ════════════ CUISINE MODAL ════════════ */}
            <Modal isOpen={cuisineModal} onClose={closeCuisineModal} title={editingCuisine ? 'Cập nhật phong cách' : 'Thêm phong cách mới'} className="max-w-md">
                <div className="space-y-4 p-1">
                    <Field label="Tên phong cách" icon={Globe} error={cuisineErrors.name}>
                        <input
                            type="text"
                            placeholder="VD: Món Âu, Món Hàn..."
                            value={cuisineForm.name}
                            onChange={(e) => setCuisineForm(p => ({ ...p, name: e.target.value }))}
                            className={cn(inputClass, cuisineErrors.name && 'border-red-300 focus:ring-red-100')}
                        />
                    </Field>
                    <Field label="Biểu tượng (emoji / cờ)" icon={Tag}>
                        <div className="flex items-center gap-3">
                            <input
                                type="text"
                                value={cuisineForm.icon}
                                onChange={(e) => setCuisineForm(p => ({ ...p, icon: e.target.value }))}
                                className={cn(inputClass, 'w-20 text-center text-2xl p-1.5')}
                            />
                            {/* Quick emoji presets */}
                            <div className="flex gap-1.5 flex-wrap">
                                {['🇻🇳', '🇪🇺', '🇰🇷', '🇯🇵', '🇨🇳', '🇹🇭', '🇮🇳', '🌍', '🇲🇽', '🇫🇷'].map(e => (
                                    <button
                                        key={e}
                                        onClick={() => setCuisineForm(p => ({ ...p, icon: e }))}
                                        className={cn(
                                            "w-8 h-8 rounded-lg border-2 text-lg flex items-center justify-center transition-all hover:scale-110",
                                            cuisineForm.icon === e ? "border-green-500 bg-green-50" : "border-slate-100 bg-white"
                                        )}
                                    >
                                        {e}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Field>
                    <Field label="Mô tả (tùy chọn)">
                        <input
                            type="text"
                            placeholder="Mô tả ngắn về phong cách..."
                            value={cuisineForm.desc}
                            onChange={(e) => setCuisineForm(p => ({ ...p, desc: e.target.value }))}
                            className={inputClass}
                        />
                    </Field>

                    <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                        <GradientButton variant="secondary" onClick={closeCuisineModal}>
                            <X size={14} />
                            <span>Hủy</span>
                        </GradientButton>
                        <GradientButton variant="primary" onClick={submitCuisine}>
                            <Check size={14} />
                            <span>{editingCuisine ? 'Cập nhật' : 'Thêm'}</span>
                        </GradientButton>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ClassificationManagement;
