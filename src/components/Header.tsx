import { Search, LayoutGrid } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white h-14 px-5 flex items-center justify-between">
      {/* Search Area */}
      <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-full h-9 px-4 w-80">
        <Search size={16} className="text-[#999999]" />
        <span className="text-[#999999] text-sm">输入要搜索的内容</span>
      </div>

      {/* Right Area */}
      <div className="flex items-center gap-4">
        {/* Mini Icon */}
        <LayoutGrid size={18} className="text-[#666666] cursor-pointer" />

        {/* Upgrade Button */}
        <button className="bg-[#FF4D6D] text-white text-[13px] font-medium h-8 px-4 rounded-full hover:bg-[#FF3D5D] transition-colors">
          升级会员
        </button>

        {/* User Info */}
        <div className="flex items-center gap-2">
          <span className="text-[#333333] text-sm">FM1151912</span>
          <span className="text-[#FF4D6D] text-[11px]">已到期</span>
        </div>

        {/* Language */}
        <span className="text-[#333333] text-sm cursor-pointer">中文 ▼</span>
      </div>
    </header>
  );
};

export default Header;
