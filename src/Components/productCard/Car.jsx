const Car = ({ cart, newcart, setNewcart ,cardCount,setCardCount }) => {
  const handelRemove = () => {
    const remove = newcart.filter((remov) => remov.id !== cart.id);
    setNewcart(remove);
    setCardCount(cardCount-1)
  };
  const { icon, name, price } = cart;
  return (
    <>
      <div className="mt-3 flex justify-between items-center bg-gray-100 p-4 rounded-xl">
        <div className="flex items-center gap-3">
          <img src={icon} alt={name} className="w-12 h-12 object-contain" />
          <div className="grid grid-cols-1 text-nowrap">
            <h1 className="font-bold">{name}</h1>
            <p className="text-gray-400">${price}</p>
          </div>
        </div>
        <button
          onClick={() => handelRemove(cart)}
          className="btn btn-outline btn-secondary"
        >
          Remove
        </button>
      </div>
    </>
  );
};

export default Car;
