import React from 'react'
import { useState, useEffect, useRef } from "react";
import NavBar from './NavBar';
import HeroSection from './HeroSection';
import VideoMockup from './VideoMockup';
import StatsSection from './StatsSection';
import Footer from './Footer';
import PricingSection from './PricingSection';
import FeaturesSection from './FeaturesSection';

 
const FloatingParticle = ({ style }) => (
  <div style={{
    position: "absolute",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(99,102,241,0.4), transparent)",
    animation: "floatUp 8s infinite ease-in-out",
    pointerEvents: "none",
    ...style
  }} />
);
 


export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#050714" }}>
      <NavBar />
      <HeroSection />
      <VideoMockup />
      <FeaturesSection />
      <StatsSection />
      <PricingSection />
      <Footer />
    </div>
  )
}
