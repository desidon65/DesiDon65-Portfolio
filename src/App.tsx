/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Route, Routes} from 'react-router-dom';
import {AboutAndExperienceSection} from './components/AboutAndExperienceSection';
import {ContactAndDiscordSection} from './components/ContactAndDiscordSection';
import {ExpertiseSection} from './components/ExpertiseSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import MatrixRain from './components/MatrixRain.jsx';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';
import {WebSellersSection} from './components/WebSellersSection';
import {DEFAULT_PORTFOLIO_DATA} from './data/portfolioData';
import type {
  ContactConfig,
  PortfolioData,
  ProjectItem,
  SkillCategory,
} from './types/portfolio';

const STORAGE_KEY = 'desidon_portfolio_v2';

function loadInitialData(): PortfolioData {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(saved) as Partial<PortfolioData>;

    const defaultProjectImages = new Map(
      DEFAULT_PORTFOLIO_DATA.projects.map((p) => [p.id, p.imageUrl]),
    );

    const mergedProjects = Array.isArray(parsed.projects)
      ? parsed.projects.map((p) => ({
          ...p,
          imageUrl: defaultProjectImages.get(p.id) ?? p.imageUrl ?? '',
        }))
      : DEFAULT_PORTFOLIO_DATA.projects;

    return {
      ...DEFAULT_PORTFOLIO_DATA,
      skillCategories: Array.isArray(parsed.skillCategories)
        ? parsed.skillCategories
        : DEFAULT_PORTFOLIO_DATA.skillCategories,
      projects: mergedProjects,
      contact: parsed.contact
        ? {...DEFAULT_PORTFOLIO_DATA.contact, ...parsed.contact}
        : DEFAULT_PORTFOLIO_DATA.contact,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadInitialData());

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          skillCategories: data.skillCategories,
          projects: data.projects,
          contact: data.contact,
        }),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const handleUpdateSkills = (skillCategories: SkillCategory[]) => {
    setData((prev) => ({...prev, skillCategories}));
  };

  const handleResetSkills = () => {
    setData((prev) => ({
      ...prev,
      skillCategories: DEFAULT_PORTFOLIO_DATA.skillCategories,
    }));
  };

  const handleUpdateProjects = (projects: ProjectItem[]) => {
    setData((prev) => ({...prev, projects}));
  };

  const handleResetProjects = () => {
    setData((prev) => ({
      ...prev,
      projects: DEFAULT_PORTFOLIO_DATA.projects,
    }));
  };

  const handleUpdateContact = (contact: ContactConfig) => {
    setData((prev) => ({...prev, contact}));
  };

  const portfolioView = (
    <div className="relative z-[1] min-h-screen overflow-x-clip bg-transparent text-slate-100">
      <Navbar />

      <main>
        <HeroSection
          profile={data.profile}
          discordUsername={data.contact.discordUsername}
          githubUrl={data.contact.githubUrl}
        />

        <AboutAndExperienceSection
          profile={data.profile}
          experience={data.experience}
          discordUsername={data.contact.discordUsername}
        />

        <WebSellersSection />

        <ExpertiseSection expertise={data.expertise} />

        <SkillsSection
          categories={data.skillCategories}
          onUpdateCategories={handleUpdateSkills}
          onResetCategories={handleResetSkills}
        />

        <ProjectsSection
          projects={data.projects}
          githubUrl={data.contact.githubUrl}
          onUpdateProjects={handleUpdateProjects}
          onResetProjects={handleResetProjects}
        />

        <ContactAndDiscordSection
          contact={data.contact}
          fullData={data}
          onUpdateContact={handleUpdateContact}
        />
      </main>

      <Footer />
    </div>
  );

  return (
    <>
      <MatrixRain />
      <Routes>
        <Route path="/" element={portfolioView} />
        <Route path="*" element={portfolioView} />
      </Routes>
    </>
  );
}
