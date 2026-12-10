import { Footer, Nav } from "@/components/site/Chrome";
import { Hero, WhyHire } from "@/components/site/Hero";
import { Work } from "@/components/site/Work";
import { About, Contact, Credentials, Journey } from "@/components/site/Story";
import { Assembly } from "@/components/site/Assembly";
import { Intro } from "@/components/site/Intro";
import { Buddy, ShortVersion } from "@/components/site/Buddy";

export default function Page() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Assembly />
        <WhyHire />
        <Work />
        <ShortVersion />
        <Journey />
        <Credentials />
        <About />
        <Contact />
      </main>
      <Footer />
      <Buddy />
    </>
  );
}
