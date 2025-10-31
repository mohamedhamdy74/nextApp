"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

function MainHomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l3 6 6 .5-4.5 3.5L19 18l-7-4-7 4 2.5-5.5L3 8.5 9 8 12 2z" fill="#4F46E5" />
        </svg>
      ),
      title: "جودة مضمونة",
      description: "منتجات مختارة بعناية ومعايير جودة صارمة لضمان رضاك التام.",
      color: "from-indigo-500 to-purple-600"
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#10B981"/>
        </svg>
      ),
      title: "خدمة سريعة",
      description: "دعم فني سريع ومتعاون، وشحن موثوق لتوصيل المنتجات في أسرع وقت.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 1v22m11-11H1" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="3" stroke="#7C3AED" strokeWidth="2"/>
        </svg>
      ),
      title: "أسعار تنافسية",
      description: "عروض مستمرة وتسعير شفاف لمساعدتك على توفير المزيد من المال.",
      color: "from-purple-500 to-pink-600"
    }
  ];

  const stats = [
    { number: "500+", label: "عميل راضي" },
    { number: "50+", label: "منتج متميز" },
    { number: "24/7", label: "دعم فني" },
    { number: "99%", label: "رضا العملاء" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative" style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        color: 'white',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          inset: '0',
          opacity: '0.1'
        }}>
          <div style={{
            position: 'absolute',
            inset: '0',
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center" style={{
            transition: 'all 1s',
            opacity: isVisible ? '1' : '0',
            transform: isVisible ? 'translateY(0)' : 'translateY(2rem)'
          }}>
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full" style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '2rem'
            }}>
              <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              منصة إدارة المستخدمين المتقدمة
            </div>

            {/* Main Heading */}
            <h1 style={{
              fontSize: 'clamp(2.25rem, 5vw, 4.5rem)',
              fontWeight: '900',
              marginBottom: '1.5rem',
              lineHeight: '1.1'
            }}>
              إدارة المستخدمين بـ
              <span style={{
                display: 'block',
                background: 'linear-gradient(90deg, #60a5fa 0%, #a855f7 50%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                احترافية عالية
              </span>
            </h1>

            {/* Subheading */}
            <p style={{
              fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
              color: '#cbd5e1',
              marginBottom: '3rem',
              maxWidth: '56rem',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6'
            }}>
              منصة شاملة لإدارة المستخدمين مع واجهة مستخدم حديثة وآمنة تضمن أفضل تجربة للمستخدمين والإداريين على حد سواء.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/users"
                style={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #9333ea 100%)',
                  color: 'white',
                  padding: '1rem 2rem',
                  borderRadius: '1rem',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                  transition: 'all 0.3s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 35px 60px -12px rgba(37, 99, 235, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
                }}
              >
                <svg className="w-6 h-6" style={{transition: 'transform 0.3s'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
                عرض المستخدمين
              </Link>

              <Link
                href="/add-user"
                style={{
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  color: 'white',
                  padding: '1rem 2rem',
                  borderRadius: '1rem',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  backdropFilter: 'blur(4px)',
                  transition: 'all 0.3s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }}
              >
                <svg className="w-6 h-6" style={{transition: 'transform 0.3s'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                إضافة مستخدم جديد
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div style={{
          position: 'absolute',
          top: '5rem',
          left: '2.5rem',
          width: '8rem',
          height: '8rem',
          backgroundColor: 'rgba(59, 130, 246, 0.2)',
          borderRadius: '50%',
          filter: 'blur(24px)',
          animation: 'pulse 2s infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '10rem',
          right: '5rem',
          width: '6rem',
          height: '6rem',
          backgroundColor: 'rgba(147, 51, 234, 0.2)',
          borderRadius: '50%',
          filter: 'blur(24px)',
          animation: 'pulse 2s infinite',
          animationDelay: '1s'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '5rem',
          left: '25%',
          width: '5rem',
          height: '5rem',
          backgroundColor: 'rgba(236, 72, 153, 0.2)',
          borderRadius: '50%',
          filter: 'blur(24px)',
          animation: 'pulse 2s infinite',
          animationDelay: '2s'
        }}></div>
      </section>

      {/* Stats Section */}
      <section style={{padding: '5rem 0', backgroundColor: '#ffffff'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 style={{
              fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
              fontWeight: '700',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              إحصائياتنا المميزة
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4b5563',
              maxWidth: '42rem',
              margin: '0 auto'
            }}>
              نعمل باستمرار على تحسين خدماتنا وتطوير منصتنا
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {stats.map((stat, index) => (
              <div key={index} className="text-center" style={{
                background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 100%)',
                padding: '2rem',
                borderRadius: '1rem',
                border: '1px solid #f3f4f6',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                e.target.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.transform = 'translateY(0)';
              }}>
                <div style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3rem)',
                  fontWeight: '900',
                  background: 'linear-gradient(90deg, #2563eb 0%, #9333ea 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '0.75rem'
                }}>
                  {stat.number}
                </div>
                <div style={{
                  color: '#374151',
                  fontWeight: '600',
                  fontSize: '1.125rem'
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '6rem 0',
        background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 style={{
              fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
              fontWeight: '700',
              color: '#111827',
              marginBottom: '1rem'
            }}>
              مميزات منصتنا
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4b5563',
              maxWidth: '42rem',
              margin: '0 auto'
            }}>
              نقدم لك أدوات متقدمة وآمنة لإدارة المستخدمين بكفاءة واحترافية
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#ffffff',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #f3f4f6',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
                  e.target.style.transform = 'translateY(-4px)';
                  const icon = e.target.querySelector('.feature-icon');
                  if (icon) icon.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                  e.target.style.transform = 'translateY(0)';
                  const icon = e.target.querySelector('.feature-icon');
                  if (icon) icon.style.transform = 'scale(1)';
                }}
              >
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}>
                  <div className="feature-icon" style={{
                    padding: '1rem',
                    borderRadius: '0.75rem',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)',
                    marginBottom: '1.5rem',
                    transition: 'transform 0.3s',
                    boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.3)'
                  }}>
                    <div style={{color: '#ffffff'}}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#111827',
                    marginBottom: '0.75rem'
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    color: '#4b5563',
                    lineHeight: '1.6'
                  }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 0',
        background: 'linear-gradient(90deg, #2563eb 0%, #9333ea 50%, #2563eb 100%)',
        color: '#ffffff'
      }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 style={{
            fontSize: 'clamp(1.875rem, 4vw, 2.25rem)',
            fontWeight: '700',
            marginBottom: '1.5rem'
          }}>
            ابدأ إدارة مستخدميك باحترافية
          </h2>
          <p style={{
            fontSize: '1.125rem',
            color: '#bfdbfe',
            marginBottom: '3rem',
            maxWidth: '42rem',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            سجل أول مستخدم الآن واستمتع بجميع مميزات منصتنا المتقدمة
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/add-user"
              style={{
                backgroundColor: '#ffffff',
                color: '#2563eb',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '1.125rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                transition: 'all 0.3s',
                textDecoration: 'none',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.boxShadow = '0 35px 60px -12px rgba(37, 99, 235, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
              }}
            >
              إضافة أول مستخدم
            </Link>
            <Link
              href="/users"
              style={{
                border: '2px solid #ffffff',
                color: '#ffffff',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '1.125rem',
                transition: 'all 0.3s',
                textDecoration: 'none',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.color = '#2563eb';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#ffffff';
              }}
            >
              عرض جميع المستخدمين
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MainHomePage;
