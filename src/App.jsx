import { Suspense, useState } from "react";
import Navbar from "./Components/NavBar/Navbar";
import Banner from "./Components/HeroBanner/Banner";
import Stats from "./Components/Status/Status";
import Productcart from "./Components/productCard/Productcart";
import Getstart from "./Components/getstare/Getstart";
import Prisingcart from "./Components/prisingcart/Prisingcart";
import Workflow from "./Components/Workflow/Workflow";
import Footer from "./Components/Footar/Footer";

const fetchProduct = async () => {
  const res = await fetch("./products.json");
  return res.json();
};
const productPromise = fetchProduct();

const fetchGetStarted = async () => {
  const res = await fetch("./getStarted.json");
  return res.json();
};
const getStartedPromise = fetchGetStarted();

const prisingCart =async()=>{
  const res =await fetch("./simplePrising.json")
  return res.json();
}
const prisingPromise = prisingCart();


function App() {
  const [cardCount, setCardCount] = useState(0);
  const [newcart, setNewcart] = useState([]);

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
            <Productcart
              productPromise={productPromise}
              cardCount={cardCount}
              setCardCount={setCardCount}
              newcart={newcart}
              setNewcart={setNewcart}
            ></Productcart>
          </Suspense>
            <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
            <Getstart getStartedPromise={getStartedPromise} />
            </Suspense>

            <Suspense fallback={<div className=" mt-5 flex justify-center items-center">
                <span className="loading loading-bars loading-xl"></span>
              </div>} >
              <Prisingcart prisingPromise={prisingPromise}></Prisingcart>
            </Suspense>
            <Workflow></Workflow>
        </main>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
