import { useState } from "react";
import Navbar from "./Components/NavBar/Navbar";
import Banner from "./Components/HeroBanner/Banner";
import Stats from "./Components/Status/Status";

function App() {
  const [cardCount, setCardCount] = useState(0);
  return (
    <>
      <div>
        <header>
          <Navbar cardCount={cardCount} setCardCount={setCardCount} />
        </header>
        <main>
          <Banner></Banner>
          <Stats></Stats>
          
        </main>

      </div>
    </>
  );
}

export default App;
