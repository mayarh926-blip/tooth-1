'use client';

import React from 'react';
import { Award, Heart, Target, Users, Stethoscope, Shield, CheckCircle, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { language } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: language === 'en' ? 'Patient-Centered Care' : 'رعاية تركز على المريض',
      description:
        language === 'en'
          ? 'We prioritize your comfort and well-being in every treatment'
          : 'نضع راحتك ورفاهيتك في مقدمة أولوياتنا في كل علاج.'
    },
    {
      icon: Shield,
      title: language === 'en' ? 'Quality & Safety' : 'الجودة والسلامة',
      description:
        language === 'en'
          ? 'Maintaining the highest standards of dental care and hygiene'
          : 'نحافظ على أعلى معايير الجودة والنظافة في طب الأسنان.'
    },
    {
      icon: Target,
      title: language === 'en' ? 'Excellence' : 'التميّز',
      description:
        language === 'en'
          ? 'Committed to delivering exceptional results every time'
          : 'ملتزمون بتقديم نتائج متميزة في كل مرة.'
    },
    {
      icon: Users,
      title: language === 'en' ? 'Community' : 'المجتمع',
      description:
        language === 'en'
          ? 'Building lasting relationships with our patients and community'
          : 'نبني علاقات طويلة الأمد مع مرضانا ومجتمعنا.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Dental Officer',
      specialization: 'Cosmetic & Restorative Dentistry',
      experience: '15+ years'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Senior Dentist',
      specialization: 'Orthodontics & Dental Surgery',
      experience: '12+ years'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Pediatric Dentist',
      specialization: 'Children\'s Dental Care',
      experience: '10+ years'
    },
    {
      name: 'Dr. James Anderson',
      role: 'Periodontist',
      specialization: 'Gum Disease & Implants',
      experience: '14+ years'
    }
  ];

  const achievements = [
    {
      icon: Users,
      number: '10,000+',
      label: language === 'en' ? 'Happy Patients' : 'مرضى سعداء'
    },
    {
      icon: Award,
      number: '50+',
      label: language === 'en' ? 'Awards Won' : 'جوائز محققة'
    },
    {
      icon: Stethoscope,
      number: '15+',
      label: language === 'en' ? 'Years Experience' : 'سنوات من الخبرة'
    },
    {
      icon: Star,
      number: '4.9/5',
      label: language === 'en' ? 'Patient Rating' : 'تقييم المرضى'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'About ' : 'عن '}
              <span className="text-orange-500">
                {language === 'en' ? 'BrightSmile' : 'برايت سمايل'}
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {language === 'en'
                ? 'For over 15 years, we have been dedicated to providing exceptional dental care to our community. Our mission is to create beautiful, healthy smiles through personalized treatment and compassionate care.'
                : 'لأكثر من 15 عامًا، ونحن ملتزمون بتقديم رعاية أسنان متميزة لمجتمعنا. رسالتنا هي إنشاء ابتسامات جميلة وصحية من خلال علاج مخصص ورعاية مخلصة.'}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {language === 'en' ? 'Our ' : 'قصتنا '}
                <span className="text-orange-500">
                  {language === 'en' ? 'Story' : ''}
                </span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  {language === 'en'
                    ? 'BrightSmile Dental Clinic was founded with a simple yet powerful vision: to make quality dental care accessible and comfortable for everyone. What started as a small practice has grown into a trusted dental care provider serving thousands of patients.'
                    : 'تأسست عيادة برايت سمايل لطب الأسنان برؤية بسيطة لكنها قوية: جعل رعاية الأسنان عالية الجودة متاحة ومريحة للجميع. ما بدأ كعيادة صغيرة أصبح اليوم جهة موثوقة تخدم آلاف المرضى.'}
                </p>
                <p>
                  {language === 'en'
                    ? 'Our team combines years of experience with the latest dental technology to provide comprehensive care. From routine check-ups to complex procedures, we approach every patient with the same dedication and attention to detail.'
                    : 'يجمع فريقنا بين سنوات من الخبرة وأحدث تقنيات طب الأسنان لتقديم رعاية شاملة. من الفحوصات الدورية إلى الإجراءات المعقدة، نتعامل مع كل مريض بأعلى درجات الاهتمام والدقة.'}
                </p>
                <p>
                  {language === 'en'
                    ? 'We believe that a visit to the dentist should be a positive experience. That is why we have created a welcoming environment where patients feel comfortable and cared for. Our state-of-the-art facility is designed with your comfort in mind.'
                    : 'نؤمن بأن زيارة طبيب الأسنان يجب أن تكون تجربة إيجابية. لذلك أنشأنا بيئة ترحيبية يشعر فيها المريض بالراحة والاهتمام، وتم تصميم عيادتنا الحديثة مع مراعاة راحتك في كل التفاصيل.'}
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {language === 'en' ? 'Our Achievements' : 'إنجازاتنا'}
                  </h3>
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Icon size={28} className="text-orange-500" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900 mb-1">{achievement.number}</p>
                        <p className="text-sm text-gray-600">{achievement.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Our ' : 'قيمنا '}
              <span className="text-orange-500">
                {language === 'en' ? 'Values' : ''}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'The principles that guide everything we do at BrightSmile Dental Clinic.'
                : 'المبادئ التي توجه كل ما نقوم به في عيادة برايت سمايل لطب الأسنان.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Meet Our ' : 'تعرف على '}
              <span className="text-orange-500">
                {language === 'en' ? 'Expert Team' : 'فريقنا الخبير'}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'en'
                ? 'Our experienced dentists are dedicated to providing you with the highest quality care.'
                : 'أطباؤنا ذوو الخبرة ملتزمون بتقديم أعلى مستويات الرعاية لك.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border-2 border-gray-100 hover:border-orange-200 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{member.name}</h3>
              <p className="text-orange-500 font-semibold text-center mb-3">{member.role}</p>
                <div className="space-y-2">
                  <div className="flex items-start">
                    <CheckCircle size={16} className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{member.specialization}</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle size={16} className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{member.experience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} className="text-orange-500" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {language === 'en' ? 'Our Mission' : 'رسالتنا'}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {language === 'en'
                  ? 'To provide exceptional dental care that enhances the oral health and overall well-being of our patients. We strive to create a comfortable, caring environment where every patient feels valued and receives personalized attention. Through continuous education and advanced technology, we aim to deliver the highest standard of dental services to our community.'
                  : 'تتمثل رسالتنا في تقديم رعاية أسنان متميزة تعزز صحة الفم والرفاهية العامة لمرضانا. نسعى لخلق بيئة مريحة ومليئة بالرعاية حيث يشعر كل مريض بالتقدير ويحظى باهتمام شخصي. ومن خلال التعليم المستمر والتقنيات المتقدمة، نهدف إلى تقديم أعلى معايير خدمات طب الأسنان لمجتمعنا.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
