import Hero from "../components/Hero/Hero";
import TravelSearch from "../components/TravelSearch/TravelSearch";
import FeaturedPackages from "../components/FeaturedPackages/FeaturedPackages"
function Home() {
  return (
    <>
      <Hero />
      <TravelSearch />
      <FeaturedPackages />
    </>
  );
}

export default Home;