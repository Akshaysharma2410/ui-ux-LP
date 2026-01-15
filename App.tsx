
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseInfoBar from './components/CourseInfoBar';
import ProgramHighlights from './components/ProgramHighlights';
import AboutSection from './components/AboutSection';
import ComparisonTable from './components/ComparisonTable';
import Curriculum from './components/Curriculum';
import WhatYoullDo from './components/WhatYoullDo';
import Tools from './components/Tools';
import AIClinic from './components/AIClinic';
import CareerCommitment from './components/CareerCommitment';
import BuiltForYou from './components/BuiltForYou';
import IdealFor from './components/IdealFor';
import QualifyingTest from './components/QualifyingTest';
import Roles from './components/Roles';
import ApplicationPath from './components/ApplicationPath';
import FeeStructure from './components/FeeStructure';
import Leadership from './components/Leadership';
import VideoSection from './components/VideoSection';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <CourseInfoBar />
        <div className="py-10 sm:py-10">
          <ProgramHighlights />
        </div>
        <div className="bg-gray-50 py-10 sm:py-10">
          <AboutSection />
        </div>
        <div className="py-20 sm:py-24">
          <ComparisonTable />
        </div>
        <div className="bg-gray-50 py-20 sm:py-24">
          <Curriculum />
        </div>
        <div className="py-20 sm:py-24">
          <WhatYoullDo />
        </div>
        <div className="py-20 sm:py-10">
          <Tools />
        </div>
        <div className="bg-gray-50 py-20 sm:py-24">
          <AIClinic />
        </div>
        <div className="py-20 sm:py-24">
         <CareerCommitment />
        </div>
        <div className="bg-gray-50 py-20 sm:py-24">
            <BuiltForYou />
        </div>
        <div className="py-20 sm:py-24">
            <IdealFor />
        </div>
        {/* <div className="bg-gray-50 py-20 sm:py-24">
            <QualifyingTest />
        </div> */}
        <div className="py-20 sm:py-24">
            <Roles />
        </div>
        <div className="bg-gray-50 py-20 sm:py-24">
            <ApplicationPath />
        </div>
        {/* <div className="py-20 sm:py-24">
            <FeeStructure />
        </div> */}
        <div className="bg-gray-50 py-10 sm:py-10">
            <Leadership />
        </div>
        <CTA />
        <div className="py-20 sm:py-24">
            <FAQ />
        </div>
      </main>
    <FloatingButtons />

      <Footer />
    </div>
  );
};

export default App;