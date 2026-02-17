const Breadcrumb = () => {
  return (
    <div className="flex items-center gap-2 h-8">
      <span className="text-[#666666] text-[13px]">商品搜索</span>
      <span className="text-[#999999] text-[13px]">&gt;</span>
      <span className="text-[#333333] text-[13px] font-medium">商品详情</span>
    </div>
  );
};

export default Breadcrumb;
