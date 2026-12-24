import {  useState } from "react";
import Features from "../features/Features";

const Card = ({ product, setCardCount,cardCount,newcart,setNewcart  }) => {
    const [purchased ,setPurchased] = useState(false)

    const handleBtn=()=>{
        setPurchased(!purchased)
        setCardCount(cardCount+1);
        setNewcart([...newcart, product]);
        
    }



  const { name, tag, price, period, icon, description, features } = product;

  return (
    <>
      <div className="container">
        <div className="  card w-96 bg-base-100 shadow-lg mx-auto">
          <div className="card-body space-y-1">
            <div className=" flex justify-end">
              {tag === "Best Seller" ? (
                <span className="badge badge-xs badge-warning">{tag}</span>
              ) : tag === "New" ? (
                <span className="badge badge-xs badge-success">{tag}</span>
              ) : (
                <span className="badge badge-xs bg-violet-600 text-white px-3 py-2 rounded-full text-sm">
                  {tag}
                </span>
              )}
            </div>
            <div className=" justify-between mt-1">
              <div className="flex justify-between items-center gap-2">
                <div className="w-[100] h-[200] rounded-full  flex justify-center items-center">
                  <img className="w-full" src={icon} />
                </div>

                <h2 className="text-xl font-bold ">{name}</h2>
              </div>

              <div className="text-sm mt-3">
                <b className="text-2xl">${price}</b>/{period}
              </div>
            </div>
            <p>{description}</p>
            <ul className="mt-6 flex flex-col gap-2 text-xs">
              {features.map((features, index) => (
                <Features key={index} features={features}></Features>
              ))}
            </ul>
            <div className="mt-6">
              <button
                onClick={() => handleBtn()}
                disabled={purchased}
                className="btn btn-primary btn-block"
              >
                { purchased ? "purchased" : "Buy Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
