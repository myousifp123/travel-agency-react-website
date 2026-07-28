import PageHero from "../components/PageHero/PageHero";
import DestinationFilter from "../components/DestinationFilter/DestinationFilter";
import Footer from "../components/Footer/Footer"
import destinationHero from "../assets/images/optimized/tropical-beach.webp";
import DestinationGrid from "../components/DestinationGrid/DestinationGrid";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import destinationFeatures from ".././data/destinationFeatures";
import DestinationTestimonials from "../components/DestinationTestimonials/DestinationTestimonials";
import PremiumCTA from "../components/PremiumCTA/PremiumCTA";

function Destinations() {
  return (
    <>
      <main>
      <PageHero
        title="Explore Destinations"
        subtitle="Discover breathtaking destinations carefully selected for unforgettable adventures."
        backgroundImage={destinationHero}
        breadcrumb="Destinations"
      />
      <DestinationFilter />
      <DestinationGrid />
      <WhyChooseUs
        title="Why Book Your Dream Destination With Us?"
        subtitle="From exotic beaches to iconic cities, we make planning your next adventure simple, secure, and unforgettable."
        features={destinationFeatures}
      />
      <DestinationTestimonials />
      <PremiumCTA />
      </main>
      <Footer />
    </>
  );
}

export default Destinations;