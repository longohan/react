import { Avatar, Button } from "@nextui-org/react";
import { useLocation, useNavigate } from "react-router-dom";
// Import các icon tối giản cực hợp với phong cách kính
import { LayoutDashboard, Home, Wrench, FileText, Plus } from "lucide-react";

export default function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    // Danh sách các mục menu điều hướng
    const menuItems = [
        { name: "Tổng quan", path: "/", icon: <LayoutDashboard size={20} /> },
        { name: "Quản lý Phòng", path: "/rooms", icon: <Home size={20} /> },
        { name: "Dịch vụ", path: "/services", icon: <Wrench size={20} /> },
        { name: "Thanh toán / Hóa đơn", path: "/billing", icon: <FileText size={20} /> },
    ];

    return (
        <div className="w-69 h-full bg-white/21 sticky top 4 rounded-lg p-4 flex flex-col gap-6 shadow-2xl">
            <div className="flex p-3 items-center gap-3">
                <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
                    RMS
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-800 leading-tight">Boarding Hub</h2>
                    <p className="text-xs text-slate-500 font-medium">Management System</p>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`flex items-center gap-3 p-4 rounded-xl hover:shadow-sm font-medium transition-colors 
                                ${isActive ? 'text-blue-700 bg-white/80' : 'text-gray-500 hover:text-blue-700 hover:bg-white/40'}`}
                        >
                            {item.icon} {item.name}
                        </button>
                    )
                })}
            </div>
        </div>
    );
}