import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailsPage } from './pages/DestinationDetailsPage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailsPage } from './pages/PackageDetailsPage';
import { BookingPage } from './pages/BookingPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { TermsPage } from './pages/TermsPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { QATestLab } from './pages/QATestLab';

function MainApp() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<any>({});
  const [qaLabOpen, setQaLabOpen] = useState(false);

  // Parse path on initial load (support direct hash or path like #packages or packages.html)
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const pathname = window.location.pathname.replace(/^\//, '').replace('.html', '').trim();
      
      const target = hash || pathname || 'home';
      if (['destinations', 'packages', 'about', 'contact', 'booking', 'enquiry', 'testimonials', 'terms', 'profile', 'my-bookings', 'admin', 'login', 'register'].includes(target)) {
        setCurrentView(target);
      }
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  const navigateTo = (view: string, params: any = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update browser URL hash for deep linking
    if (view === 'home') {
      history.pushState(null, '', window.location.pathname);
    } else {
      window.location.hash = view;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={navigateTo}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage onNavigate={navigateTo} />
        )}

        {currentView === 'destinations' && (
          <DestinationsPage onNavigate={navigateTo} />
        )}

        {currentView === 'destination-details' && (
          <DestinationDetailsPage
            destinationId={viewParams.id || 'dest-coxs-bazar'}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'packages' && (
          <PackagesPage
            onNavigate={navigateTo}
            initialCategory={viewParams.category}
            initialQuery={viewParams.query}
          />
        )}

        {currentView === 'package-details' && (
          <PackageDetailsPage
            packageId={viewParams.id || 'pkg-coxs-bazar-deluxe'}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'booking' && (
          <BookingPage
            initialPackageId={viewParams.packageId}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'enquiry' && (
          <EnquiryPage
            defaultDestination={viewParams.defaultDestination}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'about' && (
          <AboutPage onNavigate={navigateTo} />
        )}

        {currentView === 'contact' && (
          <ContactPage onNavigate={navigateTo} />
        )}

        {currentView === 'login' && (
          <AuthPage initialTab="login" onNavigate={navigateTo} />
        )}

        {currentView === 'register' && (
          <AuthPage initialTab="register" onNavigate={navigateTo} />
        )}

        {currentView === 'admin-login' && (
          <AuthPage initialTab="admin" onNavigate={navigateTo} />
        )}

        {currentView === 'profile' && (
          <ProfilePage onNavigate={navigateTo} />
        )}

        {currentView === 'my-bookings' && (
          <MyBookingsPage onNavigate={navigateTo} />
        )}

        {currentView === 'testimonials' && (
          <TestimonialsPage onNavigate={navigateTo} />
        )}

        {currentView === 'terms' && (
          <TermsPage onNavigate={navigateTo} />
        )}

        {currentView === 'admin' && (
          <AdminDashboard onNavigate={navigateTo} />
        )}
      </main>

      {/* Footer (Rendered on all pages except Admin Dashboard for maximum workspace) */}
      {currentView !== 'admin' && (
        <Footer onNavigate={navigateTo} />
      )}

      {/* Interactive QA Test Lab Modal */}
      {qaLabOpen && (
        <QATestLab
          onNavigate={navigateTo}
          onClose={() => setQaLabOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
