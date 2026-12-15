import React, { useState } from 'react';
import { m } from 'motion/react';
import { Check, Droplets, Eye, Shield, Sparkles, Activity, PlusCircle, ArrowRight, Star, Award, Ribbon, Syringe, ChevronDown, ChevronUp, CalendarDays, UserRound, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

import Gallery from './Gallery';
import Contact from './Contact';
import SEO from '../components/SEO';
import { trackEvent } from '../lib/analytics';
import { surgicalCases } from '../data/surgicalOutcomes';
import SurgicalCaseCard from '../components/SurgicalCaseCard';
import { publications, isDoctorAuthor, formatRef } from '../data/publications';
import { BookOpen } from 'lucide-react';
import { getGuideEntry, isPublished } from '../data/guides';
import { GuideCard, publishedGuides } from '../components/guide/GuideCard';

const homeGuides = publishedGuides().slice(0, 6);


const OrbitalIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M 2 12 Q 12 3 22 12 Q 12 21 2 12" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <path d="M 2 12 L 8 12" />
    <path d="M 22 12 L 16 12" />
    <path d="M 10 8 Q 6 12 10 16" />
    <path d="M 14 8 Q 18 12 14 16" />
  </svg>
);



const SocketIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M 6.5 7.5 C 10 3.5 17 4.5 21 11.5" />
    <path d="M 4.5 9.5 L 7.5 6.5" strokeWidth="2.5" strokeLinecap="butt" />
    <path d="M 3 12.5 C 7 19.5 14 20.5 17.5 16.5" />
    <path d="M 16.5 17.5 L 19.5 14.5" strokeWidth="2.5" strokeLinecap="butt" />
    <path d="M 8.5 9 A 4.5 4.5 0 0 1 15.5 9" />
    <path d="M 8.5 15 A 4.5 4.5 0 0 0 15.5 15" />
    <path d="M 12 9.5 A 2.5 2.5 0 1 1 9.6 11.3 A 1.2 1.2 0 0 0 10.7 9.6 A 2.5 2.5 0 0 1 12 9.5 Z" fill="currentColor" stroke="none" />
  </svg>
);


const TraumaIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M 3 12 C 4.5 9 6.5 7.5 8.5 6.5" />
    <path d="M 5.5 5.5 L 7.5 4" strokeWidth="2" />
    <path d="M 11 5 C 15 4 18.5 6 21 12" />
    <path d="M 3 12 C 5.5 18 9.5 20 13.5 19" />
    <path d="M 16.5 20 L 18.5 18.5" strokeWidth="2" />
    <path d="M 15.5 17.5 C 17.5 16.5 19.5 14.5 21 12" />
    <path d="M 9.5 9 A 3.5 3.5 0 0 1 14.5 9" />
    <path d="M 9.5 15 A 3.5 3.5 0 0 0 14.5 15" />
    <path d="M 7.5 11 L 7.5 13" />
    <path d="M 16.5 11 L 16.5 13" />
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);


const EyelidIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M 4 8 C 6 6 9 8 12 8 C 15 8 18 6 20 8" />
    <path d="M 4 10.5 C 8 13.5 16 13.5 20 10.5" />
    <path d="M 4.5 11 L 2 13" />
    <path d="M 6.5 12 L 4.5 15" />
    <path d="M 9.5 13 L 8 16.5" />
    <path d="M 12 13.5 L 12 17" />
    <path d="M 14.5 13 L 16 16.5" />
    <path d="M 17.5 12 L 19.5 15" />
    <path d="M 19.5 11 L 22 13" />
  </svg>
);

const HOME_SURGICAL_SLUGS = [
  'tarsal-cyst-misdiagnosed-chalazion',
  'sebaceous-gland-carcinoma-lower-eyelid',
  'congenital-ptosis-lps-resection',
];
const homeSurgicalCases = HOME_SURGICAL_SLUGS
  .map((slug) => surgicalCases.find((c) => c.slug === slug))
  .filter((c): c is (typeof surgicalCases)[number] => Boolean(c));

export default function Home() {
  const { t, language } = useLanguage();
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  return (
    <div className="flex flex-col">
      <SEO
        title={language === 'hi' ? 'डॉ. सौमिका सिंह | ओकुलोप्लास्टी और ओकुलर ऑन्कोलॉजी, लखनऊ' : 'Dr. Saumika Singh | Oculoplasty & Ocular Oncology, Lucknow'}
        description={language === 'hi' ? 'डॉ. सौमिका सिंह, MBBS, MS (नेत्र रोग), FICO (UK) — लखनऊ में ओकुलोप्लास्टी, ऑर्बिट और ओकुलर ऑन्कोलॉजी सर्जन। पलक, आंसू नली और आँखों के ट्यूमर की विशेषज्ञ देखभाल।' : 'Dr. Saumika Singh, MBBS, MS (Ophth), FICO (UK) — oculoplasty, orbit & ocular oncology surgeon in Lucknow. Expert eyelid, tear duct and eye tumour care.'}
        path={language === 'hi' ? '/hi' : '/'}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Physician",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://drsaumika.in/"
          },
          "knowsAbout": [
            "Oculoplasty",
            "Ocular Oncology",
            "Orbital Surgery",
            "Eyelid Surgery",
            "Lacrimal Surgery",
            "Socket Reconstruction",
            "Periocular Aesthetics",
            "Retinoblastoma",
            "Thyroid Eye Disease",
            "Ptosis Surgery",
            "Ectropion Correction",
            "Entropion Correction",
            "Dacryocystorhinostomy",
            "Botulinum Toxin Injection"
          ],
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", "h2", ".text-justify p"]
          },
          "name": "Dr. Saumika Singh",
          // Same name as the Google Business Profile, so Google and AI tools link the two.
          "alternateName": "Dr Saumika Singh - Oculoplasty & Ocular Oncology Surgeon",
          "jobTitle": "Oculoplasty & Ocular Oncology Surgeon",
          "medicalSpecialty": "https://schema.org/Surgical",
          "description": "Oculoplasty, Orbit & Ocular Oncology Surgeon — MBBS, MS (Ophth), FICO (UK)",
          "image": "https://drsaumika.in/dr-saumika.jpg",
          "url": `https://drsaumika.in${language === 'hi' ? '/hi' : '/'}`,
          "sameAs": [
            "https://share.google/Giu91wM7buG8pRTa2",
            "https://www.justdial.com/Lucknow/Dr-Saumika-Singh-Vibhuti-Khand/0522PX522-X522-260728114605-U7Z4_BZDET",
            "https://alyantra.in/index.php?p=doctor&id=24"
          ],
          "hasCredential": [
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "degree",
              "educationalLevel": "MBBS",
              "name": "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
              "recognizedBy": {
                "@type": "CollegeOrUniversity",
                "name": "Calcutta National Medical College, Kolkata"
              }
            },
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "degree",
              "educationalLevel": "MS (Ophthalmology)",
              "name": "Master of Surgery in Ophthalmology (MS)",
              "recognizedBy": {
                "@type": "CollegeOrUniversity",
                "name": "Regional Institute of Ophthalmology, The West Bengal University of Health Sciences, Kolkata"
              }
            },
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "license",
              "name": "Registered Medical Practitioner",
              "identifier": "137106",
              "recognizedBy": {
                "@type": "GovernmentOrganization",
                "name": "Uttar Pradesh Medical Council"
              }
            }
          ],
          "telephone": "+91-7460088838",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Alyantra Medicity Superspeciality Hospital, Plot No. TC-49, V-XIII, Vibhuti Khand, Gomti Nagar",
            "addressLocality": "Lucknow",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "226010",
            "addressCountry": "IN"
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
            "opens": "10:00",
            "closes": "18:00"
          }
        }}
      />
      <div className="w-full max-w-[1240px] mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative">
      
      {/* Hero Section: name and credentials on the left, portrait on the right (portrait on top on mobile) */}
      <section id="home" className="lg:col-span-12 relative overflow-hidden rounded-3xl border border-gold/15 shadow-xl hero-bg">
        {/* Premium Top Line Accent */}
        <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-gold via-gold-light to-gold z-20" />
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid lg:grid-cols-12 items-stretch">
          {/* Portrait */}
          <div className="relative lg:col-span-5 lg:order-2 h-[300px] sm:h-[420px] lg:h-auto lg:min-h-[540px]">
            <picture>
              <source srcSet="/dr-saumika-320.webp 320w, /dr-saumika-640.webp 640w, /dr-saumika-960.webp 960w, /dr-saumika.webp 1200w" sizes="(min-width: 1240px) 500px, (min-width: 1024px) 42vw, 100vw" type="image/webp" />
              <img src="/dr-saumika.jpg" alt="Dr. Saumika Singh, oculoplasty and ocular oncology surgeon" width="1194" height="1317" fetchPriority="high" className="hero-portrait absolute inset-0 w-full h-full object-cover object-[50%_18%]" />
            </picture>
            {/* Gold arc */}
            <svg aria-hidden="true" className="hidden lg:block absolute top-6 bottom-6 right-5 h-[calc(100%-3rem)] w-20 text-gold pointer-events-none" viewBox="0 0 80 500" preserveAspectRatio="none">
              <path d="M 4 0 C 76 110, 76 390, 4 500" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          {/* Name, credentials and actions */}
          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 lg:order-1 relative z-10 flex flex-col justify-center text-left px-6 pb-8 pt-2 sm:px-10 sm:pb-10 lg:p-12 xl:p-14"
          >
            {/* Premium Specialist Badge */}
            <div className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold-dark text-xs font-semibold tracking-widest uppercase mb-5">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>{t('home.specialist')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-navy leading-[1.1] tracking-tight">
              {t('home.drName').replace('\n', ' ')}
            </h1>

            <ul className="mt-4 space-y-1">
              <li className="text-base sm:text-xl font-bold text-navy">{t('home.heroQualifications')}</li>
              <li className="text-base sm:text-lg font-semibold text-navy/85">{t('home.trustFellowship')}</li>
              <li className="text-sm sm:text-base text-navy/75">{t('home.trustReg')}</li>
            </ul>

            <div className="w-24 h-[3px] bg-gradient-to-r from-gold to-gold-light rounded-full my-6" aria-hidden="true" />

            <h2 className="text-lg sm:text-xl lg:text-lg xl:text-xl font-bold uppercase tracking-wide text-gold-dark leading-snug">
              {t('home.subtitle')}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-navy/80 leading-relaxed max-w-xl">
              {t('home.heroTagline')}
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
              <Link
                to="/#contact"
                className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold text-navy font-bold text-sm sm:text-base rounded-xl transition-all duration-300 shadow-lg shadow-gold/10 hover:shadow-gold/25 transform active:scale-[0.98] cursor-pointer text-center"
              >
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
                <span>{t('home.bookConsultation')}</span>
              </Link>
              <Link
                to={language === 'hi' ? '/hi/about' : '/about'}
                className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/90 border-2 border-navy/80 hover:bg-navy hover:text-white text-navy font-bold text-sm sm:text-base rounded-xl transition-all duration-300 shadow-sm transform active:scale-[0.98] cursor-pointer text-center"
              >
                <UserRound className="h-5 w-5" aria-hidden="true" />
                <span>{t('home.meetDoctor')}</span>
              </Link>
            </div>
            <a
              href="tel:+917460088838"
              onClick={() => trackEvent('contact_click', { method: 'phone' })}
              className="self-center sm:self-start inline-flex items-center gap-2 mt-4 text-sm font-semibold text-navy/80 hover:text-gold-dark transition-colors"
            >
              <Phone className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              <span>{t('home.callNow')}: +91 74600 88838</span>
            </a>
          </m.div>
        </div>
      </section>

      <section className="lg:col-span-12">
        {/* About Dr. Saumika: the bio moved out of the hero, content unchanged */}
        <div 
          className={`bg-white/95 p-5 sm:p-8 lg:p-10 rounded-3xl border border-gold/15 shadow-sm relative overflow-hidden group w-full transition-all duration-300 ${
            !isAboutExpanded ? 'cursor-pointer sm:cursor-default' : ''
          }`}
          onClick={() => {
            if (!isAboutExpanded) setIsAboutExpanded(true);
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold via-gold-light to-gold" />
          <div className="absolute top-0 right-0 w-16 h-16 bg-gold/10 rounded-full blur-lg pointer-events-none" />
        
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-gold animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">{language === 'hi' ? 'डॉ. सौमिका सिंह के बारे में' : 'About Dr. Saumika Singh'}</span>
          </div>
        
          <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-12 text-navy/80 text-sm leading-relaxed text-justify">
            <p>
              {language === 'hi' ? 'डॉ. सौमिका सिंह एक फेलोशिप-प्रशिक्षित ओकुलोप्लास्टी, ऑर्बिट और ओकुलर ऑन्कोलॉजी सर्जन हैं जो पलकों, लैक्रिमल, ऑर्बिटल विकारों और आंखों के कैंसर के प्रबंधन के लिए समर्पित हैं। उन्होंने कलकत्ता नेशनल मेडिकल कॉलेज, कोलकाता से एमबीबीएस पूरा किया, इसके बाद क्षेत्रीय नेत्र विज्ञान संस्थान, कोलकाता से नेत्र विज्ञान में एमएस किया। इसके बाद उन्होंने प्रतिष्ठित डॉ. श्रॉफ चैरिटी आई हॉस्पिटल, नई दिल्ली में ओकुलोप्लास्टी, ऑर्बिट और ओकुलर ऑन्कोलॉजी में उन्नत फेलोशिप प्रशिक्षण प्राप्त किया।' : 'Dr. Saumika Singh is a fellowship-trained Oculoplasty, Orbit and Ocular Oncology surgeon dedicated to the management of eyelid, lacrimal, orbital disorders and eye cancers. She completed her MBBS from Calcutta National Medical College, Kolkata, followed by an MS in Ophthalmology from the Regional Institute of Ophthalmology, Kolkata. She subsequently underwent advanced fellowship training in Oculoplasty, Orbit and Ocular Oncology at the prestigious Dr. Shroff\'s Charity Eye Hospital, New Delhi.'}
            </p>

            {/* Mobile Read More / Less Toggle Trigger */}
            <div className="sm:hidden pt-0.5">
              {!isAboutExpanded ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAboutExpanded(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:text-navy transition-colors cursor-pointer py-1"
                  aria-expanded={false}
                >
                  <span>{language === 'hi' ? 'और पढ़ें...' : 'Read more...'}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAboutExpanded(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:text-navy transition-colors cursor-pointer py-1 mb-1"
                  aria-expanded={true}
                >
                  <span>{language === 'hi' ? 'कम पढ़ें' : 'Show less'}</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className={isAboutExpanded ? 'space-y-4' : 'hidden sm:block sm:space-y-4'}>
              <p>
                {language === 'hi' ? 'अपने पेशेवर करियर के दौरान, डॉ. सिंह ने हैदराबाद में एक तृतीयक नेत्र देखभाल केंद्र में एक सलाहकार के रूप में, चंद्रा सुपर स्पेशलिटी आई हॉस्पिटल, लखनऊ में एक सलाहकार के रूप में, और डॉ. अग्रवाल आई हॉस्पिटल, लखनऊ में एक विजिटिंग कंसल्टेंट ओकुलोप्लास्टी सर्जन के रूप में अपने काम के माध्यम से जटिल ओकुलोप्लास्टिक विकारों के निदान और सर्जिकल प्रबंधन में व्यापक अनुभव प्राप्त किया है। वह वर्तमान में मुख्य रूप से अलयंत्रा मेडिसिटी सुपरस्पेशलिटी हॉस्पिटल, गोमती नगर, लखनऊ में ओकुलोप्लास्टी, ऑर्बिट और ओकुलर ऑन्कोलॉजी परामर्श देती हैं, और आवश्यकतानुसार अन्य केंद्रों पर भी जाती हैं।' : 'Over the course of her professional career, Dr. Singh has gained extensive experience in the diagnosis and surgical management of complex oculoplastic disorders through her work as a consultant at a tertiary eye care centre in Hyderabad, as a Consultant at Chandra Super Speciality Eye Hospital, Lucknow, and as a Visiting Consultant Oculoplasty Surgeon at Dr Agarwals Eye Hospital, Lucknow. She currently consults in Oculoplasty, Orbit and Ocular Oncology primarily at Alyantra Medicity Superspeciality Hospital, Gomti Nagar, Lucknow, and visits other centres as required.'}
              </p>
              <p className="text-xs text-navy/70 border-t border-gold/15 pt-3 text-left">
                <span className="font-semibold text-navy/80">{language === 'hi' ? 'चिकित्सा योग्यताएँ एवं पंजीकरण: ' : 'Medical qualifications & registration: '}</span>
                {language === 'hi' ? 'एमबीबीएस • एमएस (नेत्र विज्ञान) • एफआईसीओ (यूके)। उत्तर प्रदेश मेडिकल काउंसिल में पंजीकृत — पंजीकरण संख्या 137106।' : 'MBBS • MS (Ophthalmology) • FICO (UK). Registered with the Uttar Pradesh Medical Council — Reg. No. 137106.'}
              </p>
              <Link
                to={language === 'hi' ? '/hi/about' : '/about'}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-dark hover:text-navy transition-colors group/readmore focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 rounded-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <span>{language === 'hi' ? 'डॉ. सिंह के बारे में और पढ़ें' : 'Read more about Dr. Singh'}</span>
                <ArrowRight className="h-4 w-4 transform group-hover/readmore:translate-x-1 transition-transform duration-300" aria-hidden="true" />
              </Link>
              {isPublished(getGuideEntry('oculoplastic-surgeon-in-lucknow')) && (
                <p className="text-sm text-navy/80 text-left">
                  {language === 'hi' ? 'जानें कि ' : 'Looking for an '}
                  <Link
                    to={language === 'hi' ? '/hi/oculoplastic-surgeon-in-lucknow' : '/oculoplastic-surgeon-in-lucknow'}
                    className="font-semibold text-navy underline decoration-gold/60 underline-offset-2 hover:text-gold"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {language === 'hi' ? 'लखनऊ में ओकुलोप्लास्टिक सर्जन' : 'oculoplastic surgeon in Lucknow'}
                  </Link>
                  {language === 'hi' ? ' के रूप में डॉ. सिंह किन समस्याओं का इलाज करती हैं और परामर्श कैसे बुक करें।' : '? See the conditions Dr. Singh treats and how to book.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Oculoplasty? visual icons section */}
      <section id="conditions" className="bento-card px-4 py-8 md:p-8 lg:col-span-12 bg-ivory-dark flex flex-col justify-center overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{t('home.whyTitle')}</h2>
            <p className="text-navy-light text-lg max-w-2xl mx-auto">
              {t('home.whyDesc')}
            </p>
            <div className="w-24 h-0.5 bg-gold/40 mx-auto my-8" />
            <h3 className="text-2xl md:text-3xl font-bold text-gold-dark mb-2">
              {t('home.conditionsTreated')}
            </h3>
          </div>

          <m.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 md:gap-y-12"
          >
            {[
              { icon: EyelidIcon, title: t('home.drooping'), desc: t('home.droopingDesc'), slug: 'eyelid-disorders-eyelid-surgery' },
              { icon: Droplets, title: t('home.watering'), desc: t('home.wateringDesc'), slug: 'watering-eyes-tear-drainage-disorders/dcr' },
              { icon: OrbitalIcon, title: t('home.artificialTitle'), desc: t('home.artificialDesc'), slug: 'orbital-disorders-orbital-surgery' },
              { icon: Ribbon, title: t('home.thyroid'), desc: t('home.thyroidDesc'), slug: 'eye-tumours-ocular-oncology' },
              { icon: SocketIcon, title: t('home.tumours'), desc: t('home.tumoursDesc'), slug: 'socket-reconstruction-artificial-eye-rehabilitation' },
              { icon: TraumaIcon, title: t('home.botox'), desc: t('home.botoxDesc'), slug: 'eye-trauma-eyelid-orbital-reconstruction' },
              { icon: Syringe, title: t('home.botoxCosmetic'), desc: t('home.botoxCosmeticDesc'), slug: 'botox-eyelid-cosmetic-surgery-periocular-aesthetics' },
              { icon: Award, title: t('home.whyChoose'), desc: t('home.whyChooseDesc'), slug: 'why-choose-an-oculoplasty-ocular-oncology-specialist' }
            ].map((item, i) => (
              <m.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
                className="h-full"
              >
                <Link to={language === 'hi' ? `/hi/services/${item.slug}` : `/services/${item.slug}`} aria-label={`Explore ${item.title}`} className="group flex flex-col items-center text-center px-3 py-5 sm:p-6 border border-gold/15 hover:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 transition-all rounded-xl relative overflow-hidden bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl h-full pb-8">
                  {/* Decorative premium hover line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  
                  <m.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: i * 0.2 
                    }}
                  >
                    <item.icon className="h-12 w-12 text-gold mb-4 stroke-[1.2] group-hover:scale-110 transition-transform duration-300" />
                  </m.div>
                  <h3 className="text-sm sm:text-lg md:text-xl font-bold text-navy mb-3 group-hover:text-gold transition-colors duration-300 leading-tight w-full break-words hyphens-auto px-1">{item.title}</h3>
                  {item.desc && (
                    <p className="hidden sm:block text-sm text-navy/70 leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  )}
                  
                  <div className="mt-auto pt-4 text-[10px] sm:text-xs font-bold text-gold/80 tracking-wider uppercase flex flex-wrap items-center justify-center gap-1.5 group-hover:text-gold transition-all duration-300 text-center w-full break-words px-1">
                    <span>{t('home.clickToExplore')}</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300 flex-shrink-0" />
                  </div>
                </Link>
              </m.div>
            ))}
          </m.div>


        </div>
      </section>
      </div>
      
      {/* Surgical Outcomes teaser — links into the standalone case-study section */}
      <section id="surgical-outcomes" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-ivory to-white relative overflow-hidden">
        {/* Subtle Background Accent Lighting */}
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-10 w-96 h-96 bg-navy-light/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <m.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold-dark text-xs font-semibold tracking-widest uppercase mb-4">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>{language === 'hi' ? 'सर्जिकल परिणाम' : 'Surgical Results'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 tracking-tight">
              {t('nav.surgicalOutcomes')}
            </h2>
            <p className="text-sm sm:text-base text-navy/70 max-w-2xl mx-auto leading-relaxed">
              {language === 'hi'
                ? 'चयनित सर्जिकल केस — रोगी की सहमति से साझा किए गए। प्रत्येक केस की विस्तृत यात्रा देखें।'
                : 'Selected surgical cases — shared with patient consent. Explore each case journey in detail.'}
            </p>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-6 rounded-full" />
          </m.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeSurgicalCases.map((c) => (
              <SurgicalCaseCard key={c.slug} c={c} />
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <Link
              to={`${language === 'hi' ? '/hi' : ''}/surgical-outcomes`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-navy to-[#001d3d] hover:from-[#0f2a4a] hover:to-navy text-ivory font-bold tracking-wider uppercase text-xs rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 group"
            >
              {language === 'hi' ? 'सभी सर्जिकल परिणाम देखें' : 'View all surgical outcomes'} 
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Patient Guides teaser — only Dr Saumika-approved guides; hidden until at least one is published */}
      {homeGuides.length > 0 && (
      <section id="patient-guides" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold-dark text-xs font-semibold tracking-widest uppercase mb-4">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              <span>{language === 'hi' ? 'रोगी शिक्षा' : 'Patient education'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 tracking-tight">
              {t('nav.patientGuides')}
            </h2>
            <p className="text-sm sm:text-base text-navy/70 max-w-2xl mx-auto leading-relaxed">
              {language === 'hi'
                ? 'सर्जरी, रिकवरी और जोखिमों पर सरल भाषा में मार्गदर्शिकाएँ — डॉ. सौमिका सिंह द्वारा चिकित्सकीय समीक्षा की गई।'
                : 'Plain-language guides to surgery, recovery and risks — medically reviewed by Dr. Saumika Singh.'}
            </p>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-6 rounded-full" />
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeGuides.map((g) => (
              <li key={g.slug}><GuideCard g={g} language={language} /></li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <Link
              to={`${language === 'hi' ? '/hi' : ''}/patient-guides`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-navy to-[#001d3d] hover:from-[#0f2a4a] hover:to-navy text-ivory font-bold tracking-wider uppercase text-xs rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 group"
            >
              {language === 'hi' ? 'सभी मार्गदर्शिकाएँ देखें' : 'View all patient guides'}
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Publications Teaser */}
      <section id="publications" className="py-24 px-4 sm:px-6 lg:px-8 bg-ivory relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <m.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002147]/10 border border-[#002147]/20 text-[#002147] text-xs font-semibold tracking-widest uppercase mb-4">
              <BookOpen className="h-3 w-3" />
              <span>{language === 'hi' ? 'शोध एवं प्रकाशन' : 'Research & Publications'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 tracking-tight">
              {t('nav.publications')}
            </h2>
            <p className="text-sm sm:text-base text-navy/70 max-w-2xl mx-auto leading-relaxed">
              {language === 'hi'
                ? 'राष्ट्रीय नेत्र-विज्ञान पत्रिकाओं में डॉ. सौमिका सिंह द्वारा प्रकाशित हालिया सहकर्मी-समीक्षित शोध।'
                : 'Recent peer-reviewed research and case reports by Dr Saumika Singh in national ophthalmology journals.'}
            </p>
            <div className="w-16 h-[3px] bg-gold mx-auto mt-6 rounded-full" />
          </m.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {publications.slice(0, 2).map((p) => (
              <div key={p.slug} className="rounded-xl border border-gold/20 bg-white/70 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="mb-4">
                  <span className="inline-flex items-center rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                    {p.year}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug text-navy mb-3 line-clamp-2">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                    {p.title}
                  </a>
                </h3>
                <p className="text-sm text-navy/80 mb-2 line-clamp-1">
                  {p.authors.map((a, i) => (
                    <React.Fragment key={a}>
                      {i > 0 && ', '}
                      {isDoctorAuthor(a) ? <strong className="font-bold text-navy">{a}</strong> : a}
                    </React.Fragment>
                  ))}
                </p>
                <p className="text-sm italic text-navy/75 mt-auto pt-4 border-t border-gold/10">
                  {formatRef(p)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to={`${language === 'hi' ? '/hi' : ''}/publications`}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold text-navy font-bold tracking-wider uppercase text-xs rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 group"
            >
              {language === 'hi' ? 'सभी प्रकाशन देखें' : 'View all publications'} 
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div id="gallery">
        <Gallery isEmbedded={true} />
      </div>

      <div id="contact">
        <Contact isEmbedded={true} />
      </div>
    </div>
  );
}
