import React from 'react';
import {
  AboutPage,
  ApproachPage,
  BusinessServicesPage,
  CoverPage,
  SolutionsIndustriesPage,
  VisionMissionPage,
} from './BrochurePagesFirstHalf';
import {
  ContactBackCoverPage,
  CosmoClubPage,
  FoundersPage,
  MsAcademyPage,
  ProposedStaffErpPage,
  TechnologyPage,
  WhyWebifyzPage,
} from './BrochurePagesSecondHalf';

export function BrochurePageRenderer({ page, onOpenPdfMode, onNavigatePage }) {
  switch (page.id) {
    case 'cover':
      return <CoverPage page={page} onNavigatePage={onNavigatePage} />;
    case 'about':
      return <AboutPage page={page} />;
    case 'vision-mission':
      return <VisionMissionPage page={page} />;
    case 'approach':
      return <ApproachPage page={page} />;
    case 'solutions-1':
      return <SolutionsIndustriesPage page={page} />;
    case 'solutions-2':
      return <BusinessServicesPage page={page} />;
    case 'project-ms-academy':
      return <MsAcademyPage page={page} />;
    case 'project-cosmo-club':
      return <CosmoClubPage page={page} />;
    case 'proposed-staff-erp':
      return <ProposedStaffErpPage page={page} />;
    case 'technology':
      return <TechnologyPage page={page} />;
    case 'why-webifyz':
      return <WhyWebifyzPage page={page} />;
    case 'founders':
      return <FoundersPage page={page} />;
    case 'contact':
      return (
        <ContactBackCoverPage page={page} onOpenPdfMode={onOpenPdfMode} />
      );
    default:
      return null;
  }
}
