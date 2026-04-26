import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import FoodSlider from "./components/FoodSlider";
import SignIn from "./components/SignIn";
import OrderPage from "./components/OrderPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SignIn />
              <Header />
              <FoodSlider />
            </>
          }
        />

        <Route path="/order" element={<OrderPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
