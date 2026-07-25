import PageHero from "../components/PageHero/PageHero";
import destinationHero from "../assets/images/optimized/tropical-beach.webp";

function Destinations() {
  return (
    <>
      <PageHero
        title="Explore Destinations"
        subtitle="Discover breathtaking destinations carefully selected for unforgettable adventures."
        backgroundImage={destinationHero}
        breadcrumb="Destinations"
      />
    </>
  );
}

export default Destinations;