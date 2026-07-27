import { lazy, Suspense } from "react";

import Hero from "../components/Hero/Hero";
import TravelSearch from "../components/TravelSearch/TravelSearch";
import FeaturedPackages from "../components/FeaturedPackages/FeaturedPackages";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import PopularDestinatios from "../components/PopularDestinations/PopularDestinations";
import Testimonials from "../components/Testimonials/Testimonials";
import homeFeatures from ".././data/homeFeatures";

const Newsletter = lazy(() => import("../components/Newsletter/Newsletter"));
const Footer = lazy(() => import("../components/Footer/Footer"));

function Home() {
  return (
    <>
      <main>
        <Hero />
        <TravelSearch />
        <FeaturedPackages />
        <PopularDestinatios />
        <WhyChooseUs
          title="Why Choose Us?"
          subtitle="We provide unforgettable travel experiences with trusted service and unbeatable value."
          features={homeFeatures}
        />
        <Testimonials />
        
        <Suspense fallback={null}>
          <Newsletter />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default Home;