import About from "./components/About";
import Banner from "./components/Banner";
import Blogs from "./components/Blogs";
import DataCounter from "./components/counter/DataCounter";
import Expertise from "./components/Expertise";
import Faq from "./components/Faq";
import Hero from "./components/Hero";
import Newsletter from "./components/Newsletter";
import Paralex from "./components/paralex/Paralex";
import Partner from "./components/Partner";
import Plans from "./components/Plans";
import Services from "./components/Services";
import Testimonial from "./components/Testimonial";

export default function Home() {
  return (
    <div>
      <Hero />
      <Partner />
      <About />
      <DataCounter />
      <Paralex />
      <Services />
      <Expertise />
      <Plans />
      <Testimonial />
      <Faq />
      <Banner />
      <Blogs />
      <Newsletter />  
    </div>
  );
}
