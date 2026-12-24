import { use } from "react";

const Productcart = ({ productPromise }) => {
  const products = use(productPromise);
  console.log(products);

  return (
    <>
      <div>
        <div className="mt-6 grid container mx-auto space-y-4 justify-center items-center">
          <h2 className="text-4xl font-bold text-center">
            Premium Digital Tools
          </h2>
          <p className="text-gray-600 text-center ">
            {" "}
            Choose from our curated collection of premium digital products
            designed <br /> to boost your productivity and creativity.
          </p>
          <div className="flex rounded-full justify-center items-center">
            <button className="bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white px-6 py-3 rounded-full font-medium cursor-pointer  ">
              Products
            </button>
            <button className="bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white px-6 py-3 rounded-full font-medium cursor-pointer ">
              Cart (0)
            </button>
          </div>
        </div>







      </div>
    </>
  );
};

export default Productcart;
