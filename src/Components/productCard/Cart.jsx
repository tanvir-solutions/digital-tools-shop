import Car from "./Car";

const Cart = ({setCardCount,newcart,setNewcart }) => {
    const totalPrice = newcart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div>
      <div className="container p-[40px] mx-auto rounded-xl border mt-[40px] border-gray-400 ">
        <h2 className="  font-semibold text-xl">Your cart</h2>
        <div>
          {newcart.map((cart) => (
            <Car key={cart.id} cart={cart} setCardCount={setCardCount} setNewcart={setNewcart} newcart={newcart} ></Car>
          ))}
        </div>
        <div className="flex justify-between">
            <h2 className="font-bold text-xl">Total</h2>
            <p className="font-bold text-xl">${totalPrice}</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
