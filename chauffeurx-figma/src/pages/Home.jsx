import React from "react";
import Hero from "../components/Hero";
import AboutChauffeurX from "../components/AboutChauffeurX";
import PowerfulFeatures from "../components/PowerfulFeatures";
import ConnectedPlatform from "../components/ConnectedPlatform";


function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Hero />
      <AboutChauffeurX />
      <PowerfulFeatures />
      <ConnectedPlatform />
    </main>
  );
}

export default Home;