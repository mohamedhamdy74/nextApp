import React from 'react'

function SiteFooter() {
  return (
    <>
  {/* Footer */}
  <footer style={{
    background: 'linear-gradient(90deg, #1f2937 0%, #111827 100%)',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    marginTop: 'auto',
    color: '#ffffff'
  }}>
    <div style={{
      maxWidth: '80rem',
      margin: '0 auto',
      padding: '3rem 1.5rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem'
    }}>
      {/* Column 1: Company Info */}
      <div>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#ffffff'
        }}>الشركة</h3>
        <p style={{
          color: '#d1d5db',
          marginTop: '0.75rem'
        }}>
          نقدم منتجات عالية الجودة مع تجربة تسوق سلسة.
        </p>
        <p style={{
          color: '#d1d5db',
          marginTop: '0.5rem'
        }}>© 2024 جميع الحقوق محفوظة.</p>
      </div>
      {/* Column 2: Quick Links */}
      <div>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#ffffff'
        }}>روابط سريعة</h3>
        <ul style={{
          marginTop: '0.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <li>
            <a
              href="#"
              style={{
                color: '#d1d5db',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#fbbf24'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              الرئيسية
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#d1d5db',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#fbbf24'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              التسوق
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#d1d5db',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#fbbf24'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              من نحن
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#d1d5db',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#fbbf24'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              اتصل بنا
            </a>
          </li>
        </ul>
      </div>
      {/* Column 3: Customer Service */}
      <div>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#ffffff'
        }}>
          خدمة العملاء
        </h3>
        <ul style={{
          marginTop: '0.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <li>
            <a
              href="#"
              style={{
                color: '#6b7280',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#4f46e5'}
              onMouseLeave={(e) => e.target.style.color = '#6b7280'}
            >
              الأسئلة الشائعة
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#6b7280',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#4f46e5'}
              onMouseLeave={(e) => e.target.style.color = '#6b7280'}
            >
              الشحن والإرجاع
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#6b7280',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#4f46e5'}
              onMouseLeave={(e) => e.target.style.color = '#6b7280'}
            >
              سياسة الخصوصية
            </a>
          </li>
          <li>
            <a
              href="#"
              style={{
                color: '#6b7280',
                textDecoration: 'none',
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#4f46e5'}
              onMouseLeave={(e) => e.target.style.color = '#6b7280'}
            >
              الشروط والأحكام
            </a>
          </li>
        </ul>
      </div>
      {/* Column 4: Newsletter Subscription */}
      <div>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#ffffff'
        }}>ابق على اطلاع</h3>
        <p style={{
          color: '#d1d5db',
          marginTop: '0.75rem'
        }}>
          اشترك في نشرتنا الإخبارية للحصول على عروض حصرية وتحديثات.
        </p>
        <div style={{
          marginTop: '1rem',
          display: 'flex'
        }}>
          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              border: '1px solid #d1d5db',
              borderTopLeftRadius: '0.5rem',
              borderBottomLeftRadius: '0.5rem',
              borderTopRightRadius: '0',
              borderBottomRightRadius: '0',
              outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
          />
          <button style={{
            backgroundColor: '#eab308',
            color: '#ffffff',
            padding: '0.75rem 1rem',
            borderTopRightRadius: '0.5rem',
            borderBottomRightRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#ca8a04'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#eab308'}>
            اشتراك
          </button>
        </div>
      </div>
    </div>


  </footer>
</>

  )
}

export default SiteFooter
