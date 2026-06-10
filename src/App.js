
import FeaturedDrinks from "./components/FeaturedDrinks";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StarsInfo from "./components/StarsInfo";
import RewardsTiers from "./components/RewardsTiers";
import Benefits from "./components/Benefits";
import CTA from "./components/CTA";
import SignupForm from "./components/SignupForm";
import MenuPage from "./components/MenuPage"; // import your menu page

function App() {
  const [currentPage, setCurrentPage] = useState(window.location.hash);

  useEffect(() => {
    // Listen for hash changes
    const handleHashChange = () => {
      setCurrentPage(window.location.hash);
      window.scrollTo(0, 0); // Scroll to top on page change
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div>
      <Navbar />

      {currentPage === "#signup" ? (
        <SignupForm />
      ) : currentPage === "#menu" ? (
        <MenuPage /> // ✅ Render menu page when hash is #menu
      ) : (
        <>
          {/* <Hero /> */}
          <Hero onJoinClick={() => window.open("/#signup", "_blank")} />
          {/* <StarsInfo /> */}
          <RewardsTiers />
          <FeaturedDrinks />
          <StarsInfo />
          <Benefits />
          <CTA />
        </>
      )}
    </div>
  );
}

export default App;
