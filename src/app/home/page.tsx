import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import CredentialBar from './components/CredentialBar';
import AdjusterRoster from './components/AdjusterRoster';
import CredentialsSection from './components/CredentialsSection';
import BookingForm from './components/BookingForm';
import RosterRequest from './components/RosterRequest';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <HeroSection />
      <CredentialBar />
      <AdjusterRoster />
      <CredentialsSection />
      <BookingForm />
      <RosterRequest />
      <Footer />
    </main>
  );
}