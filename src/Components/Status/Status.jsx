const Stats = () => {
  return (
    <section className="w-full bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white py-6 mt-10">
      <div className="container mx-auto px-2 flex justify-center">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 sm:divide-x divide-white/30 text-white w-full max-w-3xl text-center">
          <div className="stat place-items-center flex-1 border-none">
            <div className="stat-value text-3xl sm:text-4xl font-bold">50K+</div>
            <div className="stat-desc text-white/80 text-sm mt-1">
              Active Users
            </div>
          </div>

          <div className="stat place-items-center flex-1 border-none">
            <div className="stat-value text-3xl sm:text-4xl font-bold">200+</div>
            <div className="stat-desc text-white/80 text-sm mt-1">
              Premium Tools
            </div>
          </div>

          <div className="stat place-items-center flex-1 border-none">
            <div className="stat-value text-3xl sm:text-4xl font-bold">4.9</div>
            <div className="stat-desc text-white/80 text-sm mt-1">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;