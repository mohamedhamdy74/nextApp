"use client";

import Link from "next/link";
import { useState } from "react";

export default function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationLinks = [
    { path: "/", name: "الرئيسية" },
    { path: "/about", name: "من نحن" },
    { path: "/products", name: "المنتجات" },
    { path: "/users", name: "قائمة المستخدمين" },
    { path: "/login", name: "تسجيل الدخول" },
    { path: "/contact", name: "اتصل بنا" },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: '0',
      zIndex: '50',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '4rem'
        }}>
          {/* Logo */}
          <div style={{display: 'flex', alignItems: 'center'}}>
            <Link href="/" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none'
            }}>
              <div style={{position: 'relative'}}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  background: 'linear-gradient(135deg, #6366f1 0%, #9333ea 100%)',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s'
                }}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{color: '#ffffff'}}
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div style={{
                  position: 'absolute',
                  top: '-0.25rem',
                  right: '-0.25rem',
                  width: '0.75rem',
                  height: '0.75rem',
                  backgroundColor: '#4ade80',
                  borderRadius: '50%',
                  border: '2px solid #ffffff'
                }}></div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  background: 'linear-gradient(90deg, #4f46e5 0%, #9333ea 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  الشركة
                </span>
                <span style={{
                  fontSize: '0.75rem',
                  color: '#6b7280',
                  marginTop: '-0.25rem'
                }}>Professional Solutions</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav style={{
            display: 'none',
            alignItems: 'center',
            gap: '2rem'
          }} className="md:flex">
            {navigationLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                style={{
                  position: 'relative',
                  color: '#374151',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#4f46e5'}
                onMouseLeave={(e) => e.target.style.color = '#374151'}
              >
                {link.name}
                <span style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  width: '0',
                  height: '2px',
                  backgroundColor: '#4f46e5',
                  transition: 'width 0.2s'
                }}></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div style={{
            display: 'none',
            alignItems: 'center',
            gap: '1rem'
          }} className="md:flex">
            <Link
              href="/add-user"
              style={{
                background: 'linear-gradient(90deg, #4f46e5 0%, #9333ea 100%)',
                color: '#ffffff',
                padding: '0.5rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: '500',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              إضافة مستخدم
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                padding: '0.5rem',
                borderRadius: '0.5rem',
                color: '#374151',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#4f46e5';
                e.target.style.backgroundColor = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#374151';
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              <svg
                style={{
                  width: '1.5rem',
                  height: '1.5rem',
                  transition: 'transform 0.2s'
                }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div style={{
          transition: 'all 0.3s ease-in-out',
          maxHeight: isMenuOpen ? '24rem' : '0',
          opacity: isMenuOpen ? '1' : '0',
          overflow: isMenuOpen ? 'visible' : 'hidden'
        }} className="md:hidden">
          <div style={{
            padding: '1rem 0',
            gap: '0.5rem',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {navigationLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: '#374151',
                  borderRadius: '0.5rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.target.style.color = '#4f46e5';
                  e.target.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#374151';
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                {link.name}
              </Link>
            ))}
            <div style={{padding: '0 1rem', paddingTop: '0.5rem'}}>
              <Link
                href="/add-user"
                style={{
                  width: '100%',
                  background: 'linear-gradient(90deg, #4f46e5 0%, #9333ea 100%)',
                  color: '#ffffff',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  fontWeight: '500',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none'
                }}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={(e) => {
                  e.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                إضافة مستخدم
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
