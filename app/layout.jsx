
import './globals.css';

export const metadata = {
  title: 'PowerBank Hub',
  description: 'Shop high-quality powerbanks designed for reliability and rapid charging. Keep your devices powered anytime, anywhere.',
  keywords: ["powerbanks", "portable chargers", "fast charging", "battery packs", "mobile charging"],
  openGraph: {
    title: 'PowerBank Hub',
    description: 'Shop high-quality powerbanks designed for reliability and rapid charging. Keep your devices powered anytime, anywhere.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
