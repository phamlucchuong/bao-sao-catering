
import { ProCard } from "../enhanced/ProCard";
import { TrendingUp, TrendingDown } from "lucide-react";


const StatCard = ({ title, value, percentage, direction, icon: Icon, color, iconColor, onClick }) => {
    return (
        <ProCard onClick={onClick} className="cursor-pointer hover:shadow-md transition-shadow duration-200">
            <div className="flex justify-between items-start gap-4 w-full">
                <div>
                    <p className="text-sm text-slate-500 font-medium">{title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                    <div className="flex items-center gap-2">
                        {
                            direction
                                ? <div className="flex items-center gap-2 text-sm text-green-400 font-bold">
                                    <TrendingUp className='w-4 h-4' />
                                    {percentage}
                                </div>
                                : <div className="flex items-center gap-2 text-sm text-red-400 font-bold">
                                    <TrendingDown className='w-4 h-4' />
                                    {percentage}
                                </div>
                        }
                        <span className="text-xs text-slate-400"> vs tuần trước</span>
                    </div>
                </div>
                <div className={`rounded-lg ${color} w-10 h-10 flex items-center justify-center`}>
                    <Icon size={20} className={iconColor} />
                </div>
            </div>
        </ProCard>
    );
}

export default StatCard;