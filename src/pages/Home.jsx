import Hero from "../components/Hero/Hero";
import TravelSearch from "../components/TravelSearch/TravelSearch";
import FeaturedPackages from "../components/FeaturedPackages/FeaturedPackages";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import PopularDestinatios from "../components/PopularDestinations/PopularDestinations";

function Home() {
  return (
    <>
      <Hero />
      <TravelSearch />
      <FeaturedPackages />
      <WhyChooseUs />
      <PopularDestinatios />
    </>
  );
}

export default Home;