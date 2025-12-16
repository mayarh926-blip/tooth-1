'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Simple frontend validation
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields.');
      return;
    }

    // Show success message
    setSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: ''
    });

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: language === 'en' ? 'Phone' : 'الهاتف',
      details: ['+1 (234) 567-890', '+1 (234) 567-891'],
    },
    {
      icon: Mail,
      title: language === 'en' ? 'Email' : 'البريد الإلكتروني',
      details: ['info@brightsmile.com', 'appointments@brightsmile.com'],
    },
    {
      icon: MapPin,
      title: language === 'en' ? 'Address' : 'العنوان',
      details: [
        language === 'en'
          ? '123 Dental Street'
          : '١٢٣ شارع الأسنان',
        language === 'en'
          ? 'Medical District, City, State 12345'
          : 'الحي الطبي، المدينة، الولاية ١٢٣٤٥'
      ],
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Working Hours' : 'ساعات العمل',
      details: [
        language === 'en'
          ? 'Mon-Fri: 9:00 AM - 6:00 PM'
          : 'الإثنين - الجمعة: ٩:٠٠ ص - ٦:٠٠ م',
        language === 'en'
          ? 'Sat: 10:00 AM - 4:00 PM'
          : 'السبت: ١٠:٠٠ ص - ٤:٠٠ م'
      ],
    }
  ];

  const services = [
    language === 'en' ? 'General Dentistry' : 'طب الأسنان العام',
    language === 'en' ? 'Cosmetic Dentistry' : 'طب الأسنان التجميلي',
    language === 'en' ? 'Orthodontics' : 'تقويم الأسنان',
    language === 'en' ? 'Dental Implants' : 'زراعة الأسنان',
    language === 'en' ? 'Teeth Whitening' : 'تبييض الأسنان',
    language === 'en' ? 'Emergency Care' : 'رعاية طارئة'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'Contact ' : 'تواصل '}
              <span className="text-orange-500">
                {language === 'en' ? 'Us' : 'معنا'}
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {language === 'en'
                ? 'Get in touch with us to schedule an appointment or ask any questions. We are here to help you achieve your perfect smile.'
                : 'تواصل معنا لحجز موعد أو لطرح أي أسئلة. نحن هنا لمساعدتك في الحصول على ابتسامة مثالية.'}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-orange-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {language === 'en' ? 'Book an ' : 'احجز '}
                <span className="text-orange-500">
                  {language === 'en' ? 'Appointment' : 'موعدًا'}
                </span>
              </h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    {language === 'en'
                      ? 'Appointment Request Sent!'
                      : 'تم إرسال طلب الموعد بنجاح!'}
                  </p>
                  <p className="text-green-600 text-sm">
                    {language === 'en'
                      ? 'We will contact you soon to confirm your appointment.'
                      : 'سنتواصل معك قريبًا لتأكيد موعدك.'}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                    {language === 'en' ? 'Full Name *' : 'الاسم الكامل *'}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder={language === 'en' ? 'John Doe' : 'محمد أحمد'}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                      {language === 'en' ? 'Email *' : 'البريد الإلكتروني *'}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder={language === 'en' ? 'john@example.com' : 'name@example.com'}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                      {language === 'en' ? 'Phone *' : 'رقم الهاتف *'}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder={language === 'en' ? '+1 234 567 890' : '+966 5X XXX XXXX'}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-900 mb-2">
                      {language === 'en' ? 'Select Service' : 'اختر الخدمة'}
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    >
                      <option value="">
                        {language === 'en' ? 'Choose a service' : 'اختر خدمة'}
                      </option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-gray-900 mb-2">
                      {language === 'en' ? 'Preferred Date' : 'التاريخ المفضل'}
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    {language === 'en' ? 'Additional Message' : 'رسالة إضافية'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-none"
                    placeholder={
                      language === 'en'
                        ? 'Tell us more about your needs...'
                        : 'أخبرنا المزيد عن احتياجاتك...'
                    }
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                >
                  <span>
                    {language === 'en'
                      ? 'Send Appointment Request'
                      : 'إرسال طلب الموعد'}
                  </span>
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Info Card */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 shadow-xl text-white">
                <h3 className="text-2xl font-bold mb-6">
                  {language === 'en'
                    ? 'Why Choose BrightSmile?'
                    : 'لماذا تختار برايت سمايل؟'}
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle size={24} className="mr-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">
                        {language === 'en'
                          ? 'Experienced Professionals'
                          : 'خبراء ذوو خبرة'}
                      </p>
                      <p className="text-orange-100 text-sm">
                        {language === 'en'
                          ? 'Over 15 years of dental expertise'
                          : 'أكثر من ١٥ عامًا من خبرة طب الأسنان'}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="mr-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">
                        {language === 'en' ? 'Modern Technology' : 'تقنيات حديثة'}
                      </p>
                      <p className="text-orange-100 text-sm">
                        {language === 'en'
                          ? 'Latest dental equipment and techniques'
                          : 'أحدث الأجهزة والتقنيات في طب الأسنان'}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="mr-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">
                        {language === 'en' ? 'Flexible Scheduling' : 'مواعيد مرنة'}
                      </p>
                      <p className="text-orange-100 text-sm">
                        {language === 'en'
                          ? 'Convenient appointment times'
                          : 'مواعيد تناسب جدولك اليومي'}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="mr-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">
                        {language === 'en' ? 'Emergency Care' : 'رعاية طارئة'}
                      </p>
                      <p className="text-orange-100 text-sm">
                        {language === 'en'
                          ? 'Same-day appointments available'
                          : 'مواعيد متاحة في نفس اليوم للحالات الطارئة'}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {language === 'en' ? 'Visit Us' : 'زرنا'}
                </h3>
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                  <MapPin size={48} className="text-orange-500" />
                </div>
                <p className="text-gray-600 mb-2">
                  <strong className="text-gray-900">
                    {language === 'en'
                      ? 'BrightSmile Dental Clinic'
                      : 'عيادة برايت سمايل لطب الأسنان'}
                  </strong>
                </p>
                <p className="text-gray-600 mb-4">
                  {language === 'en'
                    ? '123 Dental Street, Medical District'
                    : '١٢٣ شارع الأسنان، الحي الطبي'}
                  <br />
                  {language === 'en'
                    ? 'City, State 12345'
                    : 'المدينة، الولاية ١٢٣٤٥'}
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-orange-500 hover:text-orange-600 font-semibold transition-colors"
                >
                  {language === 'en' ? 'Get Directions' : 'الحصول على الاتجاهات'}
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Frequently Asked ' : 'الأسئلة '}
              <span className="text-orange-500">
                {language === 'en' ? 'Questions' : 'الشائعة'}
              </span>
            </h2>
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I book an appointment?</h3>
              <p className="text-gray-600">You can book an appointment by filling out the form above, calling us at +1 (234) 567-890, or emailing info@brightsmile.com.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Do you accept insurance?</h3>
              <p className="text-gray-600">Yes, we accept most major dental insurance plans. Please contact us to verify your specific coverage.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What should I bring to my first appointment?</h3>
              <p className="text-gray-600">Please bring your insurance card, a valid ID, and any relevant dental records from your previous dentist.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Do you offer emergency dental services?</h3>
              <p className="text-gray-600">Yes, we provide emergency dental care. Call us immediately if you have a dental emergency, and we will arrange a same-day appointment.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
