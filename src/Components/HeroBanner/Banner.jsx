import banner from "../../assets/banner.png";

const Banner = () => {
  return (
    <section className="container mx-auto px-4 mt-10 py-10">
      <div className="flex  justify-between gap-10 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E8ECFF]">
            <div className="inline-grid *:[grid-area:1/1]">
              <div className="status status-primary animate-ping"></div>
              <div className="status status-primary"></div>
            </div>
            <span className="text-[#1f2ef7] text-sm font-medium">
              New: AI-Powered Tools Available
            </span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
            Supercharge Your{" "}
            <span className="bg-gradient-to-r from-[#4F39F6] to-[#9810FA] bg-clip-text text-transparent">
              Digital Workflow
            </span>
          </h1>

          <p className="text-gray-600 text-lg max-w-xl">
            Access premium AI tools, design assets, templates, and productivity
            software—all in one place. Start creating faster today.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white px-6 py-3 rounded-full font-medium cursor-pointer"
            >
              Explore Products
            </a>
            <a
              href="#pricing"
              className="border border-gray-300 text-gray-800 hover:bg-gray-100 px-6 py-3 rounded-full font-medium cursor-pointer"
            >
              Watch Demo
            </a>
          </div>
        </div>

        <div className="flex  justify-end ">
          <img
            src={banner}
            alt="Digital tools banner"
            className="rounded-2xl  w-full max-w-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;