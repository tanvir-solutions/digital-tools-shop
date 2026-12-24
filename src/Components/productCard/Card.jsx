import Features from "../features/Features";

const Card = ({ product }) => {
  const { name, badge, price, period, icon, description, features } = product;

  return (
    <>
      <div className="container">
        <div className=" card w-96 bg-base-100 shadow-lg mx-auto">
          <div className="card-body">
            {badge === "Best Seller" ? (
              <span className="badge badge-xs badge-warning">{badge}</span>
            ) : badge === "New" ? (
              <span className="badge badge-xs badge-success">{badge}</span>
            ) : (
              <span className="badge badge-xs bg-violet-600 text-white px-3 py-2 rounded-full text-sm">
                {badge}
              </span>
            )}
            <div className="flex justify-between">
              <div className="flex justify-center items-center gap-2">
                <div className="w-[100] h-[200] rounded-full  flex justify-center items-center">
                  <img className="w-full" src={icon} />
                  {/* <img src="../src/assets/products/icon/design-tool.png" alt="" /> */}
                </div>
                <h2 className="text-xl font-bold ">{name}</h2>
              </div>
              <div className="text-sm">
                ${price}/{period}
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
                // onClick={() => handleBtn(purchased)}
                className="btn btn-primary btn-block"
              >
                by now {/* {purchased ? "Purchased" : "Buy Now"} */}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
