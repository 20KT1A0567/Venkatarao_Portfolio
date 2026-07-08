export const BrowserMockup = ({ children, className = "" }) => {
  return (
    <div className={`rounded-t-[24px] border border-white/10 bg-[#0E1228] overflow-hidden shadow-2xl flex flex-col ${className}`}>
      {/* Mac Window Header */}
      <div className="h-10 bg-white/5 flex items-center px-5 gap-2 border-b border-white/5 shrink-0 backdrop-blur-md">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-inner"></div>
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-inner"></div>
        <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-inner"></div>
      </div>
      {/* Browser Content */}
      <div className="flex-1 relative overflow-hidden bg-black/50">
        {children}
      </div>
    </div>
  );
};
