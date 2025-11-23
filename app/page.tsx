import HeroBanner from '@/components/HeroBanner';
import FeatureIcons from '@/components/FeatureIcons';
import PopularProducts from '@/components/PopularProducts';
import PromotionalBanners from '@/components/PromotionalBanners';
import FeaturedCategories from '@/components/FeaturedCategories';
import BlogSection from '@/components/BlogSection';
import FAQ from '@/components/FAQ';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroBanner />
      <FeatureIcons />
      <PopularProducts />
      <PromotionalBanners />
      <FeaturedCategories />
      <BlogSection />
      <FAQ />
    </div>
  );
}
