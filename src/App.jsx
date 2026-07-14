import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Sessions from "./components/Sessions";
import ComingSoon from "./components/ComingSoon";
import Pillars from "./components/Pillars";
import Locations from "./components/Locations";
import Pricing from "./components/Pricing";
import Booking from "./components/Booking";
import ShareFooter from "./components/ShareFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <Nav />
      <main className="max-w-6xl mx-auto">
        <Hero />
        <Sessions />
        <ComingSoon />
        <Pillars />
        <Locations />
        <Pricing />
        <Booking />
      </main>
      <ShareFooter />
    </div>
  );
}
