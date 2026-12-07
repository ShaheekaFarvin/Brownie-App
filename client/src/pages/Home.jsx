import { Link } from 'react-router-dom';
import ScrollSequence from '../components/ScrollSequence.jsx';
export default function Home() {
  return (
    <>
      <section className="min-h-screen bg-choc text-cream grid place-items-center px-5 pt-16">
        <div className="text-center max-w-3xl">
          <h1 className="h-display text-5xl md:text-8xl">A Little Bite of <span className="text-caramel">Chocolate</span> Heaven</h1>
          <p className="mt-6 text-vanilla/80">Scroll to watch a brownie being made.</p>
          <div className="mt-8"><Link to="/shop" className="btn bg-caramel text-choc hover:bg-cream">Explore Our Brownies</Link></div>
        </div>
      </section>
      <ScrollSequence />
      <section id="story" className="min-h-[60vh] grid place-items-center px-5 text-center">
        <div><h2 className="h-display text-4xl md:text-6xl">Now taste it.</h2><Link to="/shop" className="btn btn-primary mt-8">Shop Brownies</Link></div>
      </section>
    </>
  );
}
