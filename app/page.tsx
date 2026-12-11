import AboutHomePage from "@/components/about/AboutHomePage";
import LatestArticles from "@/components/articles/LatestArticles";
import Hero from "@/components/home/Hero";
import FeaturedWorks from "@/components/works/FeaturedWorks";
import { Suspense } from "react";


export default function Home() {
  return (
    <>
    <Hero />
    <Suspense>
      <FeaturedWorks />
    </Suspense>
    <Suspense>
      <LatestArticles />
    </Suspense>
    <AboutHomePage />
    </>
  );
}
