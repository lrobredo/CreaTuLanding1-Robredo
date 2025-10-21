import React from "react";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <NavBar />
      <ItemListContainer greeting="Welcome to our Online Store!" />
      <Footer />
    </>
  );
};

export default App;
