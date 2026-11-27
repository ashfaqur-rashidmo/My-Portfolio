import React from 'react';
import { Reveal } from './reveal';
import { GithubOverview } from "@/components/portfolio/github-overview";

const CodingProfile = () => {
    return (
         <section className="container-page py-16 sm:py-20">
                <Reveal><GithubOverview /></Reveal>
              </section>
        
    );
};

export default CodingProfile;