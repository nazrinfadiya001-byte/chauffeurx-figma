import React from "react";
import Hero from "../components/Hero";
import AboutChauffeurX from "../components/AboutChauffeurX";
import PowerfulFeatures from "../components/PowerfulFeatures";
import ConnectedPlatform from "../components/ConnectedPlatform";
import Workflow from "../sections/Workflow";
import WhyChauffeurX from "../sections/WhyChauffeurX";
import BusinessSolutions from "../sections/BusinessSolutions";
import DriverApp from "../sections/DriverApp";
import CustomerStories from "../components/CustomerStories";
import FAQ from "../components/FAQ";
import JourneyCTA from "../components/JourneyCTA";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Hero />
      <AboutChauffeurX />
      <PowerfulFeatures />
      <ConnectedPlatform />
      <Workflow/>
      <WhyChauffeurX/>
       <BusinessSolutions />
       <DriverApp />
       <CustomerStories/>
       <FAQ/>
       <JourneyCTA/>
       <ContactSection/>
       <Footer/>
    </main>
  );
}

export default Home;