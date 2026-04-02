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
    Shield,
    Users,
    UserX,
    UserRoundCheck,
    Upload,
    Save,
    X,
    Mail,
    User as UserIcon,
    Lock,
    Loader2,
    AlertTriangle
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import { cn } from '@/lib/utils';
import { useUsers } from '@/hooks/useUsers';
import { useCreateUser } from '@/hooks/useCreateUser';
import { useUpdateUser } from '@/hooks/useUpdateUser';
import { useDeleteUser } from '@/hooks/useDeleteUser';

const UserManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch users with pagination
    const { users, isLoading, currentPage, totalPages, total, limit, nextPage, prevPage, refresh } = useUsers(10);

    // Hooks for CRUD operations
    const { createUser, isLoading: isCreating } = useCreateUser();
    const { updateUser, isLoading: isUpdating } = useUpdateUser();
    const { deleteUser, isLoading: isDeleting } = useDeleteUser();

    // Modal states
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    // Form data
    const [formData, setFormData] = useState({});
    const [editingUser, setEditingUser] = useState(null);
    const [deletingUser, setDeletingUser] = useState(null);
    const [isChanged, setIsChanged] = useState(false);

    // Handlers
    const handleAddClick = () => {
        setFormData({
            email: '',
            username: '',
            password: '',
            fullname: ''
        });
        setIsChanged(false);
        setIsAddModalOpen(true);
    };

    const handleEditClick = (user) => {
        setEditingUser(user);
        setFormData({
            full_name: user.fullname || user.full_name || '',
            is_active: user.is_active !== undefined ? user.is_active : true
        });
        setIsChanged(false);
        setIsEditModalOpen(true);
    };

    const handleDeleteClick = (user) => {
        setDeletingUser(user);
        setIsDeleteModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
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
        setIsAddModalOpen(false);
        setIsEditModalOpen(false);
        setIsDeleteModalOpen(false);
        setIsConfirmModalOpen(false);
        setEditingUser(null);
        setDeletingUser(null);
        setFormData({});
        setIsChanged(false);
    };

    const handleAddSave = async () => {
        try {
            const result = await createUser(formData);
            if (result) {
                refresh();
                closeModals();
            }
        } catch (error) {
            console.error('Error creating user:', error);
        }
    };

    const handleEditSave = async () => {
        try {
            const result = await updateUser(editingUser.id, formData);
            if (result) {
                refresh();
                closeModals();
            }
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    const handleDeleteConfirm = async () => {
        try {
            const result = await deleteUser(deletingUser.id);
            if (result) {
                refresh();
                closeModals();
            }
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    // Filter users locally based on search term
    const filteredUsers = (Array.isArray(users) ? users : []).filter(user =>
        (user.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.username || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Người dùng</h1>
                    <p className="text-slate-500 text-sm">Quản lý tài khoản, phân quyền và bếp hoạt động.</p>
                </div>
                <div className="flex gap-2">
                    <GradientButton variant="secondary">
                        <Upload size={18} />
                        <span>Xuất</span>
                    </GradientButton>
                    <GradientButton variant="primary" onClick={handleAddClick}>
                        <Plus size={18} />
                        <span>Thêm người dùng</span>
                    </GradientButton>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
                <StatCard title="Tổng số người dùng" value={total.toString()} icon={Users} color="bg-blue-500/10" iconColor="text-blue-500" percentage="10%" direction={true} />
                <StatCard title="Đang hoạt động" value={users.filter(u => u.is_active).length.toString()} icon={UserRoundCheck} color="bg-primary/10" iconColor="text-primary" percentage="10%" direction={true} />
                <StatCard title="Ngừng hoạt động" value={users.filter(u => !u.is_active).length.toString()} icon={UserX} color="bg-red-500/10" iconColor="text-red-500" percentage="10%" direction={false} />
            </div>

            <ProCard>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm người dùng..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="text-sm">
                            <Shield size={16} />
                            <span>Vai trò</span>
                        </GradientButton>
                        <GradientButton variant="secondary" className="text-sm">
                            <Filter size={16} />
                            <span>Bếp ăn</span>
                        </GradientButton>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 uppercase">
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Người dùng</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Vai trò</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Bếp hoạt động</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Trạng thái</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Đăng nhập cuối</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="6" className="px-4 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                            <p className="text-sm text-slate-500">Đang tải dữ liệu...</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-4 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <Users className="w-12 h-12 text-slate-300" />
                                            <p className="text-sm text-slate-500">Chưa có người dùng nào</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                                                    {(user.fullname || user.full_name || user.username || 'U').charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-800">{user.full_name || user.username}</div>
                                                    <div className="text-xs text-slate-400">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-indigo-50 text-indigo-600 border-indigo-100">
                                                {user.username === 'admin' ? 'Admin' : 'User'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm text-slate-600 font-medium">{user.kitchen || 'Tất cả'}</div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn(
                                                    "w-1.5 h-1.5 rounded-full shrink-0",
                                                    user.is_active ? "bg-primary animate-pulse" : "bg-slate-300"
                                                )} />
                                                <span className="text-xs font-medium text-slate-700">
                                                    {user.is_active ? 'Hoạt động' : 'Tạm ngưng'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="text-[10px] text-slate-500 font-mono italic">
                                                {user.created_at ? new Date(user.created_at).toLocaleString('vi-VN') : '-'}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <button className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all">
                                                    <Eye size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleEditClick(user)}
                                                    className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-blue-500 transition-all"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteClick(user)}
                                                    className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-red-500 transition-all"
                                                >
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

            {/* Add User Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={handleCloseRequest}
                title="Thêm người dùng mới"
                className="max-w-2xl"
            >
                <div className="grid grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                placeholder="user@example.com"
                            />
                        </div>
                    </div>

                    {/* Username */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Tên đăng nhập <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="username"
                                value={formData.username || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                placeholder="username"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">
                            Mật khẩu <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {/* Full Name */}
                    <div className="col-span-2 space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Họ và tên</label>
                        <div className="relative group">
                            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="fullname"
                                value={formData.fullname || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                placeholder="Nguyễn Văn A"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={handleCloseRequest}
                        disabled={isCreating}
                    >
                        <X size={18} />
                        Hủy
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1"
                        onClick={handleAddSave}
                        disabled={!formData.email || !formData.username || !formData.password || isCreating}
                    >
                        <Save size={18} />
                        {isCreating ? 'Đang thêm...' : 'Thêm người dùng'}
                    </GradientButton>
                </div>
            </Modal>

            {/* Edit User Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={handleCloseRequest}
                title="Chỉnh sửa người dùng"
                className="max-w-2xl"
            >
                <div className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Họ và tên</label>
                        <div className="relative group">
                            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                name="full_name"
                                value={formData.full_name || ''}
                                onChange={handleInputChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                placeholder="Nguyễn Văn A"
                            />
                        </div>
                    </div>

                    {/* Active Status */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Trạng thái</label>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                            <input
                                type="checkbox"
                                name="is_active"
                                checked={formData.is_active || false}
                                onChange={handleInputChange}
                                className="w-4 h-4 text-primary bg-white border-slate-300 rounded focus:ring-primary focus:ring-2"
                            />
                            <span className="text-sm font-medium text-slate-700">Tài khoản đang hoạt động</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={handleCloseRequest}
                        disabled={isUpdating}
                    >
                        <X size={18} />
                        Hủy
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1"
                        onClick={handleEditSave}
                        disabled={isUpdating}
                    >
                        <Save size={18} />
                        {isUpdating ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </GradientButton>
                </div>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Xác nhận xóa"
                className="max-w-md"
            >
                <div className="flex flex-col items-center gap-4 py-4">
                    <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                    <div className="text-center">
                        <h3 className="text-lg font-bold text-slate-800 mb-2">Xóa người dùng?</h3>
                        <p className="text-sm text-slate-600">
                            Bạn có chắc chắn muốn xóa người dùng <span className="font-bold">{deletingUser?.fullname || deletingUser?.username}</span>?
                            <br />
                            Hành động này không thể hoàn tác.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={() => setIsDeleteModalOpen(false)}
                        disabled={isDeleting}
                    >
                        <X size={18} />
                        Hủy
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1 bg-red-500 hover:bg-red-600"
                        onClick={handleDeleteConfirm}
                        disabled={isDeleting}
                    >
                        <Trash2 size={18} />
                        {isDeleting ? 'Đang xóa...' : 'Xóa người dùng'}
                    </GradientButton>
                </div>
            </Modal>

            {/* Discard Changes Confirmation Modal */}
            <Modal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                title="Xác nhận hủy"
                className="max-w-md"
            >
                <div className="py-4">
                    <p className="text-sm text-slate-600">
                        Bạn có thay đổi chưa được lưu. Bạn có chắc chắn muốn hủy?
                    </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-100">
                    <GradientButton
                        variant="secondary"
                        className="flex-1"
                        onClick={() => setIsConfirmModalOpen(false)}
                    >
                        Tiếp tục chỉnh sửa
                    </GradientButton>
                    <GradientButton
                        variant="primary"
                        className="flex-1"
                        onClick={closeModals}
                    >
                        Hủy thay đổi
                    </GradientButton>
                </div>
            </Modal>
        </div>
    );
};

export default UserManagement;
