'use client';

import React from 'react';
import Link from 'next/link';
import { Smile, Sparkles, Activity, Shield, Zap, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { language } = useLanguage();

  const services = [
    {
      icon: Shield,
      title: language === 'en' ? 'General Dentistry' : 'طب الأسنان العام',
      description:
        language === 'en'
          ? 'Comprehensive dental care including regular check-ups, cleanings, fillings, and preventive treatments to maintain optimal oral health.'
          : 'رعاية شاملة للأسنان تشمل الفحوصات الدورية والتنظيف والحشوات والعلاجات الوقائية للحفاظ على صحة فمك.',
      features: [
        language === 'en' ? 'Regular Dental Check-ups' : 'فحوصات دورية للأسنان',
        language === 'en' ? 'Professional Teeth Cleaning' : 'تنظيف احترافي للأسنان',
        language === 'en' ? 'Cavity Fillings' : 'حشوات للأسنان',
        language === 'en' ? 'Root Canal Treatment' : 'علاج عصب الأسنان',
        language === 'en' ? 'Tooth Extractions' : 'خلع الأسنان',
        language === 'en' ? 'Preventive Care' : 'رعاية وقائية'
      ]
    },
    {
      icon: Sparkles,
      title: language === 'en' ? 'Cosmetic Dentistry' : 'طب الأسنان التجميلي',
      description:
        language === 'en'
          ? 'Transform your smile with our advanced cosmetic procedures designed to enhance the appearance of your teeth and boost your confidence.'
          : 'حوّل ابتسامتك مع إجراءاتنا التجميلية المتقدمة المصممة لتحسين مظهر أسنانك وزيادة ثقتك بنفسك.',
      features: [
        language === 'en' ? 'Teeth Whitening' : 'تبييض الأسنان',
        language === 'en' ? 'Porcelain Veneers' : 'عدسات الأسنان الخزفية',
        language === 'en' ? 'Dental Bonding' : 'ترميم تجميلي للأسنان',
        language === 'en' ? 'Smile Makeovers' : 'تصميم الابتسامة',
        language === 'en' ? 'Gum Contouring' : 'تجميل اللثة',
        language === 'en' ? 'Composite Fillings' : 'حشوات تجميلية'
      ]
    },
    {
      icon: Activity,
      title: language === 'en' ? 'Orthodontics' : 'تقويم الأسنان',
      description:
        language === 'en'
          ? 'Straighten your teeth and correct bite issues with our modern orthodontic treatments for both children and adults.'
          : 'قوّم أسنانك وصحح مشكلات الإطباق مع علاجاتنا الحديثة لتقويم الأسنان للأطفال والبالغين.',
      features: [
        language === 'en' ? 'Traditional Braces' : 'تقويم معدني تقليدي',
        language === 'en' ? 'Clear Aligners' : 'تقويم شفاف',
        language === 'en' ? 'Retainers' : 'مثبتات الأسنان',
        language === 'en' ? 'Bite Correction' : 'تصحيح الإطباق',
        language === 'en' ? 'Early Intervention' : 'تقويم مبكر',
        language === 'en' ? 'Adult Orthodontics' : 'تقويم الأسنان للبالغين'
      ]
    },
    {
      icon: Zap,
      title: language === 'en' ? 'Dental Implants' : 'زراعة الأسنان',
      description:
        language === 'en'
          ? 'Replace missing teeth with permanent, natural-looking dental implants that restore function and appearance.'
          : 'استبدل الأسنان المفقودة بزرعات ثابتة تشبه الأسنان الطبيعية في الشكل والوظيفة.',
      features: [
        language === 'en' ? 'Single Tooth Implants' : 'زرعات سن واحد',
        language === 'en' ? 'Multiple Implants' : 'زرعات متعددة',
        language === 'en' ? 'Full Arch Restoration' : 'استعادة قوس كامل',
        language === 'en' ? 'Implant-Supported Dentures' : 'أطقم أسنان مدعومة بالزرعات',
        language === 'en' ? 'Bone Grafting' : 'ترقيع العظام',
        language === 'en' ? 'Sinus Lift Procedures' : 'رفع الجيب الأنفي'
      ]
    },
    {
      icon: Smile,
      title: language === 'en' ? 'Restorative Dentistry' : 'طب الأسنان التعويضي',
      description:
        language === 'en'
          ? 'Repair and restore damaged or missing teeth to improve both function and aesthetics of your smile.'
          : 'إصلاح واستعادة الأسنان التالفة أو المفقودة لتحسين وظيفة ابتسامتك ومظهرها.',
      features: [
        language === 'en' ? 'Dental Crowns' : 'تيجان الأسنان',
        language === 'en' ? 'Bridges' : 'الجسور السنية',
        language === 'en' ? 'Dentures' : 'أطقم الأسنان',
        language === 'en' ? 'Inlays and Onlays' : 'ترميمات غير مباشرة',
        language === 'en' ? 'Full Mouth Reconstruction' : 'إعادة تأهيل الفم بالكامل',
        language === 'en' ? 'Dental Repairs' : 'إصلاحات الأسنان'
      ]
    },
    {
      icon: Clock,
      title: language === 'en' ? 'Emergency Dental Care' : 'علاج أسنان طارئ',
      description:
        language === 'en'
          ? 'Immediate care for dental emergencies to relieve pain and address urgent oral health issues.'
          : 'رعاية فورية لحالات الأسنان الطارئة لتخفيف الألم والتعامل مع المشكلات الحرجة.',
      features: [
        language === 'en' ? 'Toothache Relief' : 'تخفيف ألم الأسنان',
        language === 'en' ? 'Broken Tooth Repair' : 'إصلاح الأسنان المكسورة',
        language === 'en' ? 'Lost Filling Replacement' : 'استبدال الحشوات المفقودة',
        language === 'en' ? 'Abscess Treatment' : 'علاج الخراج',
        language === 'en' ? 'Trauma Care' : 'علاج الإصابات الفموية',
        language === 'en' ? 'Same-Day Appointments' : 'مواعيد في نفس اليوم'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'Our ' : 'خدماتنا '}
              <span className="text-orange-500">
                {language === 'en' ? 'Services' : 'الطبية'}
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {language === 'en'
                ? "Comprehensive dental care services designed to meet all your oral health needs. From routine check-ups to advanced procedures, we've got you covered."
                : 'مجموعة متكاملة من خدمات طب الأسنان لتلبية جميع احتياجاتك، من الفحوصات الدورية إلى الإجراءات المتقدمة.'}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-2 border-gray-100 hover:border-orange-200 p-8 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors duration-300">
                      <Icon size={28} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle size={20} className="text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                        <p className="text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Our Treatment ' : 'خطوات '}
              <span className="text-orange-500">
                {language === 'en' ? 'Process' : 'العلاج لدينا'}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'We follow a systematic approach to ensure you receive the best possible care.'
                : 'نتّبع نهجًا منظمًا لضمان حصولك على أفضل رعاية ممكنة.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Consultation' : 'الاستشارة'}
              </h3>
              <p className="text-gray-600">
                {language === 'en'
                  ? 'Initial examination and discussion of your dental health goals'
                  : 'فحص مبدئي ومناقشة أهدافك المتعلقة بصحة الفم.'}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Diagnosis' : 'التشخيص'}
              </h3>
              <p className="text-gray-600">
                {language === 'en'
                  ? 'Comprehensive assessment using advanced diagnostic tools'
                  : 'تقييم شامل باستخدام أحدث أدوات التشخيص.'}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Treatment Plan' : 'خطة العلاج'}
              </h3>
              <p className="text-gray-600">
                {language === 'en'
                  ? 'Customized plan tailored to your specific needs'
                  : 'خطة علاج مخصصة تناسب احتياجاتك الفردية.'}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'Care & Follow-up' : 'الرعاية والمتابعة'}
              </h3>
              <p className="text-gray-600">
                {language === 'en'
                  ? 'Treatment execution and ongoing support for optimal results'
                  : 'تنفيذ العلاج مع متابعة مستمرة لضمان أفضل النتائج.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  {language === 'en'
                    ? 'Advanced Technology for Better Care'
                    : 'تقنيات متقدمة لرعاية أفضل'}
                </h2>
                <p className="text-orange-100 text-lg leading-relaxed mb-6">
                  {language === 'en'
                    ? 'We invest in the latest dental technology to provide you with precise, comfortable, and efficient treatments. Our state-of-the-art equipment ensures the best possible outcomes.'
                    : 'نستثمر في أحدث تقنيات طب الأسنان لنقدم لك علاجات دقيقة ومريحة وفعّالة، مع ضمان أفضل النتائج الممكنة.'}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle size={24} className="text-white mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-orange-50">Digital X-rays for accurate diagnosis</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="text-white mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-orange-50">3D imaging for precise treatment planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="text-white mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-orange-50">Laser dentistry for minimally invasive procedures</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle size={24} className="text-white mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-orange-50">Digital impressions for better comfort</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Zap size={28} className="text-orange-500" />
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {language === 'en' ? 'Fast & Efficient' : 'سريع وفعّال'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Shield size={28} className="text-orange-500" />
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {language === 'en' ? 'Safe & Reliable' : 'آمن وموثوق'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Sparkles size={28} className="text-orange-500" />
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {language === 'en' ? 'Precise Results' : 'نتائج دقيقة'}
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Smile size={28} className="text-orange-500" />
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {language === 'en' ? 'Comfortable Care' : 'رعاية مريحة'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            {language === 'en'
              ? 'Ready to Schedule Your Appointment?'
              : 'هل أنت مستعد لحجز موعدك؟'}
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            {language === 'en'
              ? 'Contact us today to book your consultation and start your journey to a healthier smile.'
              : 'تواصل معنا اليوم لحجز استشارتك والبدء في رحلتك نحو ابتسامة أكثر صحة.'}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
          >
            <span>{language === 'en' ? 'Book Appointment' : 'احجز موعدًا'}</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}