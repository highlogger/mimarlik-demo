'use client';
import Header from './Header';
import Footer from './Footer';

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main style={{ minHeight: '100vh', width: '100%' }}>{children}</main>
      <Footer />
    </>
  );
}
