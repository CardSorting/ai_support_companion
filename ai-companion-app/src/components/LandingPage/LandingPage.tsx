import { Header } from './Header';
import { Hero } from './Hero';
import { ValueProps } from './ValueProps';
import { CTAs } from './CTAs';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <ValueProps />
        <CTAs />
      </main>
    </div>
  );
};
