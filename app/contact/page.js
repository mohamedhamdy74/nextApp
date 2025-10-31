import React from 'react'

function ContactUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            اتصل بنا
          </h1>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            نحن هنا لمساعدتك. تواصل معنا في أي وقت وسنكون سعداء بمساعدتك.
          </p>
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-purple-600 mb-2">الهاتف</h3>
                <p className="text-gray-600">+20 123 456 7890</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-purple-600 mb-2">البريد الإلكتروني</h3>
                <p className="text-gray-600">info@company.com</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-purple-600 mb-2">العنوان</h3>
                <p className="text-gray-600">القاهرة، مصر</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ContactUsPage
