import React, { useState, useEffect } from 'react';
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
    MapPin,
    Users as UsersIcon,
    Phone,
    User,
    CookingPot,
    Hash,
    Clock,
    AlertTriangle,
    Save,
    X,
    Upload,
    Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAddKitchen } from '@/hooks/useAddKitchen';
import { useKitchens } from '@/hooks/useKitchens';

// Mock initial data
const initialKitchens = [
    { id: 'K001', name: 'Bếp Ăn Nhà Máy A', address: 'KCN VSIP, Bình Dương', capacity: 2000, manager: 'Nguyễn Văn A', chef: 'Lê Hoàng M', phone: '0901234567', revenue: 1000000, status: 'Hoạt động', gates: 4, shifts: 3 },
    { id: 'K002', name: 'Bếp Ăn Nhà Máy B', address: 'KCN AMATA, Đồng Nai', capacity: 1500, manager: 'Trần Thị B', chef: 'Phạm Bình D', phone: '0907654321', revenue: 1500000, status: 'Hoạt động', gates: 3, shifts: 2 },
    { id: 'K003', name: 'Bếp Ăn Văn Phòng C', address: 'Quận 1, TP.HCM', capacity: 500, manager: 'Lê Văn C', chef: 'Võ Minh K', phone: '0912345678', revenue: 500000, status: 'Tạm ngưng', gates: 2, shifts: 2 },
];

// Mock data for managers and chefs
const mockManagers = [
    { id: 'M001', name: 'Nguyễn Văn A', phone: '0901234567', role: 'Quản lý' },
    { id: 'M002', name: 'Trần Thị B', phone: '0907654321', role: 'Quản lý' },
    { id: 'M003', name: 'Lê Văn C', phone: '0912345678', role: 'Quản lý' },
    { id: 'M004', name: 'Phạm Thị D', phone: '0913456789', role: 'Quản lý' },
    { id: 'M005', name: 'Hoàng Văn E', phone: '0914567890', role: 'Quản lý' },
];

const mockChefs = [
    { id: 'C001', name: 'Lê Hoàng M', phone: '0920111222', role: 'Đầu bếp trưởng' },
    { id: 'C002', name: 'Phạm Bình D', phone: '0920222333', role: 'Đầu bếp trưởng' },
    { id: 'C003', name: 'Võ Minh K', phone: '0920333444', role: 'Đầu bếp trưởng' },
    { id: 'C004', name: 'Trần Văn H', phone: '0920444555', role: 'Đầu bếp trưởng' },
    { id: 'C005', name: 'Nguyễn Thị L', phone: '0920555666', role: 'Đầu bếp trưởng' },
];

const KitchenManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch kitchens with pagination
    const {
        kitchens,
        isLoading,
        currentPage,
        totalPages,
        total,
        limit,
        nextPage,
        prevPage,
        refresh
    } = useKitchens(10);

    // Modal & Form States
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [editingKitchen, setEditingKitchen] = useState(null);
    const [formData, setFormData] = useState({});
    const [isChanged, setIsChanged] = useState(false);

    // Hook for adding kitchen
    const { addKitchen, isLoading: isAddingKitchen } = useAddKitchen();

    const handleEditClick = (kitchen) => {
        setEditingKitchen(kitchen);
        setFormData({ ...kitchen });
        setIsChanged(false);
        setIsEditModalOpen(true);
    };

    const handleAddClick = () => {
        setFormData({
            name: '',
            address: '',
            description: '',
            capacity: '',
            status: 'Hoạt động',
            // manager: '',
            // chef: '',
            // gates: '',
            // shifts: '',
            // phone: ''
        });
        setIsChanged(false);
        setIsAddModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setIsChanged(true);
    };

    const handleCloseRequest = () => {
        if (isChanged) {
            setIsConfirmModalOpen(true);
        } else {
            closeModals();
        }
    };

    const closeModals = () => {
        setIsEditModalOpen(false);
        setIsAddModalOpen(false);
        setIsConfirmModalOpen(false);
        setEditingKitchen(null);
        setFormData({});
        setIsChanged(false);
    };

    const handleSave = () => {
        setKitchensData(prev => prev.map(k => k.id === formData.id ? formData : k));
        setIsChanged(false);
        closeModals();
        // Here you would typically show a success toast
    };

    const handleAddSave = async () => {
        try {
            // Generate kitchen code from name (you can customize this logic)
            const code = formData.name
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
                .toUpperCase()
                .replace(/[^A-Z0-9\s]/g, '') // Remove special characters
                .split(' ')
                .map(word => word.charAt(0))
                .join('')
                .substring(0, 10) || 'KITCHEN';

            // Prepare request data according to backend structure
            const requestData = {
                name: formData.name,
                code: code,
                description: formData.description || '',
                address: formData.address || '',
            };

            // Call API
            const result = await addKitchen(requestData);

            if (result) {
                // On success, add to local state with additional UI fields
                const newKitchen = {
                    id: result.data?.id || `K${String(kitchensData.length + 1).padStart(3, '0')}`,
                    name: formData.name,
                    address: formData.address,
                    capacity: formData.capacity || 0,
                    manager: formData.manager,
                    chef: formData.chef,
                    phone: formData.phone || '',
                    revenue: 0,
                    status: formData.status,
                    gates: formData.gates || 0,
                    shifts: formData.shifts || 0,
                };

                setKitchensData(prev => [...prev, newKitchen]);
                setIsChanged(false);
                closeModals();
            }
        } catch (error) {
            console.error('Error adding kitchen:', error);
            // Error is already handled by the hook with toast
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Quản lý bếp</h1>
                    <p className="text-slate-500 text-sm">Quản lý danh sách các bếp ăn và thông tin vận hành.</p>
                </div>
                <div className='flex gap-2'>
                    <GradientButton variant="secondary">
                        <Upload size={18} />
                        <span>Xuất</span>
                    </GradientButton>
                    <GradientButton variant="primary" onClick={handleAddClick}>
                        <Plus size={18} />
                        <span>Thêm bếp mới</span>
                    </GradientButton>
                </div>
            </div>

            <ProCard>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm bếp theo tên hoặc mã..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="text-sm">
                            <Filter size={16} />
                            <span>Lọc trạng thái</span>
                        </GradientButton>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 uppercase">
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Mã Bếp</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Tên Bếp / Địa chỉ</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Sức chứa</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Quản lý</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Doanh thu</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Trạng thái</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="px-4 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                            <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : kitchens.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="px-4 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <CookingPot className="w-12 h-12 text-slate-300" />
                                            <p className="text-sm text-slate-500">Chưa có bếp ăn nào</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                kitchens.map((kitchen) => (
                                    <tr key={kitchen.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-4 py-4 text-sm font-semibold text-primary">{kitchen.id}</td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm font-bold text-slate-800">{kitchen.name}</div>
                                            <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                                                <MapPin size={12} />
                                                {kitchen.address}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-1.5">
                                                {/* <div className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                                                    <UsersIcon size={10} />
                                                    {kitchen.capacity.toLocaleString()}
                                                </div> */}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm font-medium text-slate-700">{kitchen.manager}</div>
                                            <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-1 font-mono">
                                                <Phone size={10} />
                                                {kitchen.phone}
                                            </div>
                                        </td>
                                        {/* <td className="px-4 py-4">
                                            <span className={cn(
                                                "inline-flex items-center px-2 py-1 rounded text-[13px] font-bold uppercase tracking-wider"
                                            )}>
                                                {kitchen.revenue.toLocaleString('vi-VN')} VNĐ
                                            </span>
                                        </td> */}
                                        <td className="px-4 py-4">
                                            <span className={cn(
                                                "inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                                                kitchen.status === 'Hoạt động' ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                                            )}>
                                                {kitchen.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all">
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleEditClick(kitchen)}
                                                    className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-blue-500 transition-all"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-red-500 transition-all">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-50">
                    <p className="text-xs text-slate-500">
                        Hiển thị <span className="font-bold text-slate-800">{((currentPage - 1) * limit) + 1}-{Math.min(currentPage * limit, total)}</span> / <span className="font-bold">{total}</span> kết quả
                    </p>
                    <div className="flex items-center gap-2">
                        <GradientButton
                            variant="secondary"
                            className="px-3 py-1 text-xs"
                            onClick={prevPage}
                            disabled={currentPage === 1 || isLoading}
                        >
                            Trước
                        </GradientButton>
                        <GradientButton variant="outline" className="px-3 py-1 text-xs bg-primary/10 border-primary/20">
                            {currentPage} / {totalPages || 1}
                        </GradientButton>
                        <GradientButton
                            variant="secondary"
                            className="px-3 py-1 text-xs"
                            onClick={nextPage}
                            disabled={currentPage >= totalPages || isLoading}
                        >
                            Sau
                        </GradientButton>
                    </div>
                </div>
            </ProCard>

            {/* Edit Kitchen Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={handleCloseRequest}
                title="Chỉnh sửa thông tin bếp"
                className="max-w-2xl"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tên bếp ăn</label>
                        <div className="relative group">
                            <CookingPot className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Địa chỉ</label>
                        <div className="relative group">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="address"
                                value={formData.address || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Sức chứa tối đa</label>
                        <div className="relative group">
                            <UsersIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="capacity"
                                value={formData.capacity || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Trạng thái</label>
                        <div className="relative">
                            <select
                                name="status"
                                value={formData.status || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                            >
                                <option value="Hoạt động">Hoạt động</option>
                                <option value="Tạm ngưng">Tạm ngưng</option>
                                <option value="Bảo trì">Bảo trì</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <Filter size={16} />
                            </div>
                        </div>
                    </div>

                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Quản lý bếp</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="manager"
                                value={formData.manager || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div> */}

                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Đầu bếp trưởng</label>
                        <div className="relative group">
                            <CookingPot className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="chef"
                                value={formData.chef || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div> */}

                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Số cửa phát</label>
                        <div className="relative group">
                            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="gates"
                                value={formData.gates || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Số ca phát</label>
                        <div className="relative group">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="shifts"
                                value={formData.shifts || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div> */}
                </div>

                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={handleCloseRequest}
                    >
                        Hủy bỏ
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1"
                        onClick={handleSave}
                    >
                        <Save size={18} />
                        Lưu thay đổi
                    </GradientButton>
                </div>
            </Modal>

            {/* Add Kitchen Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={handleCloseRequest}
                title="Thêm bếp mới"
                className="max-w-3xl"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Tên bếp ăn */}
                    <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Tên bếp ăn <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <CookingPot className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name || ''}
                                onChange={handleInputChange}
                                placeholder="Nhập tên bếp ăn..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div>

                    {/* Địa chỉ */}
                    <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Địa chỉ <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="address"
                                value={formData.address || ''}
                                onChange={handleInputChange}
                                placeholder="Nhập địa chỉ bếp ăn..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                            />
                        </div>
                    </div>

                    {/* Mô tả */}
                    <div className="space-y-1.5 col-span-2">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Mô tả
                        </label>
                        <div className="relative group">
                            <textarea
                                name="description"
                                value={formData.description || ''}
                                onChange={handleInputChange}
                                placeholder="Nhập mô tả về bếp ăn..."
                                rows="3"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium resize-none"
                            />
                        </div>
                    </div>

                    {/* Sức chứa */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Sức chứa tối đa <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <UsersIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="capacity"
                                value={formData.capacity || ''}
                                onChange={handleInputChange}
                                placeholder="Số người"
                                min="0"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div>

                    {/* Trạng thái */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Trạng thái <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                name="status"
                                value={formData.status || 'Hoạt động'}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                            >
                                <option value="Hoạt động">Hoạt động</option>
                                <option value="Tạm ngưng">Tạm ngưng</option>
                                <option value="Bảo trì">Bảo trì</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <Filter size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Quản lý bếp */}
                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Quản lý bếp <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10 pointer-events-none" size={18} />
                            <select
                                name="manager"
                                value={formData.manager || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                            >
                                {mockManagers.map(manager => (
                                    <option key={manager.id} value={manager.name}>
                                        {manager.name} - {manager.phone}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <Filter size={16} />
                            </div>
                        </div>
                    </div> */}

                    {/* Đầu bếp trưởng */}
                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Đầu bếp trưởng <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <CookingPot className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10 pointer-events-none" size={18} />
                            <select
                                name="chef"
                                value={formData.chef || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                            >
                                {mockChefs.map(chef => (
                                    <option key={chef.id} value={chef.name}>
                                        {chef.name} - {chef.phone}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <Filter size={16} />
                            </div>
                        </div>
                    </div> */}

                    {/* Số điện thoại */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Số điện thoại liên hệ
                        </label>
                        <div className="relative group">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone || ''}
                                onChange={handleInputChange}
                                placeholder="0901234567"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div>

                    {/* Số cửa phát */}
                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Số cửa phát
                        </label>
                        <div className="relative group">
                            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="gates"
                                value={formData.gates || ''}
                                onChange={handleInputChange}
                                placeholder="Số cửa"
                                min="0"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div> */}

                    {/* Số ca phát */}
                    {/* <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Số ca phát
                        </label>
                        <div className="relative group">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="number"
                                name="shifts"
                                value={formData.shifts || ''}
                                onChange={handleInputChange}
                                placeholder="Số ca"
                                min="0"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                            />
                        </div>
                    </div> */}
                </div>

                {/* Info note */}
                <div className="mt-6 p-4 bg-green-100 border border-green-200 rounded-xl">
                    <div className="flex gap-3">
                        <div className="flex-shrink-0">
                            <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                                <AlertTriangle size={16} />
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-green-900 mb-1">Lưu ý</h4>
                            <p className="text-xs text-green-700 leading-relaxed">
                                Các trường có dấu <span className="text-red-500 font-bold">*</span> là bắt buộc.
                                Vui lòng điền đầy đủ thông tin trước khi lưu.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-2 pt-4 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={handleCloseRequest}
                    >
                        Hủy bỏ
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1"
                        onClick={handleAddSave}
                    // disabled={!formData.name || !formData.address || !formData.capacity || !formData.manager || !formData.chef || isAddingKitchen}
                    >
                        <Save size={18} />
                        {isAddingKitchen ? 'Đang thêm...' : 'Thêm bếp mới'}
                    </GradientButton>
                </div>
            </Modal>

            {/* Confirmation Modal */}
            <Modal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                title="Xác nhận đóng"
                className="max-w-sm"
            >
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
                        <AlertTriangle size={32} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800">Bạn có thay đổi chưa lưu!</h4>
                        <p className="text-sm text-slate-500 mt-2">Dữ liệu bạn vừa nhập sẽ bị mất nếu không lưu. Bạn có chắc chắn muốn thoát?</p>
                    </div>
                    <div className="flex flex-col gap-2 pt-2">
                        <GradientButton variant="primary" onClick={handleSave}>
                            Lưu và thoát
                        </GradientButton>
                        <GradientButton variant="secondary" onClick={closeModals}>
                            Thoát không lưu
                        </GradientButton>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default KitchenManagement;
