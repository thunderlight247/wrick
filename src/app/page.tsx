import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VenueFeatures from "@/components/VenueFeatures";
import ServicesAndEstimator from "@/components/ServicesAndEstimator";
import GalleryAndUpload from "@/components/GalleryAndUpload";
import Testimonials from "@/components/Testimonials";
import LocationFooter from "@/components/LocationFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <VenueFeatures />
        <ServicesAndEstimator />
        <GalleryAndUpload />
        <Testimonials />
      </main>
      <LocationFooter />
    </>
  );
}
