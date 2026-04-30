import Header from './Header';
import Footer from './Footer';
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
