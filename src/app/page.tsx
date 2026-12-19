import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import HeroSection from '@/components/HeroSection';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import ProfilesSection from '@/components/ProfilesSection';
import ScrollRevealProvider from '@/components/ScrollRevealProvider';
import ScrollToTop from '@/components/ScrollToTop';
import ServicesSection from '@/components/ServicesSection';
import SuccessStoriesSection from '@/components/SuccessStoriesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';

export default function HomePage() {
  return (
    <>
      <Loader />
      <ScrollToTop />
      <ScrollRevealProvider />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProfilesSection />
        <WhyChooseUsSection />
        <SuccessStoriesSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
