import React, { useState } from "react";
import Home from "./home";
import Counter from "./counter";
import Calculator from "./Calculator";
import Countdown from "./Countdown";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      {currentPage === 'home' && <Home navigateTo={navigateTo} />}
      {currentPage === 'counter' && <Counter navigateTo={navigateTo} />}
      {currentPage === 'calculator' && <Calculator navigateTo={navigateTo} />}
      {currentPage === 'countdown' && <Countdown navigateTo={navigateTo} />}
    </div>
  );
}

export default App;
