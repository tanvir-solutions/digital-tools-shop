import { use } from "react";

const Getstart = ({ getStartedPromise }) => {
  const get = use(getStartedPromise);
  console.log(get);
  return (
    <section id="features" className="container mx-auto px-4 py-16">
      <div className="text-center mb-12 space-y-3">
        <h2 className="text-4xl font-bold text-gray-900">
          Get Started in 3 Steps
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Start using premium digital tools in minutes, not hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {get.map((item, index) => (
          <div
            key={item.id ?? index}
            className="bg-base-100 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="-mt-2 flex justify-end">
              <div className=" top-1 w-8 h-8 rounded-xl bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white font-bold text-xl flex items-center justify-center mb-4">
                {item.step ?? index + 1}
              </div>
            </div>
            <div className=" m-5 flex justify-center">
              <img src={item.icon} alt="" />
            </div>

            <div className="justify-center text-center items-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Getstart;
