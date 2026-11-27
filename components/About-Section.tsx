
import React from "react";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data";

const AboutSection = () => {
  return (
    <section className="section container-page">
      <Reveal className="w-full">
        <span className="eyebrow">About Me</span>

        <h2 className="section-title mt-4 text-2xl sm:text-3xl lg:text-4xl">
          A Little About Me
        </h2>

        <p className="mt-6 w-full leading-8 text-justify">
          {profile.introduction[0]}
        </p>
      </Reveal>
    </section>
  );
};

export default AboutSection;
