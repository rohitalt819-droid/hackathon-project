import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import EcoImpact from "@/components/EcoImpact";
import RewardProgram from "@/components/RewardProgram";
import Leaderboard from "@/components/Leaderboard";
import ClimateGoals from "@/components/ClimateGoals";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SignUpModal from "@/components/SignUpModal";
import HowItWorksModal from "@/components/HowItWorksModal";

const Index = () => {
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onJoin={() => setSignUpOpen(true)} />
      <Hero onSignUp={() => setSignUpOpen(true)} onHowItWorks={() => setHowItWorksOpen(true)} />
      <Features />
      <EcoImpact />
      <RewardProgram />
      <Leaderboard />
      <ClimateGoals />
      <CTASection onSignUp={() => setSignUpOpen(true)} onLearnMore={() => setHowItWorksOpen(true)} />
      <Footer />

      <SignUpModal open={signUpOpen} onOpenChange={setSignUpOpen} />
      <HowItWorksModal open={howItWorksOpen} onOpenChange={setHowItWorksOpen} onSignUp={() => setSignUpOpen(true)} />
    </div>
  );
};

export default Index;
