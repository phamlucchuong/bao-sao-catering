import React, { useRef, useState } from 'react';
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
    ShoppingBasket,
    TrendingDown,
    TrendingUp,
    Scale,
    Download,
    Upload,
    Tag,
    Flame,
    Package
} from 'lucide-react';
import { cn } from '@/lib/utils';

const unitOptions = [
    { value: 'kg', label: 'Kilogram (kg)' },
    { value: 'g', label: 'Gram (g)' },
    { value: 'lít', label: 'Lít' },
    { value: 'ml', label: 'Mililít (ml)' },
    { value: 'quả', label: 'Quả' },
    { value: 'bó', label: 'Bó' },
    { value: 'gói', label: 'Gói' },
    { value: 'hộp', label: 'Hộp' },
    { value: 'chai', label: 'Chai' },
    { value: 'lon', label: 'Lon' },
];

const categoryOptions = [
    { value: 'Thực phẩm tươi', label: 'Thực phẩm tươi' },
    { value: 'Thực phẩm khô', label: 'Thực phẩm khô' },
    { value: 'Hải sản', label: 'Hải sản' },
    { value: 'Rau củ', label: 'Rau củ' },
    { value: 'Lương thực', label: 'Lương thực' },
    { value: 'Gia vị', label: 'Gia vị' },
    { value: 'Đồ uống', label: 'Đồ uống' },
    { value: 'Khác', label: 'Khác' },
];

const ingredients = [
    { id: 'I001', name: 'Thịt heo nạc dăm', unit: 'kg', kcal: 200, price: 120000, trend: 'down', category: 'Thực phẩm tươi', lastUpdated: '10/02/2026' },
    { id: 'I002', name: 'Trứng gà ta', unit: 'quả', kcal: 150, price: 3500, trend: 'up', category: 'Thực phẩm khô', lastUpdated: '10/02/2026' },
    { id: 'I003', name: 'Cá điêu hồng', unit: 'kg', kcal: 120, price: 65000, trend: 'neutral', category: 'Hải sản', lastUpdated: '09/02/2026' },
    { id: 'I004', name: 'Rau muống', unit: 'kg', kcal: 50, price: 15000, trend: 'down', category: 'Rau củ', lastUpdated: '10/02/2026' },
    { id: 'I005', name: 'Gạo thơm lài', unit: 'kg', kcal: 350, price: 22000, trend: 'neutral', category: 'Lương thực', lastUpdated: '05/02/2026' },
];

const emptyForm = { name: '', unit: '', kcal: '', category: '' };

const IngredientManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const fileInputRef = useRef(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [formData, setFormData] = useState(emptyForm);
    const [formErrors, setFormErrors] = useState({});

    const handleOpenAddModal = () => {
        setFormData(emptyForm);
        setFormErrors({});
        setIsAddModalOpen(true);
    };

    const handleCloseAddModal = () => {
        setIsAddModalOpen(false);
    };

    const handleFormChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error on change
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.name.trim()) errors.name = 'Vui lòng nhập tên nguyên liệu';
        if (!formData.unit) errors.unit = 'Vui lòng chọn đơn vị';
        if (!formData.kcal || Number(formData.kcal) < 0) errors.kcal = 'Vui lòng nhập Kcal hợp lệ';
        if (!formData.category) errors.category = 'Vui lòng chọn phân loại';
        return errors;
    };

    const handleSubmitAdd = () => {
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        // TODO: Call API to save ingredient
        console.log('New ingredient:', formData);
        setIsAddModalOpen(false);
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            console.log("Selected file for import:", file.name);
            // Here you would typically use a library like xlsx or send to backend
            alert(`Đã chọn file: ${file.name}. Tính năng xử lý dữ liệu Excel sẽ được cập nhật ở phiên bản tiếp theo.`);
            // Reset input so the same file can be picked again
            e.target.value = '';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Kiểm soát nguyên liệu</h1>
                    <p className="text-slate-500 text-sm">Quản lý giá cả và định mức nguyên liệu đầu vào.</p>
                </div>
                <div className='flex gap-2'>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".xlsx, .xls, .csv"
                        onChange={handleFileChange}
                    />
                    <GradientButton variant="secondary" onClick={handleImportClick}>
                        <Download size={18} />
                        <span>Nhập</span>
                    </GradientButton>
                    <GradientButton variant="secondary">
                        <Upload size={18} />
                        <span>Xuất</span>
                    </GradientButton>
                    <GradientButton variant="primary" onClick={handleOpenAddModal}>
                        <Plus size={18} />
                        <span>Nhập nguyên liệu</span>
                    </GradientButton>
                </div>
            </div>

            <ProCard>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm nguyên liệu..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="text-sm">
                            <Filter size={16} />
                            <span>Phân loại</span>
                        </GradientButton>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 uppercase">
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Mã NL</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Tên Nguyên Liệu</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Đơn vị</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Giá / Đơn vị</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Kcal / 100g</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Xu hướng</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Phân loại</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {ingredients.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-4 py-4 text-sm font-semibold text-primary">{item.id}</td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm font-bold text-slate-800">{item.name}</div>
                                        <div className="text-[10px] text-slate-400 mt-1 uppercase font-mono tracking-tighter">Cập nhật: {item.lastUpdated}</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                            <Scale size={14} className="text-slate-400" />
                                            {item.unit}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm font-bold text-slate-700">{item.price.toLocaleString()}đ</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="text-xs text-slate-700">{item.kcal.toLocaleString()} kcal</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        {item.trend === 'up' ? (
                                            <div className="flex items-center gap-1 text-red-500 text-xs font-bold">
                                                <TrendingUp size={14} />
                                                <span>+2%</span>
                                            </div>
                                        ) : item.trend === 'down' ? (
                                            <div className="flex items-center gap-1 text-green-500 text-xs font-bold">
                                                <TrendingDown size={14} />
                                                <span>-5%</span>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400 text-xs">—</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all">
                                                <Eye size={16} />
                                            </button>
                                            <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-blue-500 transition-all">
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
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-50">
                    <p className="text-xs text-slate-500">Hiển thị <span className="font-bold text-slate-800">1-5</span> / <span className="font-bold">450</span> kết quả</p>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs" disabled>Trước</GradientButton>
                        <GradientButton variant="outline" className="px-3 py-1 text-xs bg-primary/10 border-primary/20">1</GradientButton>
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs">Sau</GradientButton>
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs">Đến trang</GradientButton>
                    </div>
                </div>
            </ProCard>

            {/* Add Ingredient Modal */}
            <Modal isOpen={isAddModalOpen} onClose={handleCloseAddModal} title="Thêm nguyên liệu mới">
                <div className="space-y-5">
                    {/* Tên nguyên liệu */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <ShoppingBasket size={15} className="text-primary" />
                            Tên nguyên liệu <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="VD: Thịt heo nạc dăm"
                            value={formData.name}
                            onChange={(e) => handleFormChange('name', e.target.value)}
                            className={cn(
                                "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                formErrors.name ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200'
                            )}
                        />
                        {formErrors.name && <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">{formErrors.name}</p>}
                    </div>

                    {/* Row: Đơn vị + Kcal */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Đơn vị */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                <Scale size={15} className="text-primary" />
                                Đơn vị <span className="text-red-400">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    value={formData.unit}
                                    onChange={(e) => handleFormChange('unit', e.target.value)}
                                    className={cn(
                                        "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer",
                                        formErrors.unit ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200',
                                        !formData.unit && 'text-slate-400'
                                    )}
                                >
                                    <option value="" disabled>Chọn đơn vị</option>
                                    {unitOptions.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                                <Package size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                            {formErrors.unit && <p className="text-xs text-red-500 mt-1.5">{formErrors.unit}</p>}
                        </div>

                        {/* Kcal / Đơn vị */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                <Flame size={15} className="text-primary" />
                                Kcal / Đơn vị <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="VD: 200"
                                value={formData.kcal}
                                onChange={(e) => handleFormChange('kcal', e.target.value)}
                                className={cn(
                                    "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400",
                                    formErrors.kcal ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200'
                                )}
                            />
                            {formErrors.kcal && <p className="text-xs text-red-500 mt-1.5">{formErrors.kcal}</p>}
                        </div>
                    </div>

                    {/* Phân loại */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Tag size={15} className="text-primary" />
                            Phân loại <span className="text-red-400">*</span>
                        </label>
                        <div className="relative">
                            <select
                                value={formData.category}
                                onChange={(e) => handleFormChange('category', e.target.value)}
                                className={cn(
                                    "w-full bg-slate-50 border rounded-lg py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer",
                                    formErrors.category ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-slate-200',
                                    !formData.category && 'text-slate-400'
                                )}
                            >
                                <option value="" disabled>Chọn phân loại</option>
                                {categoryOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                            <Filter size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                        </div>
                        {formErrors.category && <p className="text-xs text-red-500 mt-1.5">{formErrors.category}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                        <GradientButton variant="secondary" onClick={handleCloseAddModal}>
                            Hủy bỏ
                        </GradientButton>
                        <GradientButton variant="primary" onClick={handleSubmitAdd}>
                            <Plus size={16} />
                            <span>Thêm nguyên liệu</span>
                        </GradientButton>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default IngredientManagement;
