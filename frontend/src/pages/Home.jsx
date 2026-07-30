import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import PlantQuizSection from "../components/PlantQuizSection";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <Navbar />

            <main>
                <HeroSection />
                <PlantQuizSection />
                <FeaturedProducts />
            </main>

            <Footer />
        </>
    );
}

export default Home;