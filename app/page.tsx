'use client';

import Link from 'next/link';
import { ArrowRight, Shield, Users, Award, Sparkles, Clock, Heart, CheckCircle } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';

export default function Home() {
  const { language } = useLanguage();

  const features = [
    {
      icon: Shield,
    title: language === 'en' ? 'Advanced Technology' : 'تقنية متقدمة',
    description:
      language === 'en'
        ? 'State-of-the-art equipment for precise and comfortable treatments'
        : 'أحدث الأجهزة للحصول على علاجات دقيقة ومريحة'
    },
    {
      icon: Users,
    title: language === 'en' ? 'Expert Dentists' : 'أطباء أسنان خبراء',
    description:
      language === 'en'
        ? 'Experienced professionals dedicated to your oral health'
        : 'أطباء محترفون ملتزمون بصحة فمك'
    },
    {
      icon: Award,
    title: language === 'en' ? 'Quality Care' : 'رعاية عالية الجودة',
    description:
      language === 'en'
        ? 'Award-winning dental care with exceptional patient satisfaction'
        : 'رعاية أسنان حاصلة على جوائز مع رضا عالٍ للمرضى'
    },
    {
      icon: Heart,
    title: language === 'en' ? 'Patient Comfort' : 'راحة المريض',
    description:
      language === 'en'
        ? 'Comfortable environment designed with your well-being in mind'
        : 'بيئة مريحة مصممة لراحتك ورفاهيتك'
    }
  ];

  const services = [
    { name: language === 'en' ? 'General Dentistry' : 'طب الأسنان العام', icon: CheckCircle },
    { name: language === 'en' ? 'Cosmetic Dentistry' : 'طب الأسنان التجميلي', icon: Sparkles },
    { name: language === 'en' ? 'Orthodontics' : 'تقويم الأسنان', icon: CheckCircle },
    { name: language === 'en' ? 'Dental Implants' : 'زراعة الأسنان', icon: CheckCircle },
    { name: language === 'en' ? 'Teeth Whitening' : 'تبييض الأسنان', icon: Sparkles },
    { name: language === 'en' ? 'Emergency Care' : 'رعاية طارئة', icon: Clock }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-2 rounded-full">
                  {language === 'en'
                    ? 'Welcome to BrightSmile Dental Clinic'
                    : 'مرحبًا بكم في عيادة برايت سمايل لطب الأسنان'}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {language === 'en' ? 'Your Smile is Our' : 'ابتسامتك هي'}
                <span className="text-orange-500">
                  {language === 'en' ? ' Priority' : ' أولويتنا'}
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                {language === 'en'
                  ? 'Experience exceptional dental care in a comfortable and welcoming environment. Our team of expert dentists is committed to helping you achieve and maintain a healthy, beautiful smile.'
                  : 'استمتع برعاية أسنان مميزة في بيئة مريحة وترحيبية. فريقنا من أطباء الأسنان الخبراء ملتزم بمساعدتك على الحصول على ابتسامة صحية وجميلة والحفاظ عليها.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center space-x-2 bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                >
                  <span>{language === 'en' ? 'Book Appointment' : 'احجز موعدًا'}</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center space-x-2 bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg font-semibold border-2 border-gray-200"
                >
                  <span>{language === 'en' ? 'Our Services' : 'خدماتنا'}</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                      <Sparkles size={32} className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">15+</p>
                      <p className="text-gray-600">Years Experience</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                      <Users size={32} className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">10,000+</p>
                      <p className="text-gray-600">Happy Patients</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                      <Award size={32} className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">50+</p>
                      <p className="text-gray-600">Awards Won</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Why Choose ' : 'لماذا تختار '}
              <span className="text-orange-500">
                {language === 'en' ? 'BrightSmile?' : 'برايت سمايل؟'}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'We combine expertise, technology, and compassionate care to deliver the best dental experience.'
                : 'نحن نجمع بين الخبرة والتقنية والرعاية المخلصة لنقدم لك أفضل تجربة لطب الأسنان.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                    <Icon size={28} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Our ' : 'خدماتنا '}
              <span className="text-orange-500">
                {language === 'en' ? 'Services' : 'الطبية'}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'Comprehensive dental care services tailored to meet all your oral health needs.'
                : 'مجموعة شاملة من خدمات طب الأسنان لتلبية جميع احتياجاتك الصحية.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center space-x-4"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-orange-500" />
                  </div>
                <p className="text-lg font-semibold text-gray-900">{service.name}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <span>{language === 'en' ? 'View All Services' : 'عرض جميع الخدمات'}</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {language === 'en'
              ? 'Ready to Get Started?'
              : 'هل أنت مستعد للبدء؟'}
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            {language === 'en'
              ? 'Schedule your appointment today and take the first step towards a healthier, brighter smile.'
              : 'احجز موعدك اليوم وابدأ رحلتك نحو ابتسامة أكثر صحة وإشراقًا.'}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 bg-white text-orange-500 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
          >
            <span>{language === 'en' ? 'Contact Us Now' : 'تواصل معنا الآن'}</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}

// app/about/page.tsx


