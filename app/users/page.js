"use client";

import useSWR from "swr";
import { useState } from "react";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function UsersPage() {
  const { data, error, mutate } = useSWR("/api/users", fetcher);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "user" });
  const [rowLoading, setRowLoading] = useState({});
  const [editFieldErrors, setEditFieldErrors] = useState({});

  if (error) return <div className="p-6">حدث خطأ في تحميل المستخدمين.</div>;
  if (!data) return <div className="p-6">جاري التحميل...</div>;

  async function handleDelete(id) {
    if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    setRowLoading((s) => ({ ...s, [id]: true }));
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        alert(payload.error || "فشل الحذف");
      }
      mutate();
    } finally {
      setRowLoading((s) => ({ ...s, [id]: false }));
    }
  }

  function startEdit(user) {
    setEditingId(user._id);
    setForm({ name: user.name, email: user.email, role: user.role || "user" });
  }

  async function saveEdit(id) {
    // client-side validation
    const fields = {};
    if (!form.name) fields.name = "الاسم مطلوب";
    if (!form.email) fields.email = "البريد الإلكتروني مطلوب";
    if (fields.name || fields.email) {
      setEditFieldErrors((e) => ({ ...e, [id]: fields }));
      return;
    }

    setRowLoading((s) => ({ ...s, [id]: true }));
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (payload?.fields)
          setEditFieldErrors((e) => ({ ...e, [id]: payload.fields }));
        else alert(payload.error || "فشل التحديث");
        return;
      }
      setEditingId(null);
      setEditFieldErrors((e) => ({ ...e, [id]: {} }));
      mutate();
    } finally {
      setRowLoading((s) => ({ ...s, [id]: false }));
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            لوحة إدارة المستخدمين
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            قائمة المستخدمين
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            إدارة شاملة للمستخدمين مع إمكانيات التعديل والحذف الآمنة
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">إجمالي المستخدمين</p>
                <p className="text-2xl font-bold text-gray-900">{data.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">مستخدمين عاديين</p>
                <p className="text-2xl font-bold text-gray-900">{data.filter(u => u.role === 'user').length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-600">المشرفين</p>
                <p className="text-2xl font-bold text-gray-900">{data.filter(u => u.role === 'admin').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Users Grid */}
        <div className="space-y-6">
          {data.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">لا يوجد مستخدمين بعد</h3>
              <p className="text-gray-600 mb-6">ابدأ بإضافة أول مستخدم للنظام</p>
              <a
                href="/add-user"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm"
              >
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                إضافة مستخدم جديد
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.map((user) => (
                <div
                  key={user._id}
                  className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300"
                >
                  <div className="p-6">
                    {/* User Avatar and Basic Info */}
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="mr-4 flex-1">
                        <h3 className="font-bold text-gray-900 text-lg">{user.name}</h3>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.role === 'admin'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {user.role === 'admin' ? 'مشرف' : 'مستخدم'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">البريد الإلكتروني</p>
                      <p className="text-gray-900 font-medium">{user.email}</p>
                    </div>

                    {/* Edit Form */}
                    {editingId === user._id ? (
                      <div className="space-y-4 border-t pt-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                          <input
                            value={form.name}
                            onChange={(e) => {
                              setForm((s) => ({ ...s, name: e.target.value }));
                              setEditFieldErrors((ef) => ({
                                ...ef,
                                [user._id]: { ...(ef[user._id] || {}), name: "" },
                              }));
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="الاسم"
                          />
                          {editFieldErrors[user._id]?.name && (
                            <p className="text-red-600 text-sm mt-1">{editFieldErrors[user._id].name}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                          <input
                            value={form.email}
                            onChange={(e) => {
                              setForm((s) => ({ ...s, email: e.target.value }));
                              setEditFieldErrors((ef) => ({
                                ...ef,
                                [user._id]: { ...(ef[user._id] || {}), email: "" },
                              }));
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="email@example.com"
                          />
                          {editFieldErrors[user._id]?.email && (
                            <p className="text-red-600 text-sm mt-1">{editFieldErrors[user._id].email}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">الدور</label>
                          <select
                            value={form.role}
                            onChange={(e) =>
                              setForm((s) => ({ ...s, role: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                          >
                            <option value="user">مستخدم</option>
                            <option value="admin">مشرف</option>
                          </select>
                        </div>
                      </div>
                    ) : null}

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-6">
                      {editingId === user._id ? (
                        <>
                          <button
                            onClick={() => saveEdit(user._id)}
                            disabled={rowLoading[user._id]}
                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {rowLoading[user._id] ? (
                              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                            حفظ
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                          >
                            إلغاء
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(user)}
                            className="flex-1 bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-700 transition-colors duration-200 flex items-center justify-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            تعديل
                          </button>
                          <button
                            onClick={() => handleDelete(user._id)}
                            disabled={rowLoading[user._id]}
                            className="px-4 py-2 border border-red-300 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {rowLoading[user._id] ? (
                              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            )}
                            حذف
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
