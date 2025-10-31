import React from 'react'

function AboutUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            من نحن
          </h1>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            نحن شركة متخصصة في تقديم أفضل المنتجات والخدمات لعملائنا.
            نسعى دائماً للتميز والابتكار في كل ما نقوم به.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-green-600 mb-4">رؤيتنا</h3>
              <p className="text-gray-600">
                أن نكون الشركة الرائدة في مجالنا من خلال تقديم حلول مبتكرة وخدمات متميزة.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">مهمتنا</h3>
              <p className="text-gray-600">
                تقديم منتجات عالية الجودة وخدمة عملاء استثنائية لتحقيق رضا عملائنا الكامل.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AboutUsPage
