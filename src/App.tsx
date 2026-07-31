import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/components/admin/Toast';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { BackToTop } from '@/components/layout/BackToTop';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Portfolio } from '@/components/sections/Portfolio';
import { Process } from '@/components/sections/Process';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { RequireAuth } from '@/components/admin/RequireAuth';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { LoginPage } from '@/components/admin/LoginPage';
import { DashboardPage } from '@/components/admin/pages/DashboardPage';
import { ServicesAdmin } from '@/components/admin/pages/ServicesAdmin';
import { PortfolioAdmin } from '@/components/admin/pages/PortfolioAdmin';
import { PricingAdmin } from '@/components/admin/pages/PricingAdmin';
import { TestimonialsAdmin } from '@/components/admin/pages/TestimonialsAdmin';
import { FaqsAdmin } from '@/components/admin/pages/FaqsAdmin';
import { SubmissionsAdmin } from '@/components/admin/pages/SubmissionsAdmin';
import { SettingsAdmin } from '@/components/admin/pages/SettingsAdmin';

function PublicSite() {
  return (
    <SettingsProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <WhyChooseUs />
        <Portfolio />
        <Process />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </SettingsProvider>
  );
}

function AdminApp() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="login" element={<LoginPage />} />
            <Route
              element={
                <RequireAuth>
                  <AdminLayout />
                </RequireAuth>
              }
            >
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="services" element={<ServicesAdmin />} />
              <Route path="portfolio" element={<PortfolioAdmin />} />
              <Route path="pricing" element={<PricingAdmin />} />
              <Route path="testimonials" element={<TestimonialsAdmin />} />
              <Route path="faqs" element={<FaqsAdmin />} />
              <Route path="submissions" element={<SubmissionsAdmin />} />
              <Route path="settings" element={<SettingsAdmin />} />
            </Route>
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<PublicSite />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
