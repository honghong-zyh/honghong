import { 
  LayoutDashboard, 
  PieChart, 
  ShoppingBag, 
  ChevronDown 
} from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-[220px] bg-[#FFF0F3] h-full flex flex-col p-3">
      {/* Logo */}
      <div className="flex items-center gap-2 h-12">
        <span className="text-[#FF4D6D] font-bold text-xl">FastMoss</span>
        <span className="bg-[#FF4D6D] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
          NEW
        </span>
      </div>

      {/* Country Selector */}
      <div className="flex items-center justify-between bg-white rounded-lg h-9 px-3 mt-2 cursor-pointer">
        <span className="text-[#333333] text-sm">🇺🇸 美国</span>
        <ChevronDown size={16} className="text-[#666666]" />
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-1 mt-4">
        {/* 工作台 */}
        <div className="flex items-center gap-3 h-10 px-3 rounded-lg bg-[#FFE4E9] cursor-pointer">
          <LayoutDashboard size={18} className="text-[#FF4D6D]" />
          <span className="text-[#FF4D6D] text-sm font-medium">工作台</span>
        </div>

        {/* 品类大盘 */}
        <div className="flex items-center gap-3 h-10 px-3 rounded-lg hover:bg-white/50 cursor-pointer">
          <PieChart size={18} className="text-[#666666]" />
          <span className="text-[#666666] text-sm font-medium">品类大盘</span>
          <span className="bg-[#FF4D6D] text-white text-[9px] font-semibold px-1.5 py-0.5 rounded ml-auto">
            NEW
          </span>
        </div>

        {/* 商品 - Active */}
        <div className="flex items-center gap-3 h-10 px-3 rounded-lg bg-[#FF4D6D] cursor-pointer">
          <ShoppingBag size={18} className="text-white" />
          <span className="text-white text-sm font-medium">商品</span>
          <ChevronDown size={16} className="text-white ml-auto" />
        </div>

        {/* Sub Menu Items */}
        <div className="flex flex-col">
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            商品搜索
          </div>
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            销量榜
          </div>
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            新品榜
          </div>
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            全托管商品榜
          </div>
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            热推榜
          </div>
          <div className="flex items-center h-9 pl-[42px] text-[#666666] text-[13px] cursor-pointer hover:text-[#FF4D6D]">
            视频商品榜
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
