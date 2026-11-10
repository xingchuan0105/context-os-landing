import React from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Vision from './sections/Vision';
import Product from './sections/Product';
import Studio from './sections/Studio';
import LatestPosts from './sections/LatestPosts';
import Footer from './sections/Footer';
import type { SiteLang } from '@/lib/site-locale';

export default function Home({ lang }: { lang: SiteLang }) {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Product />
        <Vision />
        <Studio />
        <LatestPosts lang={lang} />
      </main>
      <Footer />
    </>
  );
}
