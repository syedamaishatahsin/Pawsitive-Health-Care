import { useEffect, useState } from 'react';
import { AboutContactView } from './components/AboutContactView';
import { BottomTabBar } from './components/BottomTabBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MobileDrawer } from './components/MobileDrawer';
import { RescueView } from './components/RescueView';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesView } from './components/ServicesView';
import { VetsView } from './components/VetsView';
import {
  ClinicBooking,
  ClinicService,
  INITIAL_INTAKES,
  NavTab,
} from './data/clinicData';

const STORAGE_KEY = 'pawsitive_bd_intakes_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeFormTab, setActiveFormTab] = useState<'book' | 'rescue'>('book');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedDoctor, setPreselectedDoctor] = useState<string | undefined>(undefined);
  const [selectedServiceModal, setSelectedServiceModal] = useState<ClinicService | null>(null);

  const [intakes, setIntakes] = useState<ClinicBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_INTAKES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(intakes));
    } catch {
      // Ignore storage write errors
    }
  }, [intakes]);

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToConnect = (
    formTab: 'book' | 'rescue',
    options?: { service?: string; doctor?: string }
  ) => {
    setActiveFormTab(formTab);
    if (options?.service) setPreselectedService(options.service);
    if (options?.doctor) setPreselectedDoctor(options.doctor);

    setActiveTab('home');
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById('connect-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  };

  const handleAddIntake = (newIntake: ClinicBooking) => {
    setIntakes((prev) => [newIntake, ...prev]);
  };

  const handleRemoveIntake = (id: string) => {
    setIntakes((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9ff] text-[#181c20]">
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onBookAppointment={() => scrollToConnect('book')}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <MobileDrawer
        isOpen={isDrawerOpen}
        activeTab={activeTab}
        onClose={() => setIsDrawerOpen(false)}
        onNavigate={handleNavigate}
        onBookAppointment={() => scrollToConnect('book')}
      />

      <main className="flex-1 flex flex-col">
        {activeTab === 'home' && (
          <HomeView
            activeFormTab={activeFormTab}
            onFormTabChange={setActiveFormTab}
            preselectedService={preselectedService}
            preselectedDoctor={preselectedDoctor}
            intakes={intakes}
            onAddIntake={handleAddIntake}
            onRemoveIntake={handleRemoveIntake}
            onSelectService={(service) => setSelectedServiceModal(service)}
            onScrollToConnect={(tab, doctorName) =>
              scrollToConnect(tab, { doctor: doctorName })
            }
          />
        )}

        {activeTab === 'services' && (
          <ServicesView
            onBookService={(serviceValue) =>
              scrollToConnect('book', { service: serviceValue })
            }
            onRequestRescue={() => scrollToConnect('rescue')}
          />
        )}

        {activeTab === 'rescue' && (
          <RescueView
            intakes={intakes}
            onAddIntake={handleAddIntake}
            onRemoveIntake={handleRemoveIntake}
          />
        )}

        {activeTab === 'vets' && (
          <VetsView
            onBookWithDoctor={(doctorName) =>
              scrollToConnect('book', { doctor: doctorName })
            }
          />
        )}

        {(activeTab === 'about' || activeTab === 'contact') && (
          <AboutContactView
            mode={activeTab}
            onBookAppointment={() => scrollToConnect('book')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <BottomTabBar activeTab={activeTab} onNavigate={handleNavigate} />

      <ServiceDetailModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onBookService={(serviceValue) =>
          scrollToConnect('book', { service: serviceValue })
        }
        onOpenRescueForm={() => scrollToConnect('rescue')}
      />
    </div>
  );
}
