import { HeroBanner } from "@/components/homepage/hero-banner";
import { CuratedCategories } from "@/components/homepage/curated-categories";
import { FeaturedStory } from "@/components/homepage/featured-story";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopTheEdit } from "@/components/homepage/shop-the-edit";
import { ProductCollection } from "@/components/homepage/product-collection";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { BestSellers } from "@/components/homepage/best-sellers";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CuratedCategories />
      <FeaturedStory />
      <NewArrivals />
      <ShopTheEdit />
      <ProductCollection />
      <PromotionalBanner />
      <BestSellers />
      <CustomerReviews />
      <AboutSection />
      <Newsletter />
    </>
  );
}
