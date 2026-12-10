"use client";

import { MainFooterComponent } from "@/components/layout";
import {
  HOME_CONTENT_DEFAULT,
  PACKAGE_TERMS_CONTENT_DEFAULT,
} from "@/constants/site-content";
import { useSiteContent } from "@/hooks/api/queries/customer/use-site-content";
import { useEffect } from "react";

import {
  HOME_CSS,
  HomeClassesSection,
  HomeHeroSection,
  HomeLocationsSection,
  HomePricingSection,
  HomeShopSection,
  HomeTrainingSection,
  HomeWorkshopsSection,
} from "./sections";

export const HomeView = () => {
  const { content: home } = useSiteContent("home", HOME_CONTENT_DEFAULT);
  const { content: packageTerms } = useSiteContent(
    "package_terms",
    PACKAGE_TERMS_CONTENT_DEFAULT,
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".client-content .reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col w-full font-serif">
      <style>{HOME_CSS}</style>

      <div className="client-content">
        <HomeHeroSection content={home.hero} />
        <HomeClassesSection content={home.classes} />
        <HomeWorkshopsSection content={home.workshops} />
        <HomeTrainingSection content={home.training} />
        <HomeLocationsSection content={home.locations} />
        <HomePricingSection content={home.pricing} terms={packageTerms} />
        <HomeShopSection content={home.shop} />
      </div>

      <MainFooterComponent />
    </div>
  );
};
