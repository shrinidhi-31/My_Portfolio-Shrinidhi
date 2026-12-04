/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySelectorModal } from './components/GallerySelectorModal';
import { Header } from './components/Header';
import type { RouteId } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { BeyondCodePage } from './pages/BeyondCodePage';
import { ContactPage } from './pages/ContactPage';
import { EditorialProjectPage } from './pages/EditorialProjectPage';
import { HomePage } from './pages/HomePage';
import { RushPassCaseStudy } from './pages/RushPassCaseStudy';
import { SelectedWorkPage } from './pages/SelectedWorkPage';
import { TaskFlowCaseStudy } from './pages/TaskFlowCaseStudy';
import { VaccinationCaseStudy } from './pages/VaccinationCaseStudy';

const HASH_TO_ROUTE: Record<string, RouteId> = {
  '': 'overview',
  '#overview': 'overview',
  '#home': 'overview',
  '#work': 'work',
  '#selected-work': 'work',
  '#about': 'about',
  '#beyond': 'beyond',
  '#contact': 'contact',
  '#work/rushpass': 'case-rushpass',
  '#work/taskflow': 'case-taskflow',
  '#work/vaccination': 'case-vaccination',
  '#work/medverify': 'case-medverify',
  '#work/compliance': 'case-compliance',
};

const ROUTE_TO_HASH: Record<RouteId, string> = {
  overview: '#overview',
  work: '#work',
  about: '#about',
  beyond: '#beyond',
  contact: '#contact',
  'case-rushpass': '#work/rushpass',
  'case-taskflow': '#work/taskflow',
  'case-vaccination': '#work/vaccination',
  'case-medverify': '#work/medverify',
  'case-compliance': '#work/compliance',
};

const ROUTE_TITLES: Record<RouteId, string> = {
  overview: 'Shrinidhi S Badiger — The Editorial Architect',
  work: 'Selected Work — Shrinidhi S Badiger',
  about: 'About & Skills — Shrinidhi S Badiger',
  beyond: 'Beyond Code & Achievements — Shrinidhi S Badiger',
  contact: 'Contact — Shrinidhi S Badiger',
  'case-rushpass': 'RushPass Case Study — Shrinidhi S Badiger',
  'case-taskflow': 'TaskFlow Case Study — Shrinidhi S Badiger',
  'case-vaccination': 'Vaccination Management System — Shrinidhi S Badiger',
  'case-medverify': 'MedVerify — Shrinidhi S Badiger',
  'case-compliance': 'AI Compliance Engine — Shrinidhi S Badiger',
};

function getInitialRoute(): RouteId {
  if (typeof window === 'undefined') return 'overview';
  return HASH_TO_ROUTE[window.location.hash] || 'overview';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(getInitialRoute);
  const [gallerySelectorOpen, setGallerySelectorOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const next = HASH_TO_ROUTE[window.location.hash] || 'overview';
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = (nextRoute: RouteId) => {
    setRoute(nextRoute);
    const nextHash = ROUTE_TO_HASH[nextRoute];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface text-light-on-surface font-body antialiased">
      <Header currentRoute={route} onNavigate={navigate} />

      {route === 'overview' && <HomePage onNavigate={navigate} />}
      {route === 'work' && (
        <SelectedWorkPage
          onNavigate={navigate}
          onOpenGallerySelector={() => setGallerySelectorOpen(true)}
        />
      )}
      {route === 'about' && <AboutPage />}
      {route === 'beyond' && <BeyondCodePage />}
      {route === 'contact' && <ContactPage />}
      {route === 'case-rushpass' && <RushPassCaseStudy onNavigate={navigate} />}
      {route === 'case-taskflow' && <TaskFlowCaseStudy onNavigate={navigate} />}
      {route === 'case-vaccination' && <VaccinationCaseStudy onNavigate={navigate} />}
      {route === 'case-medverify' && (
        <EditorialProjectPage projectKey="medverify" onNavigate={navigate} />
      )}
      {route === 'case-compliance' && (
        <EditorialProjectPage projectKey="compliance" onNavigate={navigate} />
      )}

      <Footer currentRoute={route} />

      <GallerySelectorModal
        isOpen={gallerySelectorOpen}
        onClose={() => setGallerySelectorOpen(false)}
        onOpenCaseStudy={navigate}
      />
    </div>
  );
}
