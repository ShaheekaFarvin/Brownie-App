import { Link } from 'react-router-dom';
export default function Home() {
  return (
    <section className="min-h-screen bg-choc text-cream grid place-items-center px-5 pt-16">
      <div className="text-center max-w-3xl">
        <h1 className="h-display text-5xl md:text-8xl">A Little Bite of <span className="text-caramel">Chocolate</span> Heaven</h1>
        <p className="mt-6 text-vanilla/80">Hero, cinematic scroll experience and brand sections arrive in the next steps.</p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center"><Link to="/shop" className="btn bg-caramel text-choc hover:bg-cream">Explore Our Brownies</Link></div>
      </div>
    </section>
  );
}
