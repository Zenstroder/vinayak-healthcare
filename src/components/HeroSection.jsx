import { useEffect, useState } from 'react'

const SLIDES = [
  {
    id: 'eye-care',
    image: '/hero/hero-eye-care.jpg',
    firmSlug: 'shri-vinayak-eye-ent-hospital',
    en: {
      badge: 'Shri Vinayak Eye & ENT Hospital',
      titleStart: 'Precision',
      titleHighlight: 'Eye & ENT Care',
      titleEnd: 'with modern diagnostics.',
      subtitle:
        'Comprehensive eye checkups, cataract & retina care, and ENT consultations in Sardarshahar — with Shri Vinayak Medicose & Opticals inside.',
    },
    hi: {
      badge: 'श्री विनायक आई एंड ईएनटी हॉस्पिटल',
      titleStart: 'आधुनिक जांच के साथ',
      titleHighlight: 'नेत्र एवं ईएनटी देखभाल',
      titleEnd: 'एक ही छत के नीचे।',
      subtitle:
        'सरदारशहर में संपूर्ण नेत्र जांच, मोतियाबिंद व रेटिना देखभाल और ईएनटी परामर्श — इन-हाउस श्री विनायक मेडिकोज़ व ऑप्टिकल्स के साथ।',
    },
  },
  {
    id: 'dental-care',
    image: '/treatments/dental-checkup.jpg',
    firmSlug: 'siddhi-vinayak-hospital',
    en: {
      badge: 'Siddhi Vinayak Hospital — Dental & Implantology',
      titleStart: 'Gentle',
      titleHighlight: 'Dental & Implant',
      titleEnd: 'care for confident smiles.',
      subtitle:
        'Digital dental X-rays, root canal therapy, painless extractions, crowns, and dental implants with Dr. Amandeep Singh Hundal.',
    },
    hi: {
      badge: 'सिद्धि विनायक हॉस्पिटल — दंत एवं इम्प्लांट विभाग',
      titleStart: 'आत्मविश्वास भरी मुस्कान के लिए',
      titleHighlight: 'सौम्य दंत व इम्प्लांट',
      titleEnd: 'चिकित्सा।',
      subtitle:
        'डॉ. अमनदीप सिंह हुंदल के साथ डेंटल एक्स-रे, रूट कैनाल, क्राउन-ब्रिज और आधुनिक डेंटल इम्प्लांट सेवाएं।',
    },
  },
  {
    id: 'ent-care',
    image: '/hero/hero-ent.svg',
    firmSlug: 'shri-vinayak-eye-ent-hospital',
    en: {
      badge: 'Shri Vinayak Eye & ENT Hospital — ENT Department',
      titleStart: 'Specialized',
      titleHighlight: 'Ear, Nose & Throat',
      titleEnd: 'care you can trust.',
      subtitle:
        'Dedicated ENT evaluation and treatment supported by authentic ENT medications at Shri Vinayak Medicose.',
    },
    hi: {
      badge: 'श्री विनायक आई एंड ईएनटी हॉस्पिटल — ईएनटी विभाग',
      titleStart: 'कान, नाक एवं गले की',
      titleHighlight: 'विशेषज्ञ ईएनटी देखभाल',
      titleEnd: 'भरोसे के साथ।',
      subtitle:
        'श्री विनायक मेडिकोज़ की प्रामाणिक ईएनटी दवाओं के साथ संपूर्ण ईएनटी जांच और उपचार।',
    },
  },
  {
    id: 'hospital-pharmacy',
    image: '/hero/hero-pharmacy.jpg',
    firmSlug: 'siddhi-vinayak-hospital',
    en: {
      badge: 'Siddhi Vinayak Hospital & Medicose',
      titleStart: 'Compassionate',
      titleHighlight: 'Hospital & Pharmacy',
      titleEnd: 'care for your family.',
      subtitle:
        'Dependable outpatient & inpatient support backed by genuine medicines at Siddhi Vinayak Medicose and eyewear at Sourabh Chasma Ghar.',
    },
    hi: {
      badge: 'सिद्धि विनायक हॉस्पिटल एवं मेडिकोज़',
      titleStart: 'आपके परिवार के लिए',
      titleHighlight: 'विश्वसनीय हॉस्पिटल व फार्मेसी',
      titleEnd: 'सेवाएं।',
      subtitle:
        'सिद्धि विनायक मेडिकोज़ की प्रामाणिक दवाओं और सौरभ चश्मा घर की ऑप्टिकल सेवाओं के साथ संपूर्ण चिकित्सा देखभाल।',
    },
  },
  {
    id: 'opticals-showroom',
    image: '/hero/hero-opticals.jpg',
    firmSlug: 'vinayak-opticals',
    en: {
      badge: 'Vinayak Opticals — Standalone Showroom',
      titleStart: 'Curated',
      titleHighlight: 'Frames & Lenses',
      titleEnd: 'tailored to your vision.',
      subtitle:
        'Explore designer frames, blue-light & progressive lenses, and UV-protected sunglasses at our dedicated showroom on Post Office Road.',
    },
    hi: {
      badge: 'विनायक ऑप्टिकल्स — स्वतंत्र शोरूम',
      titleStart: 'आपकी दृष्टि के अनुरूप',
      titleHighlight: 'डिज़ाइनर फ्रेम व लेंस',
      titleEnd: 'का विशेष संग्रह।',
      subtitle:
        'पोस्ट ऑफिस रोड स्थित हमारे शोरूम में डिज़ाइनर फ्रेम, ब्लू-लाइट व प्रोग्रेसिव लेंस और यूवी-प्रोटेक्टेड सनग्लासेस देखें।',
    },
  },
]

export function HeroSection({ lang = 'en', onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused])

  const activeSlide = SLIDES[activeIndex]
  const slideText = lang === 'hi' ? activeSlide.hi : activeSlide.en

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length)

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[420px] sm:h-[480px] lg:h-[520px] overflow-hidden border-b border-blue-950/15 dark:border-[#65D0F4]/15 bg-slate-950"
    >
      {/* Sliding Background Images */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {SLIDES.map((slide, idx) => (
            <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden">
              <img
                src={slide.image}
                alt={slide.en.badge}
                className={`w-full h-full object-cover object-center transition-transform duration-[5500ms] ease-out ${
                  idx === activeIndex ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/25 to-transparent" />
      </div>

      {/* Minimal Slide Caption & Controls */}
      <div className="relative z-10 max-w-6xl mx-auto h-full px-5 sm:px-8 pb-8 sm:pb-12 flex flex-col justify-end">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3.5">
            <button
              type="button"
              onClick={() => onNavigate(activeSlide.firmSlug)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-blue-100 text-xs font-medium hover:bg-white/20 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2F7A0] animate-pulse" />
              <span>{slideText.badge}</span>
              <span className="text-blue-200">&rarr;</span>
            </button>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              {slideText.titleStart}{' '}
              <span className="font-serif-display italic font-normal bg-gradient-to-r from-[#65D0F4] via-[#F2F7A0] to-[#578EF5] bg-clip-text text-transparent">
                {slideText.titleHighlight}
              </span>{' '}
              {slideText.titleEnd}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
              {slideText.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors text-xs"
            >
              &larr;
            </button>
            <div className="flex items-center gap-1.5 px-1.5">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-7 bg-[#F2F7A0]' : 'w-2 bg-white/45 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors text-xs"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
