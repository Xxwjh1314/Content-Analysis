import BusinessModel from "@/components/BusinessModel";
import Conclusion from "@/components/Conclusion";
import ContentStrategy from "@/components/ContentStrategy";
import Hero from "@/components/Hero";
import PlatformData from "@/components/PlatformData";
import Profile from "@/components/Profile";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground selection:bg-secondary/30">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent origin-left z-50"
        style={{ scaleX }}
      />

      <main className="flex-grow">
        <Hero />
        <Profile />
        <PlatformData />
        <ContentStrategy />
        <BusinessModel />
        <Conclusion />
      </main>
    </div>
  );
}
