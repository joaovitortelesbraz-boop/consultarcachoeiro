import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageTransition } from './components/PageTransition';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ClinicPage } from './pages/ClinicPage';
import { ContactPage } from './pages/ContactPage';
import { ExamsPage } from './pages/ExamsPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProfessionalsPage } from './pages/ProfessionalsPage';
import { SpecialtiesPage } from './pages/SpecialtiesPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <PageTransition>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/especialidades" element={<SpecialtiesPage />} />
          <Route path="/profissionais" element={<ProfessionalsPage />} />
          <Route path="/exames" element={<ExamsPage />} />
          <Route path="/clinica" element={<ClinicPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="/termos" element={<TermsPage />} />
        </Routes>
      </PageTransition>
      <Footer />
      <WhatsAppFloat />
    </BrowserRouter>
  );
}
