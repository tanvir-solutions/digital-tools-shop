import { useState } from "react";
import Navbar from "./Components/NavBar/Navbar";

function App() {
  const [cardCount, setCardCount] = useState(0);
  return (
    <>
      <div>
        <header>
          <Navbar cardCount={cardCount} setCardCount={setCardCount} />
        </header>


      </div>
    </>
  );
}

export default App;
