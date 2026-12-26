import EmptyCard from "../EmtyCart/Emtyvcart";
import Car from "./Car";

const Cart = ({cardCount, setCardCount, newcart, setNewcart }) => {
    const checkout = ()=>{
        setNewcart([]);
        setCardCount(0)
        
    }
  const totalPrice = newcart.reduce((sum, item) => sum + item.price, 0);
  return (
    <>
    {
        newcart.length > 0?(      <div>
        <div className="container p-[40px] mx-auto rounded-xl border mt-[40px] border-gray-400 ">
          <h2 className="  font-semibold text-xl">Your cart</h2>
          <div>
            {newcart.map((cart) => (
              <Car
              cardCount={cardCount}
                key={cart.id}
                cart={cart}
                setCardCount={setCardCount}
                setNewcart={setNewcart}
                newcart={newcart}
              ></Car>
            ))}
          </div>
          <div className="flex justify-between">
            <h2 className="font-bold text-xl">Total</h2>
            <p className="font-bold text-xl">${totalPrice}</p>
          </div>
          <button onClick={checkout} className="mt-5 bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white px-6 py-3 rounded-full font-medium cursor-pointer w-full">
            Proceed to Checkout
          </button>
        </div>
      </div>):(<EmptyCard></EmptyCard>)
    }

    </>
  );
};

export default Cart;
