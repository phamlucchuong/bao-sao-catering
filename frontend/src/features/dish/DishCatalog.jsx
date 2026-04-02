import React, { useState, useEffect, useRef } from 'react';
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
    Utensils,
    Tag,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Apple,
    Soup,
    Cookie,
    Drumstick,
    Hop,
    Save,
    X,
    AlertTriangle,
    Scale,
    Layers,
    Activity,
    Download,
    Upload
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatCard from '@/components/ui/StatCard';

const initialDishes = [
    {
        id: 'D001',
        name: 'Thịt kho trứng',
        type: 'Món chính',
        cost: 12000,
        kcal: 1450,
        kitchen: 'Bếp A',
        status: 'Hoạt động',
        lastUpdated: '10/02/2026',
        ingredients: [
            { name: 'Thịt ba rọi', amount: '150g' },
            { name: 'Trứng vịt', amount: '1 quả' },
            { name: 'Nước mắm', amount: '10ml' }
        ]
    },
    {
        id: 'D002',
        name: 'Cá sốt bơ tỏi',
        type: 'Món chính',
        cost: 15000,
        kitchen: 'Bếp A',
        kcal: 1450,
        status: 'Hoạt động',
        lastUpdated: '10/02/2026',
        ingredients: [
            { name: 'Phi lê cá hồi', amount: '120g' },
            { name: 'Bơ lạt', amount: '20g' },
            { name: 'Tỏi bằm', amount: '10g' }
        ]
    },
    {
        id: 'D003',
        name: 'Đậu phụ sốt cà chua',
        type: 'Món phụ',
        cost: 5000,
        kitchen: 'Bếp A',
        kcal: 1450,
        status: 'Hoạt động',
        lastUpdated: '10/02/2026',
        ingredients: [
            { name: 'Đậu phụ', amount: '2 miếng' },
            { name: 'Cà chua', amount: '1 quả' },
            { name: 'Hành lá', amount: '5g' }
        ]
    },
    {
        id: 'D004',
        name: 'Rau muống xào tỏi',
        type: 'Rau/Canh',
        cost: 3000,
        kitchen: 'Tất cả',
        kcal: 1450,
        status: 'Hoạt động',
        lastUpdated: '09/02/2026',
        ingredients: [
            { name: 'Rau muống', amount: '200g' },
            { name: 'Tỏi bằm', amount: '15g' }
        ]
    },
    {
        id: 'D005',
        name: 'Canh bí đỏ thịt bằm',
        type: 'Rau/Canh',
        cost: 4500,
        kitchen: 'Bếp B',
        kcal: 1450,
        status: 'Chờ duyệt',
        lastUpdated: '08/02/2026',
        ingredients: [
            { name: 'Bí đỏ', amount: '100g' },
            { name: 'Thịt nạc bằm', amount: '30g' }
        ]
    },
];

// Mock data for suggestions
const availableIngredients = [
    'Thịt ba rọi', 'Thịt nạc dăm', 'Thịt bò phi lê', 'Thịt gà (đùi)', 'Cá hồi', 'Cá diêu hồng',
    'Trứng vịt', 'Trứng gà', 'Đậu phụ', 'Rau muống', 'Bí đỏ', 'Cà chua', 'Hành lá',
    'Tỏi bằm', 'Nước mắm', 'Bơ lạt', 'Đường cát', 'Muối i-ốt', 'Dầu ăn', 'Xì dầu'
];

const availableUnits = ['g', 'kg', 'ml', 'l', 'quả', 'miếng', 'bó', 'hũ', 'củ', 'tép'];

const DishCatalog = () => {
    const [dishesData, setDishesData] = useState(initialDishes);
    const [searchTerm, setSearchTerm] = useState('');
    const [startIndex, setStartIndex] = useState(0);
    const fileInputRef = useRef(null);

    // Modal & Form States
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [viewingDish, setViewingDish] = useState(null);
    const [isChanged, setIsChanged] = useState(false);

    // Autocomplete States
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(-1); // Index of active input

    const handleViewClick = (dish) => {
        setViewingDish(dish);
        setIsViewModalOpen(true);
    };

    const handleEditClick = (dish) => {
        // Parse "150g" into value and unit if possible, or just use as is for now
        const parsedIngredients = (dish.ingredients || []).map(ing => {
            const match = ing.amount.match(/^(\d+)\s*(.*)$/);
            return {
                name: ing.name,
                value: match ? match[1] : ing.amount,
                unit: match ? match[2] : 'g'
            };
        });
        setFormData({ ...dish, ingredients: parsedIngredients });
        setIsChanged(false);
        setIsEditModalOpen(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setIsChanged(true);
    };

    const handleIngredientNameChange = (index, value) => {
        const newIngredients = [...formData.ingredients];
        newIngredients[index].name = value;

        // Handle suggestions
        if (value.trim()) {
            const filtered = availableIngredients.filter(i =>
                i.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered);
            setShowSuggestions(index);
        } else {
            setSuggestions([]);
            setShowSuggestions(-1);
        }

        setFormData(prev => ({ ...prev, ingredients: newIngredients }));
        setIsChanged(true);
    };

    const selectSuggestion = (index, name) => {
        const newIngredients = [...formData.ingredients];
        newIngredients[index].name = name;
        setFormData(prev => ({ ...prev, ingredients: newIngredients }));
        setSuggestions([]);
        setShowSuggestions(-1);
    };

    const handleIngredientValueChange = (index, value) => {
        const newIngredients = [...formData.ingredients];
        newIngredients[index].value = value;
        setFormData(prev => ({ ...prev, ingredients: newIngredients }));
        setIsChanged(true);
    };

    const handleIngredientUnitChange = (index, unit) => {
        const newIngredients = [...formData.ingredients];
        newIngredients[index].unit = unit;
        setFormData(prev => ({ ...prev, ingredients: newIngredients }));
        setIsChanged(true);
    };

    const addIngredient = () => {
        setFormData(prev => ({
            ...prev,
            ingredients: [...prev.ingredients, { name: '', value: '', unit: 'g' }]
        }));
        setIsChanged(true);
    };

    const removeIngredient = (index) => {
        setFormData(prev => ({
            ...prev,
            ingredients: prev.ingredients.filter((_, i) => i !== index)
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

    const closeModals = () => {
        setIsEditModalOpen(false);
        setIsViewModalOpen(false);
        setIsConfirmModalOpen(false);
        setFormData({});
        setViewingDish(null);
        setIsChanged(false);
        setSuggestions([]);
        setShowSuggestions(-1);
    };

    const handleSave = () => {
        // Re-construct the string amount for the main data
        const savedIngredients = formData.ingredients.map(ing => ({
            name: ing.name,
            amount: `${ing.value}${ing.unit}`
        }));
        const dataToSave = { ...formData, ingredients: savedIngredients };
        setDishesData(prev => prev.map(d => d.id === dataToSave.id ? dataToSave : d));
        setIsChanged(false);
        closeModals();
    };

    const stats = [
        { title: "Tổng số món ăn", value: "24", icon: Drumstick, color: "bg-blue-500/10", iconColor: "text-blue-500", percentage: "10%", direction: true },
        { title: "Món chính", value: "21", icon: Utensils, color: "bg-primary/10", iconColor: "text-primary", percentage: "10%", direction: true },
        { title: "Món phụ", value: "21", icon: Cookie, color: "bg-primary/10", iconColor: "text-primary", percentage: "10%", direction: true },
        { title: "Món canh", value: "21", icon: Soup, color: "bg-primary/10", iconColor: "text-primary", percentage: "10%", direction: true },
        { title: "Món rau", value: "21", icon: Hop, color: "bg-primary/10", iconColor: "text-primary", percentage: "10%", direction: true },
        { title: "Tráng miệng", value: "3", icon: Apple, color: "bg-red-500/10", iconColor: "text-red-500", percentage: "10%", direction: false },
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
                    <h1 className="text-2xl font-bold text-slate-800">Danh mục món ăn</h1>
                    <p className="text-slate-500 text-sm">Quản lý thư viện món ăn và định lượng công thức.</p>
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
                    <GradientButton variant="primary">
                        <Plus size={18} />
                        <span>Thêm món mới</span>
                    </GradientButton>

                </div>
            </div>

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
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm món theo tên hoặc mã..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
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
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Mã Món</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider">Tên Món Ăn</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Loại</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Giá vốn</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Tổng Kcal</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Bếp ăn</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase">Trạng thái</th>
                                <th className="px-4 py-3 text-[10px] font-bold text-slate-400 tracking-wider uppercase text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {dishesData.map((dish) => (
                                <tr key={dish.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-4 py-4 text-sm font-semibold text-primary">{dish.id}</td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm font-bold text-slate-800">{dish.name}</div>
                                        <div className="text-[10px] text-slate-400 mt-1 uppercase font-mono tracking-tighter">Cập nhật: {dish.lastUpdated}</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                            {dish.type}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm font-bold text-slate-700">{dish.cost.toLocaleString()}đ</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm text-slate-600 font-medium">{dish.kcal.toLocaleString()} kcal</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="text-sm text-slate-600 font-medium">{dish.kitchen}</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={cn(
                                            "inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                                            dish.status === 'Hoạt động' ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-600"
                                        )}>
                                            {dish.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <button
                                                onClick={() => handleViewClick(dish)}
                                                className="p-1.5 hover:bg-white hover:shadow-sm rounded-md text-slate-400 hover:text-primary transition-all"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleEditClick(dish)}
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
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-50">
                    <p className="text-xs text-slate-500">Hiển thị <span className="font-bold text-slate-800">1-{dishesData.length}</span> / <span className="font-bold">1,280</span> kết quả</p>
                    <div className="flex items-center gap-2">
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs" disabled>Trước</GradientButton>
                        <GradientButton variant="outline" className="px-3 py-1 text-xs bg-primary/10 border-primary/20">1</GradientButton>
                        <GradientButton variant="secondary" className="px-3 py-1 text-xs">Sau</GradientButton>
                    </div>
                </div>
            </ProCard>

            {/* View Dish Modal */}
            <Modal
                isOpen={isViewModalOpen}
                onClose={closeModals}
                title="Thông tin món ăn"
                className="max-w-xl"
            >
                {viewingDish && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                <Utensils size={32} />
                            </div>
                            <div>
                                <div className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 px-2 py-0.5 bg-primary/5 rounded-full w-fit">
                                    {viewingDish.id}
                                </div>
                                <h4 className="text-xl font-bold text-slate-800">{viewingDish.name}</h4>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Loại món</div>
                                <div className="flex items-center gap-2">
                                    <Layers size={14} className="text-slate-400" />
                                    <span className="text-sm font-bold text-slate-700">{viewingDish.type}</span>
                                </div>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Trạng thái</div>
                                <div className="flex items-center gap-2">
                                    <Activity size={14} className="text-slate-400" />
                                    <span className={cn(
                                        "text-sm font-bold",
                                        viewingDish.status === 'Hoạt động' ? "text-primary" : "text-amber-500"
                                    )}>{viewingDish.status}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="text-xs font-bold text-slate-500 uppercase ml-1 flex items-center gap-2">
                                <Tag size={14} />
                                <span>Thành phần & Định lượng</span>
                            </div>
                            <div className="bg-white border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-50 shadow-sm">
                                {viewingDish.ingredients?.map((ing, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                                            <span className="text-sm font-medium text-slate-700">{ing.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200">
                                                {ing.amount}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                            <GradientButton
                                variant="primary"
                                className="w-full"
                                onClick={closeModals}
                            >
                                Đóng
                            </GradientButton>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Edit Dish Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={handleCloseRequest}
                title="Chỉnh sửa chi tiết món ăn"
                className="max-w-2xl"
            >
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5 col-span-2 md:col-span-1">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Tên món ăn</label>
                            <div className="relative group">
                                <Utensils className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name || ''}
                                    onChange={handleInputChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Loại món</label>
                            <div className="relative">
                                <select
                                    name="type"
                                    value={formData.type || ''}
                                    onChange={handleInputChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none"
                                >
                                    <option value="Món chính">Món chính</option>
                                    <option value="Món phụ">Món phụ</option>
                                    <option value="Rau/Canh">Rau/Canh</option>
                                    <option value="Tráng miệng">Tráng miệng</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <Layers size={16} />
                                </div>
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
                                    <option value="Chờ duyệt">Chờ duyệt</option>
                                    <option value="Tạm ngưng">Tạm ngưng</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <Activity size={16} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Thành phần & Định lượng</label>
                            <button
                                onClick={addIngredient}
                                className="text-primary hover:text-primary-dark text-xs font-bold flex items-center gap-1 transition-colors"
                            >
                                <Plus size={14} />
                                Thêm thành phần
                            </button>
                        </div>

                        <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar pr-1">
                            {formData.ingredients?.map((ing, idx) => (
                                <div key={idx} className="flex items-center gap-2 group animate-in slide-in-from-right-2 duration-200 relative">
                                    <div className="flex-1 relative">
                                        <input
                                            type="text"
                                            placeholder="Tên nguyên liệu"
                                            value={ing.name}
                                            onChange={(e) => handleIngredientNameChange(idx, e.target.value)}
                                            onFocus={() => ing.name && handleIngredientNameChange(idx, ing.name)}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />

                                        {/* Autocomplete Suggestions */}
                                        {showSuggestions === idx && suggestions.length > 0 && (
                                            <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-[60] py-1 max-h-40 overflow-y-auto no-scrollbar animate-in fade-in zoom-in-95 duration-200">
                                                {suggestions.map((s, sIdx) => (
                                                    <button
                                                        key={sIdx}
                                                        onClick={() => selectSuggestion(idx, s)}
                                                        className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors font-medium border-b border-slate-50 last:border-0"
                                                    >
                                                        {s}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1 w-48 shrink-0">
                                        <div className="relative flex-1">
                                            <Scale className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                                            <input
                                                type="text"
                                                placeholder="Lượng"
                                                value={ing.value}
                                                onChange={(e) => handleIngredientValueChange(idx, e.target.value)}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-7 pr-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium font-mono"
                                            />
                                        </div>
                                        <div className="relative w-20">
                                            <select
                                                value={ing.unit}
                                                onChange={(e) => handleIngredientUnitChange(idx, e.target.value)}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold appearance-none text-slate-600"
                                            >
                                                {availableUnits.map(unit => (
                                                    <option key={unit} value={unit}>{unit}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                <ChevronDown size={14} />
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeIngredient(idx)}
                                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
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
                            Lưu thông tin
                        </GradientButton>
                    </div>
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
                        <p className="text-sm text-slate-500 mt-2">Dữ liệu công thức vừa nhập sẽ bị mất nếu không lưu. Bạn có chắc chắn muốn thoát?</p>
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

export default DishCatalog;
