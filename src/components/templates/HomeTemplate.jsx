import { Navbar } from "../molecules/Navbar";
import { ProfileMenu } from "../molecules/ProfileMenu";
import HeroSection from "../molecules/HeroSection";
import ContinueSection, {
  Section2,
  Section3,
  Section4,
} from "../molecules/Sections";
import Footer from "../molecules/Footer";
import { Home1, Section5 } from "../organisms/Management.jsx";

const HomeTemplate = () => {
  return (
    <div>
      <header className="flex justify-between items-center h-min-14 h-max-24">
        <Navbar />
        <ProfileMenu />
      </header>
      <section>
        <HeroSection />
      </section>

      <section>
        <ContinueSection />
      </section>
      <section>
        <Section2 />
      </section>
      <section>
        <Section3 />
      </section>
      <section>
        <Section4 />
      </section>
      {/* <section>
        <Home1 />
      </section> */}
      <section>
        <Section5 />
      </section>
      <Footer />
    </div>
  );
};

export default HomeTemplate;
