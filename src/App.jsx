
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Slider from "./components/Slider";
import Categories from "./pages/Categories";
import PopularProducts from "./pages/PopularProducts";
import DailyBestSells from "./pages/DailyBestSells";
import Dealspages from "./pages/Dealspages";
import Alldatapages from "./pages/Alldatapages";
import Simpleimage from "./pages/Simpleimage";
import FooterPages from "./components/FooterPages";
import MegaMenupags from "./pages/MegaMenupags";
import Wishlist from "./components/Wishlist";
import MyAccount from "./components/MyAccount";

function App() {
  const [wishlist, setWishlist] = useState([]);

  // Add to Wishlist function
  const addToWishlist = (product) => {
    if (!wishlist.find(item => item.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  // Remove from Wishlist function
  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
  };

  return (
    <div className="App">
      <Header wishlistCount={wishlist.length} />
      <Routes>
        {/* Home page पर सभी components दिखाएं */}
        <Route path="/" element={
          <div>
            <Slider />
            <Categories />
            <PopularProducts
              wishlist={wishlist}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
            <DailyBestSells />
            <Dealspages />
            <Alldatapages />
            <Simpleimage />
            <FooterPages />
          </div>
        } />

        {/* अलग-अलग routes */}
        <Route path="/slider" element={<Slider />} />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/popularProducts"
          element={
            <PopularProducts
              wishlist={wishlist}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />
        <Route path="/dailyBestSells" element={<DailyBestSells />} />
        <Route path="/dealspages" element={<Dealspages />} />
        <Route path="/alldatapages" element={<Alldatapages />} />
        <Route path="/simpleimage" element={<Simpleimage />} />
        <Route path="/footerPages" element={<FooterPages />} />
        <Route path="/megamenu" element={<MegaMenupags />} />

        {/* Account related routes */}
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/account" element={<div>My Account Page</div>} />
        <Route path="/orders" element={<div>My Orders Page</div>} />

        {/* Wishlist Route */}
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route path="/tracking" element={<div>Order Tracking Page</div>} />
        <Route path="/settings" element={<div>Settings Page</div>} />
      </Routes>
    </div>
  );
}

export default App;