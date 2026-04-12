import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Footer from '../components/Footer';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/next';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow">
          <Component {...pageProps} />
            <Analytics />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}