import { SiteProvider, useSite } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { ToastStack } from './components/ToastStack';
import { AdminPortalModal } from './components/admin/AdminPortalModal';
import { ServiceRequestModal } from './components/ServiceRequestModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ResumePage } from './pages/ResumePage';
import { JourneyPage } from './pages/JourneyPage';
import { BlogPage } from './pages/BlogPage';
import { TerminalPage } from './pages/TerminalPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { ContactPage } from './pages/ContactPage';

function PortfolioShell() {
  const { currentPage } = useSite();

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'resume':
        return <ResumePage />;
      case 'journey':
        return <JourneyPage />;
      case 'blog':
        return <BlogPage />;
      case 'terminal':
        return <TerminalPage />;
      case 'infrastructure':
        return <InfrastructurePage />;
      case 'design-system':
        return <DesignSystemPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--canvas)',
        color: 'var(--ink-primary)',
      }}
    >
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CommandPalette />
      <ServiceRequestModal />
      <AdminPortalModal />
      <ToastStack />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <PortfolioShell />
    </SiteProvider>
  );
}
