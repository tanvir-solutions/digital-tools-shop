import Car from "./Car";


const Cart = ({newcart}) => {
    return (
        <div className="container p-[40px] mx-auto rounded-xl border mt-[40px] border-gray-400 ">
           <h2 className="  font-semibold text-xl">Your cart</h2>
           <div>
            {
                newcart.map(cart => <Car key={cart.id} cart={cart}></Car>)
            }
           </div>
        </div>
    );
};

export default Cart;