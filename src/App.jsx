import { Suspense, useState } from "react";
import Navbar from "./Components/NavBar/Navbar";
import Banner from "./Components/HeroBanner/Banner";
import Stats from "./Components/Status/Status";
import Productcart from "./Components/productCard/Productcart";

const fetchProduct = async () => {
  const res = await fetch("./public/products.json");
  return res.json();
};

function App() {
  const productPromise = fetchProduct();
    const [cardCount, setCardCount] = useState(0);
    const [newcart,setNewcart] = useState([]);
    
  return (
    <>
      <div>
        <header>
          <Navbar cardCount={cardCount} setCardCount={setCardCount} />
        </header>
        <main>
          <Banner></Banner>
          <Stats></Stats>
          <Suspense
            fallback={
              <div className=" mt-5 flex justify-center items-center">
                <span className="loading loading-bars loading-xl"></span>
              </div>
            }
          >
            <Productcart productPromise={productPromise} cardCount={cardCount} setCardCount={setCardCount} newcart={newcart} setNewcart={setNewcart}></Productcart>
          </Suspense>



        </main>
      </div>
    </>
  );
}

export default App;
