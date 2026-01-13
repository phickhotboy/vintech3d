import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import ContentSection from '@/components/sections/content-section';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const sections = [
  { id: 'product', title: 'Product Overview' },
  { id: 'technology', title: 'Technology' },
  { id: 'sound', title: 'Sound Experience' },
  { id: 'comfort', title: 'Comfort & Build' },
  { id: 'reviews', title: 'Reviews & Awards' },
  { id: 'support', title: 'Support' },
];

const ctaImage = PlaceHolderImages.find(img => img.id === 'cta-product-image');

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />

        <ContentSection id="product" title="Design, Materials, and Finish">
          <p className="max-w-3xl mx-auto text-center text-muted-foreground">
            The VT Flow headphones are crafted with precision using premium, lightweight materials for a sophisticated finish. The minimalist design is not just about aesthetics but also about delivering an unparalleled user experience, from the smooth contours of the headband to the plush comfort of the earcups.
          </p>
        </ContentSection>

        <ContentSection id="technology" title="Advanced Noise Cancellation">
          <p className="max-w-3xl mx-auto text-center text-muted-foreground">
            Experience industry-leading noise cancellation powered by our proprietary VT-NC1 chip. Multiple microphones work in harmony to capture and neutralize ambient sound, creating a pure, immersive soundscape where only the music matters.
          </p>
        </ContentSection>

        <ContentSection id="sound" title="High-Fidelity Audio">
          <p className="max-w-3xl mx-auto text-center text-muted-foreground">
            Our custom-engineered drivers deliver a rich, expansive soundstage with deep, resonant bass and crystal-clear highs. With support for the latest high-resolution audio codecs, every note is rendered with stunning clarity, just as the artist intended.
          </p>
        </ContentSection>

        <ContentSection id="comfort" title="All-Day Comfort">
          <p className="max-w-3xl mx-auto text-center text-muted-foreground">
            Designed for extended listening sessions, the VT Flow features soft, pressure-relieving earpads and a lightweight build. The ergonomic design ensures a secure yet gentle fit, making you forget you're even wearing them.
          </p>
        </ContentSection>

        <ContentSection id="reviews" title="Critical Acclaim">
          <p className="max-w-3xl mx-auto text-center text-muted-foreground">
            The VT Flow has been praised by critics and users alike for its exceptional sound, powerful noise cancellation, and premium build quality. It has received numerous awards, solidifying its position as a leader in the premium audio market.
          </p>
        </ContentSection>

        <ContentSection id="faq" title="Frequently Asked Questions">
            <div className="max-w-3xl mx-auto text-left text-muted-foreground space-y-4">
              <div>
                <h3 className="font-semibold text-foreground">What is the battery life?</h3>
                <p>Up to 30 hours of continuous playback with ANC on.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Is it compatible with multiple devices?</h3>
                <p>Yes, it supports multi-point connection to switch seamlessly between two devices.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">What's in the box?</h3>
                <p>VT Flow headphones, carrying case, USB-C charging cable, and an audio cable for wired listening.</p>
              </div>
            </div>
        </ContentSection>

        <ContentSection id="final-cta" title="Ready to Experience the Flow?">
            <div className="flex flex-col items-center gap-8">
              {ctaImage && (
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-lg overflow-hidden shadow-2xl">
                    <Image
                        src={ctaImage.imageUrl}
                        alt={ctaImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={ctaImage.imageHint}
                    />
                </div>
              )}
              <p className="max-w-xl text-center text-muted-foreground">
                Immerse yourself in pure sound. Elevate your listening experience with the new standard in wireless audio.
              </p>
              <Button size="lg" className="font-bold">
                BUY NOW
              </Button>
            </div>
        </ContentSection>
      </main>
      <Footer />
    </div>
  );
}
