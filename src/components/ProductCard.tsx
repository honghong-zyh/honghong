import { Star, Trophy, Flame, Users, ChevronRight } from 'lucide-react';

const ProductCard = () => {
  return (
    <div className="bg-white rounded-xl p-6 flex gap-6 h-[280px]">
      {/* Product Image Section */}
      <div className="w-[200px] flex flex-col gap-3">
        <div className="w-[180px] h-[180px] bg-[#6B46C1] rounded-lg flex-shrink-0"></div>
        {/* Thumbnails */}
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 bg-[#6B46C1] rounded"></div>
          <div className="w-12 h-12 bg-[#4C1D95] rounded"></div>
          <div className="w-12 h-12 bg-[#3730A3] rounded"></div>
          <ChevronRight size={20} className="text-[#999999]" />
        </div>
      </div>

      {/* Product Info Section */}
      <div className="flex-1 flex flex-col gap-3">
        {/* Title */}
        <h2 className="text-[#333333] text-base font-semibold leading-relaxed">
          DRDENT Purple Teeth Whitening Strips - 7/21 Whitening Sessions - Safe for Enamel - Non Sensitive Teeth Whitening - Peroxide-Free
        </h2>

        {/* Tags */}
        <div className="flex items-center gap-2">
          <span className="text-[#666666] text-xs">美妆个护 / 鼻子口腔护理 / 牙齿美白</span>
          <span className="bg-[#FFF0F3] text-[#FF4D6D] text-[11px] px-2 py-0.5 rounded-full">SKU库存</span>
          <span className="bg-[#E0F2FE] text-[#0284C7] text-[11px] px-2 py-0.5 rounded-full">AI榜单优化</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <Star size={16} className="text-[#FBBF24] fill-[#FBBF24]" />
            <Star size={16} className="text-[#FBBF24] fill-[#FBBF24]" />
            <Star size={16} className="text-[#FBBF24] fill-[#FBBF24]" />
            <Star size={16} className="text-[#FBBF24] fill-[#FBBF24]" />
            <Star size={16} className="text-[#D1D5DB]" />
          </div>
          <span className="text-[#666666] text-[13px]">4.1 / 5</span>
          <span className="bg-[#FFFBEB] text-[#F59E0B] text-xs px-2.5 py-0.5 rounded-full">评论数: 1.56万</span>
        </div>

        {/* Metrics Grid */}
        <div className="flex items-center justify-center gap-12">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#FF4D6D] text-2xl font-bold">1</span>
            <span className="text-[#FF4D6D] text-xs">美国销量榜 &gt;</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Trophy size={20} className="text-[#F59E0B]" />
            <span className="text-[#333333] text-2xl font-bold">1</span>
            <span className="text-[#666666] text-xs">美妆个护 销量榜 &gt;</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Flame size={20} className="text-[#FF4D6D]" />
            <span className="text-[#333333] text-2xl font-bold">100</span>
            <span className="text-[#666666] text-xs">商品热度指数</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Users size={20} className="text-[#FF4D6D]" />
            <span className="text-[#333333] text-2xl font-bold">100</span>
            <span className="text-[#666666] text-xs">人气指数</span>
          </div>
        </div>

        {/* Sales Data */}
        <div className="flex items-center justify-center gap-10">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#333333] text-xl font-semibold">31.06万</span>
            <span className="text-[#666666] text-xs">总销量</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#333333] text-xl font-semibold">$620.28万</span>
            <span className="text-[#666666] text-xs">总GMV</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#333333] text-xl font-semibold">3402</span>
            <span className="text-[#666666] text-xs">带货达人数</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[#333333] text-xl font-semibold">885</span>
            <span className="text-[#666666] text-xs">视频数量</span>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-6 text-xs text-[#999999]">
            <span>预估上架日期: 2025-11-10 (GMT-5)</span>
            <span>库存: 2万+</span>
            <div className="flex items-center gap-2">
              <span>价格:</span>
              <span className="text-[#333333] text-sm font-semibold">$15.99</span>
              <span className="line-through">$22.99</span>
              <span>佣金率: 15%</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-[#1F2937] rounded-full"></div>
            <span className="text-[#333333] text-xs font-medium">DR DENT</span>
            <span className="text-[#999999] text-[11px]">美妆个护</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
