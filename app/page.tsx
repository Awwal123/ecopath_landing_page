"use client";

import { Hero } from "@/app/components/ecopath/Hero";
import { Nav, Footer } from "@/app/components/ecopath/Nav";
import {
  Problem,
  Solution,
  HowItWorks,
  Features,
  AppShowcase,
  Roadmap,
  Impact,
  Testimonials,
  FAQ,
  FinalCTA,
} from "@/app/components/ecopath/Section";

export default function Page() {
  return (
    <div className="min-h-dvh bg-background text-foreground overflow-x-clip">
      <Nav />

      <main id="main">
        <Hero />
        <section id="problem"><Problem /></section>
        <section id="solution"><Solution /></section>
        <section id="how"><HowItWorks /></section>
        <section id="features"><Features /></section>
        <section id="showcase"><AppShowcase /></section>
        <section id="roadmap"><Roadmap /></section>
        <Impact />
        <Testimonials />
        <section id="faq"><FAQ /></section>
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}