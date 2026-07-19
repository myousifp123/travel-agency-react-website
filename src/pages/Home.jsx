import Hero from "../components/Hero/Hero";
import TravelSearch from "../components/TravelSearch/TravelSearch";
import FeaturedPackages from "../components/FeaturedPackages/FeaturedPackages"
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs"

function Home() {
  return (
    <>
      <Hero />
      <TravelSearch />
      <FeaturedPackages />
      <WhyChooseUs />
    </>
  );
}

export default Home;