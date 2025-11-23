
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home(){ return (
  <>
    <Head><title>ZYXEN</title></Head>
    <Navbar />
    <main>
      <Hero />
      <Services />
      <CTA />
    </main>
    <Footer />
  </>
)}
