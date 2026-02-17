import { Calendar } from 'lucide-react';

const DataSection = () => {
  return (
    <div className="bg-white rounded-xl p-5 flex flex-col gap-4 flex-1">
      {/* Title */}
      <h3 className="text-[#333333] text-lg font-semibold">数据总览</h3>

      {/* Tabs */}
      <div className="flex items-center h-10 border-b border-gray-100">
        <div className="h-10 px-5 flex items-center text-[#FF4D6D] text-sm font-semibold border-b-2 border-[#FF4D6D]">
          数据总览
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          商品关联视频
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          商品关联直播
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          商品关联达人
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          VOC消费者洞察
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          商品评论
        </div>
        <div className="h-10 px-5 flex items-center text-[#666666] text-sm hover:text-[#FF4D6D] cursor-pointer">
          相似商品
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between h-9">
        {/* Time Filters */}
        <div className="flex items-center gap-2">
          <span className="text-[#666666] text-[13px] px-3 h-7 flex items-center rounded-full cursor-pointer hover:bg-gray-50">
            近7天
          </span>
          <span className="text-[#FF4D6D] text-[13px] px-3 h-7 flex items-center rounded-full bg-[#FFF0F3]">
            近28天
          </span>
          <span className="text-[#666666] text-[13px] px-3 h-7 flex items-center rounded-full cursor-pointer hover:bg-gray-50">
            近90天
          </span>
          <span className="text-[#666666] text-[13px] px-3 h-7 flex items-center rounded-full cursor-pointer hover:bg-gray-50">
            近180天
          </span>
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-md h-8 px-3">
          <span className="text-[#333333] text-[13px]">2026-01-20  -  2026-02-16</span>
          <Calendar size={16} className="text-[#666666]" />
        </div>
      </div>

      {/* Chart Area */}
      <div className="bg-[#FAFAFA] rounded-lg p-5 flex flex-col gap-4">
        {/* Stats Row */}
        <div className="flex items-center justify-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#FF4D6D]"></div>
            <span className="text-[#666666] text-[13px]">销量 8.37万</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#3B82F6]"></div>
            <span className="text-[#666666] text-[13px]">GMV $23.68万</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
            <span className="text-[#666666] text-[13px]">推广达人数 268</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
            <span className="text-[#666666] text-[13px]">推广视频数 8685</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#8B5CF6]"></div>
            <span className="text-[#666666] text-[13px]">场均销售额 $1.87万</span>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="bg-white rounded-lg h-[200px] flex">
          {/* Y Axis */}
          <div className="w-[50px] flex flex-col justify-between py-2 text-right pr-2">
            <span className="text-[#999999] text-[10px]">100k</span>
            <span className="text-[#999999] text-[10px]">75k</span>
            <span className="text-[#999999] text-[10px]">50k</span>
            <span className="text-[#999999] text-[10px]">25k</span>
            <span className="text-[#999999] text-[10px]">0</span>
          </div>

          {/* Chart Plot Area */}
          <div className="flex-1 flex flex-col relative py-2 px-2">
            {/* Grid Lines */}
            <div className="absolute inset-x-2 top-2 bottom-8 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-[#F0F0F0]"></div>
              <div className="border-t border-[#F0F0F0]"></div>
              <div className="border-t border-[#F0F0F0]"></div>
              <div className="border-t border-[#F0F0F0]"></div>
            </div>

            {/* Data Line SVG */}
            <svg className="absolute inset-x-2 top-2 bottom-8 w-[calc(100%-16px)] h-[calc(100%-40px)]" preserveAspectRatio="none">
              <path
                d="M0,150 Q50,120 100,100 T200,80 T300,60 T400,40 T500,30 T600,25 T700,20 T800,15"
                fill="none"
                stroke="#FF4D6D"
                strokeWidth="2"
              />
            </svg>

            {/* X Axis */}
            <div className="h-8 mt-auto flex justify-between items-center px-2">
              <span className="text-[#999999] text-[10px]">01-20</span>
              <span className="text-[#999999] text-[10px]">01-27</span>
              <span className="text-[#999999] text-[10px]">02-03</span>
              <span className="text-[#999999] text-[10px]">02-10</span>
              <span className="text-[#999999] text-[10px]">02-16</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataSection;
