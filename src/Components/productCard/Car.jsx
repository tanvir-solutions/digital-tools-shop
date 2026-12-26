const Car = ({ cart,newcart,setNewcart }) => {
    const handelRemove = ()=>{
        const remove = newcart.filter(remov =>remov.id !==cart.id)
        setNewcart(remove)
    }
  const { icon, name, price } = cart;
  return (
    <>
      
      <div className=" mt-3 flex justify-between space-y-10">
        <div className="flex gap-3 ">
          <img src={icon} alt="" />
          <div className="grid grid-cols-1 text-nowrap">
            <h1 className="font-bold">{name}</h1>
            <p className="text-gray-400">${price}</p>
          </div>
        </div>
        <button onClick={()=>handelRemove(cart)} className="btn btn-outline btn-secondary">Remove</button>
      </div>
    </>
  );
};

export default Car;
