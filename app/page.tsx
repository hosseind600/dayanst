import Image from "next/image";
import Hero from "../components/Hero";
import LatestProducts from "../components/LatestProducts";
import Categories from "../components/Categories";

export default function Home() {
  return (
    <>
      <Hero/>
      <LatestProducts/>
      <Categories/>
    </>
    );
}
