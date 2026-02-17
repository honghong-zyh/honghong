const Banner = () => {
  return (
    <div 
      className="h-12 px-5 flex items-center justify-between"
      style={{
        background: 'linear-gradient(90deg, #FF6B9D 0%, #FF8E53 100%)'
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <span className="text-white text-sm font-bold">AI 时代!</span>
        <button className="bg-white text-[#FF6B9D] text-xs font-semibold h-7 px-4 rounded-full hover:bg-opacity-90 transition-colors">
          立即体验
        </button>
      </div>

      {/* Center */}
      <div className="flex items-center gap-2">
        <span className="text-white font-bold text-base">FastMoss</span>
        <span className="text-white text-sm font-medium">FastMoss AI Agent 智能决策系统</span>
      </div>

      {/* Right */}
      <div className="text-white text-xs">
        帮你搞定选品、爆款素材和投放策略，立刻拿到可执行的增长方案
      </div>
    </div>
  );
};

export default Banner;
