import { use, useState } from "react";
import Card from "./Card";

const Productcart = ({ productPromise }) => {
  const products = use(productPromise);
  console.log(products);
  const [click, setClick] = useState(true);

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
            <button
              onClick={() => setClick(true)}
              className={`px-6 py-2.5 rounded-full font-medium cursor-pointer transition ${
                click
                  ? "bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white shadow"
                  : "text-gray-700"
              }`}
            >
              Products ({products.length})
            </button>
            <button
              onClick={() => setClick(false)}
              className={`px-6 py-2.5 rounded-full font-medium cursor-pointer transition ${
                !click
                  ? "bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white shadow"
                  : "text-gray-700"
              }`}
            >
              Cart (0)
            </button>
          </div>
        </div>

        <div className=" m-5 container mx-auto mt-7 grid  grid-cols-1  md:grid-cols-2 xl:grid-cols-3  gap-4">
          {products.map((product) => (
            <Card product={product} key={product.id}></Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default Productcart;
