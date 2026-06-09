import { Navigation } from "./Navigation";
import { StatusPannel } from "./StatusPannel";
import { ProfileSummary } from "./ProfileSummary";
import { GameContainer } from "./GamesContainer";
import { Header } from "./Header";
import { useState } from "react";
import AdverstisementPage from "./AdverstisementPage";

export const Home = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  if (isUserLoggedIn) {
    return (
      <>
        <Header />
        <main className="flex justify-evenly">
          <Navigation />
          <div className="hero md:w-[60vw] w-[90vw] m-auto ">
            <ProfileSummary />
            <GameContainer />
          </div>
          <StatusPannel />
        </main>
      </>
    );
  } else {
    setIsUserLoggedIn(true);
    return <AdverstisementPage />;
  }
};
