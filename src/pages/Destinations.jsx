import PageHero from "../components/PageHero/PageHero";
import DestinationFilter from "../components/DestinationFilter/DestinationFilter";
import Footer from "../components/Footer/Footer"
import destinationHero from "../assets/images/tropical-beach.png";

function Destinations() {
  return (
    <>
      <PageHero
        title="Explore Destinations"
        subtitle="Discover breathtaking destinations carefully selected for unforgettable adventures."
        backgroundImage={destinationHero}
        breadcrumb="Destinations"
      />
      <DestinationFilter />
      <Footer />
    </>
  );
}

export default Destinations;