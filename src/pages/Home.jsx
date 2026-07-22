import Hero from "../components/Hero/Hero";
import TravelSearch from "../components/TravelSearch/TravelSearch";
import FeaturedPackages from "../components/FeaturedPackages/FeaturedPackages";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import PopularDestinatios from "../components/PopularDestinations/PopularDestinations";
import Testimonials from "../components/Testimonials/Testimonials";
import Newsletter from "../components/Newsletter/Newsletter";

function Home() {
  return (
    <>
      <Hero />
      <TravelSearch />
      <FeaturedPackages />
      <WhyChooseUs />
      <PopularDestinatios />
      <Testimonials />
      <Newsletter />
    </>
  );
}

export default Home;