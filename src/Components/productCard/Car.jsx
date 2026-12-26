

const Car = ({cart}) => {
    const {icon,name,price} =cart
    return (
       <> <div className="flex justify-between space-y-10">
           <div className="flex gap-3 ">
            <img src={icon} alt="" />
            <div className="grid grid-cols-1 text-nowrap">
                <h1 className="">{name}</h1>
                <p>${price}</p>
            </div>
           </div>
            <button className="btn btn-outline btn-secondary">Remove</button>
        </div>
        
        </>
    );
};

export default Car;