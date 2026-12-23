import { MdProductionQuantityLimits } from "react-icons/md";

const Navbar = ({cardCount}) => {
  return (
    <div className="container mx-auto">
      <div className="navbar bg-base-100 rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="navbar-start pl-1">
          <a className="text-3xl font-bold text-[#402bdf] ">DigiTools</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Products</a>
            </li>
            <li>
              <a>Features</a>
            </li>
            <li>
              <a>Pricing</a>
            </li>
            <li>
              <a>Testimonials</a>
            </li>
            <li>
              <a>FAQ</a>
            </li>
          </ul>
        </div>

        <div className="navbar-end gap-2">
           <div  tabIndex={0} role=" button" className="btn btn-ghost btn-circle">
            <MdProductionQuantityLimits />
            <span className="relative indicator-item -top-2 right-1 text-red-800">
                {cardCount}
              </span>
         </div>
          <a href="$">Loing</a>
       
            <button className="  bg-gradient-to-r from-[#4F39F6] to-[#9810FA] text-white px-4 py-2 rounded-full">
              Get Started
            </button>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
