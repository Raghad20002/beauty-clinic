/* ============================================================
   QM GLOW CENTER — script.js
   Pure Vanilla JavaScript — no frameworks, no dependencies
   Odoo 13 compatible
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     TRANSLATIONS
     ============================================================ */
  var translations = {
    en: {
      'nav.home': 'Home',
      'nav.specialist': 'Specialist',
      'nav.treatments': 'Treatments',
      'nav.packages': 'Packages',
      'nav.results': 'Results',
      'nav.consult': 'Online Consult',
      'nav.contact': 'Contact',
      'nav.cta': 'Book Consultation',

      'hero.badge': 'Certified Aesthetic Specialist',
      'hero.heading': 'Advanced Skin<br />&amp; Hair Treatments<br /><em>Tailored for You</em>',
      'hero.sub': 'Personalised treatment plans rooted in clinical expertise.<br />In-clinic &amp; online consultations available worldwide.',
      'hero.cta1': 'Book a Consultation',
      'hero.cta2': 'View Treatments',
      'hero.stat1': 'Clients Treated',
      'hero.stat2': 'Satisfaction Rate',
      'hero.stat3': 'Years Expertise',
      'hero.badge2': 'Clinically Proven Protocols',
      'hero.rating': 'Client Rating',
      'hero.scroll': 'Scroll',

      'trust.1': 'Board Certified',
      'trust.2': 'International Clients',
      'trust.3': 'Online Consultations',
      'trust.4': 'Personalised Plans',
      'trust.5': 'Medical-Grade Treatments',

      'about.eyebrow': 'The Specialist',
      'about.heading': 'Science-Led Aesthetics.<br /><em>Visible, Lasting Results.</em>',
      'about.body1': 'QM Glow Center is built on one principle: every concern has a root cause. Before any treatment begins, a thorough clinical assessment is conducted to understand your unique skin and hair biology — ensuring every protocol is precisely targeted, not generic.',
      'about.body2': 'With over a decade of clinical practice, advanced international certifications, and a focus on evidence-based medicine, QM Glow Center bridges the gap between luxury aesthetics and medical-grade care.',
      'about.cert': 'Board Certified',
      'about.certSub': 'Aesthetic Specialist',
      'about.years': 'Years of Practice',
      'about.f1title': 'Clinical Skin & Hair Analysis',
      'about.f1body': 'Advanced diagnostic tools before every treatment plan',
      'about.f2title': 'Personalised Protocols',
      'about.f2body': 'No templates — every plan is unique to your biology',
      'about.f3title': 'International Expertise',
      'about.f3body': 'Serving clients globally via secure online consultations',

      'treat.eyebrow': 'What We Treat',
      'treat.heading': 'Skin &amp; Hair <em>Treatment Expertise</em>',
      'treat.sub': 'Medical-grade treatments delivered with precision and care, for visible results that last.',
      'treat.tabSkin': 'Skin Treatments',
      'treat.tabHair': 'Hair Treatments',
      'treat.viewPkg': 'View Packages',
      'treat.mostReq': 'Most Requested',
      'treat.topResult': 'Top Result',

      'skin.1.title': 'Skin Rejuvenation',
      'skin.1.body': 'Microneedling, RF therapy, and custom serums combined into a comprehensive protocol for radiant, revitalised skin.',
      'skin.2.title': 'Acne & Pigmentation',
      'skin.2.body': 'Root-cause acne protocols and advanced pigmentation correction — hormonal, post-inflammatory, and melasma.',
      'skin.3.title': 'Laser Treatments',
      'skin.3.body': 'Precision laser for pigmentation, vascular lesions, scarring, and resurfacing — zero-downtime protocols available.',
      'skin.4.title': 'Anti-Ageing',
      'skin.4.body': 'Collagen induction, dermal fillers, and Botox — delivering natural, refreshed results with expert clinical precision.',
      'skin.5.title': 'Chemical Peels',
      'skin.5.body': 'Medical-grade superficial, medium, and deep peels customised to your skin type, tone, and target concern.',
      'skin.6.title': 'Hydration & Glow',
      'skin.6.body': 'IV skin boosters, medical-grade hydration therapy, and bespoke glow protocols for deep, lasting luminosity.',

      'hair.1.title': 'Hair Loss Analysis',
      'hair.1.body': 'Comprehensive trichological assessment to identify the clinical cause of your hair thinning or loss before any treatment begins.',
      'hair.2.title': 'PRP Hair Restoration',
      'hair.2.body': 'Platelet-Rich Plasma therapy to stimulate follicle regeneration and halt progressive hair loss — clinically proven results.',
      'hair.3.title': 'Scalp Rejuvenation',
      'hair.3.body': 'Targeted scalp micronutrient infusion, exfoliation, and circulation protocols to create the optimal environment for hair growth.',
      'hair.4.title': 'Mesotherapy',
      'hair.4.body': 'Direct delivery of vitamins, minerals, and growth factors to the scalp for accelerated hair density and vitality.',
      'hair.5.title': 'Hair Growth Programme',
      'hair.5.body': 'A structured multi-session plan combining clinical treatments, home protocols, and regular monitoring for measurable regrowth.',
      'hair.6.title': 'Online Hair Consultation',
      'hair.6.body': 'Expert hair and scalp assessment via secure video for international clients — complete with a detailed personalised treatment plan.',

      'pkg.eyebrow': 'Packages & Pricing',
      'pkg.heading': 'Choose Your <em>Treatment Plan</em>',
      'pkg.sub': 'Transparent pricing with no hidden costs. Every package includes a specialist assessment and a personalised protocol.',
      'pkg.popular': 'Most Popular',
      'pkg.bookNow': 'Book Now',
      'pkg.note': 'All consultations are conducted online via secure video call. Available worldwide.',

      'pkg1.name': 'Quick Correction Session',
      'pkg1.duration': '25 minutes',
      'pkg1.desc': 'A focused session to correct your current routine, answer your questions, and get you on the right track fast.',
      'pkg1.f1': 'Error correction',
      'pkg1.f2': 'Routine review',
      'pkg1.f3': 'Answer your questions',
      'pkg1.f4': 'Guide to the right path',

      'pkg2.name': 'Full Treatment Consultation',
      'pkg2.duration': '40 minutes',
      'pkg2.desc': 'A comprehensive assessment to identify the root cause and build your complete internal and external treatment plan.',
      'pkg2.f1': 'Complete skin/hair analysis',
      'pkg2.f2': 'Identify root cause',
      'pkg2.f3': 'Internal + external treatment plan',
      'pkg2.f4': 'Home & pharmacy routine',
      'pkg2.f5': 'Error correction',
      'pkg2.f6': 'Post-consultation follow-up',

      'pkg3.name': 'VIP Treatment & Follow-up Program',
      'pkg3.duration': 'First session 60 min + continuous follow-up',
      'pkg3.desc': 'The complete experience — a deep-dive consultation plus ongoing personalised support until you reach your goals.',
      'pkg3.f1': 'Everything in the full consultation',
      'pkg3.f2': 'Fully customized treatment plan',
      'pkg3.f3': 'Direct weekly follow-up',
      'pkg3.f4': 'Continuous adjustment',
      'pkg3.f5': 'Priority response',
      'pkg3.f6': 'Complete support',

      'results.eyebrow': 'Clinical Results',
      'results.heading': 'Real Transformations.<br /><em>Real Clients.</em>',
      'results.sub': 'Every result is documented, monitored, and validated. No filters, no staging — just clinical excellence.',
      'results.before': 'Before',
      'results.after': 'After',
      'results.t1': 'Acne & Pigmentation',
      'results.s1': '6 sessions · 12 weeks',
      'results.t2': 'Skin Rejuvenation',
      'results.s2': '4 sessions · 8 weeks',
      'results.t3': 'PRP Hair Restoration',
      'results.s3': '4 sessions · 16 weeks',
      'results.t4': 'Anti-Ageing Protocol',
      'results.s4': '3 sessions · 6 weeks',
      'results.cta': 'Book Your Consultation',

      'testi.eyebrow': 'Client Testimonials',
      'testi.heading': 'Trusted by Clients <em>Worldwide</em>',
      'testi.r1.text': '\u201cAfter 8 years of acne and failed treatments, QM Glow was the first specialist who actually found the root cause. 6 sessions later \u2014 my skin is completely clear. Life-changing.\u201d',
      'testi.r1.name': 'Rania A.',
      'testi.r1.role': 'Acne & Pigmentation Programme \u2014 Dubai',
      'testi.r2.text': '\u201cI booked an online consultation from London \u2014 the process was seamless. The personalised plan I received was more detailed than anything I\u2019ve had in-person. Truly exceptional expertise.\u201d',
      'testi.r2.name': 'Layla K.',
      'testi.r2.role': 'Online Consultation + Skin Programme \u2014 UK',
      'testi.r3.text': '\u201cThe PRP hair programme gave me results I genuinely didn\u2019t believe were possible. My hair is visibly thicker after just 4 sessions. The specialist\u2019s knowledge is unmatched.\u201d',
      'testi.r3.name': 'Khalid M.',
      'testi.r3.role': 'PRP Hair Restoration \u2014 Kuwait',
      'testi.r4.text': '\u201cA truly medical-grade experience in a luxury setting. The VIP programme addressed my skin and hair simultaneously. I\u2019ve never felt more confident or more cared for.\u201d',
      'testi.r4.name': 'Nour H.',
      'testi.r4.role': 'VIP Programme \u2014 Saudi Arabia',

      'intl.eyebrow': 'For International Clients',
      'intl.heading': 'Expert Care.<br /><em>No Matter Where You Are.</em>',
      'intl.body': 'Based anywhere in the world? Our secure online consultation service brings QM Glow Center\u2019s clinical expertise directly to you. Receive a full specialist assessment, a written personalised treatment plan, and ongoing support \u2014 from anywhere.',
      'intl.s1title': 'Book your session online',
      'intl.s1body': 'Select a date and time that works for your timezone',
      'intl.s2title': 'Connect via secure video call',
      'intl.s2body': '45-minute specialist consultation with clinical assessment',
      'intl.s3title': 'Receive your personalised plan',
      'intl.s3body': 'Detailed written protocol with treatment and home-care recommendations',
      'intl.cta': 'Book Online Consultation',
      'intl.worldwide': 'Worldwide',

      'contact.eyebrow': 'Get In Touch',
      'contact.heading': 'Book Your <em>Consultation</em>',
      'contact.body': 'Whether you\u2019re booking in-person or online, the first step is a specialist consultation. Fill in the form and we\u2019ll confirm your appointment within 24 hours.',
      'contact.loc': 'Location',
      'contact.locVal': 'QM Glow Center, London, UK',
      'contact.phone': 'Phone & WhatsApp',
      'contact.email': 'Email',
      'contact.hours': 'Hours',
      'contact.hoursVal': 'Monday \u2013 Saturday: 9:00 AM \u2013 7:00 PM',

      'form.name': 'Full Name *',
      'form.namePh': 'Your full name',
      'form.phone': 'Phone / WhatsApp *',
      'form.email': 'Email Address *',
      'form.emailPh': 'you@example.com',
      'form.country': 'Country',
      'form.countryPh': 'Your country',
      'form.type': 'Consultation Type *',
      'form.typeDefault': 'Select type',
      'form.typeIn': 'In-Person Consultation',
      'form.typeOnline': 'Online Consultation (Video)',
      'form.date': 'Preferred Date',
      'form.interest': 'Treatment Interest',
      'form.interestDefault': 'What concerns you most?',
      'form.skin': 'Skin',
      'form.hair': 'Hair',
      'form.i1': 'Acne & Pigmentation',
      'form.i2': 'Skin Rejuvenation',
      'form.i3': 'Anti-Ageing',
      'form.i4': 'Laser Treatments',
      'form.i5': 'Chemical Peels',
      'form.i6': 'Hydration & Glow',
      'form.i7': 'Hair Loss & Thinning',
      'form.i8': 'PRP Hair Restoration',
      'form.i9': 'Scalp Concerns',
      'form.i10': 'Hair Growth Programme',
      'form.i11': 'Not sure \u2014 I need guidance',
      'form.concern': 'Tell Us About Your Concern',
      'form.concernPh': 'Briefly describe your skin or hair concern and your goals...',
      'form.submit': 'Submit Booking Request',
      'form.success': 'Thank you! We\u2019ll be in touch within 24 hours.',
      'form.error': 'Please fill in all required fields.',
      'form.sending': 'Sending\u2026',

      'footer.body': 'Advanced aesthetic treatments for skin and hair, delivered by a certified specialist. In-clinic and worldwide online consultations.',
      'footer.h1': 'Treatments',
      'footer.h2': 'Clinic',
      'footer.bookNow': 'Book Now',
      'footer.loc': 'London, United Kingdom',
      'footer.hours': 'Mon\u2013Sat: 9:00 AM \u2013 7:00 PM',
      'footer.copy': '\u00a9 2026 QM Glow Center. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',

      'wa.label': 'Chat with us'
    },

    ar: {
      'nav.home': '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',
      'nav.specialist': '\u0627\u0644\u0645\u062a\u062e\u0635\u0635\u0629',
      'nav.treatments': '\u0627\u0644\u0639\u0644\u0627\u062c\u0627\u062a',
      'nav.packages': '\u0627\u0644\u0628\u0627\u0642\u0627\u062a',
      'nav.results': '\u0627\u0644\u0646\u062a\u0627\u0626\u062c',
      'nav.consult': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646',
      'nav.contact': '\u062a\u0648\u0627\u0635\u0644\u064a \u0645\u0639\u0646\u0627',
      'nav.cta': '\u0627\u062d\u062c\u0632\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629',

      'hero.badge': '\u0645\u062a\u062e\u0635\u0635\u0629 \u062a\u062c\u0645\u064a\u0644 \u0645\u0639\u062a\u0645\u062f\u0629',
      'hero.heading': '\u0639\u0644\u0627\u062c\u0627\u062a \u0645\u062a\u0642\u062f\u0645\u0629<br />\u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0639\u0631<br /><em>\u0645\u0635\u0645\u0645\u0629 \u062e\u0635\u064a\u0635\u0627\u064b \u0644\u0643\u0650</em>',
      'hero.sub': '\u062e\u0637\u0637 \u0639\u0644\u0627\u062c\u064a\u0629 \u0645\u062e\u0635\u0635\u0629 \u0645\u0628\u0646\u064a\u0629 \u0639\u0644\u0649 \u062e\u0628\u0631\u0629 \u0633\u0631\u064a\u0631\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629.<br />\u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a \u0641\u064a \u0627\u0644\u0639\u064a\u0627\u062f\u0629 \u0648\u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0645\u062a\u0627\u062d\u0629 \u0641\u064a \u062c\u0645\u064a\u0639 \u0623\u0646\u062d\u0627\u0621 \u0627\u0644\u0639\u0627\u0644\u0645.',
      'hero.cta1': '\u0627\u062d\u062c\u0632\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629',
      'hero.cta2': '\u0627\u0633\u062a\u0639\u0631\u0636\u064a \u0627\u0644\u0639\u0644\u0627\u062c\u0627\u062a',
      'hero.stat1': '\u0639\u0645\u064a\u0644\u0629 \u062a\u0645 \u0639\u0644\u0627\u062c\u0647\u0627',
      'hero.stat2': '\u0646\u0633\u0628\u0629 \u0627\u0644\u0631\u0636\u0627',
      'hero.stat3': '\u0633\u0646\u0648\u0627\u062a \u062e\u0628\u0631\u0629',
      'hero.badge2': '\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0645\u062b\u0628\u062a\u0629 \u0633\u0631\u064a\u0631\u064a\u0627\u064b',
      'hero.rating': '\u062a\u0642\u064a\u064a\u0645 \u0627\u0644\u0639\u0645\u0644\u0627\u0621',
      'hero.scroll': '\u0644\u0644\u0623\u0633\u0641\u0644',

      'trust.1': '\u0645\u0639\u062a\u0645\u062f\u0629 \u0631\u0633\u0645\u064a\u0627\u064b',
      'trust.2': '\u0639\u0645\u0644\u0627\u0621 \u062f\u0648\u0644\u064a\u0648\u0646',
      'trust.3': '\u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a \u0623\u0648\u0646\u0644\u0627\u064a\u0646',
      'trust.4': '\u062e\u0637\u0637 \u0645\u062e\u0635\u0635\u0629',
      'trust.5': '\u0639\u0644\u0627\u062c\u0627\u062a \u0637\u0628\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629',

      'about.eyebrow': '\u0627\u0644\u0645\u062a\u062e\u0635\u0635\u0629',
      'about.heading': '\u062c\u0645\u0627\u0644\u064a\u0627\u062a \u0645\u0628\u0646\u064a\u0629 \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0645.<br /><em>\u0646\u062a\u0627\u0626\u062c \u0648\u0627\u0636\u062d\u0629 \u0648\u062f\u0627\u0626\u0645\u0629.</em>',
      'about.body1': '\u0645\u0631\u0643\u0632 QM Glow \u0645\u0628\u0646\u064a \u0639\u0644\u0649 \u0645\u0628\u062f\u0623 \u0648\u0627\u062d\u062f: \u0644\u0643\u0644 \u0645\u0634\u0643\u0644\u0629 \u0633\u0628\u0628 \u062c\u0630\u0631\u064a. \u0642\u0628\u0644 \u0623\u064a \u0639\u0644\u0627\u062c\u060c \u064a\u064f\u062c\u0631\u0649 \u062a\u0642\u064a\u064a\u0645 \u0633\u0631\u064a\u0631\u064a \u0634\u0627\u0645\u0644 \u0644\u0641\u0647\u0645 \u0637\u0628\u064a\u0639\u0629 \u0628\u0634\u0631\u062a\u0643\u0650 \u0648\u0634\u0639\u0631\u0643 \u2014 \u0644\u0636\u0645\u0627\u0646 \u0623\u0646 \u0643\u0644 \u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644 \u0639\u0644\u0627\u062c\u064a \u062f\u0642\u064a\u0642 \u0648\u0645\u062e\u0635\u0635\u060c \u0648\u0644\u064a\u0633 \u0639\u0627\u0645\u0627\u064b.',
      'about.body2': '\u0628\u062e\u0628\u0631\u0629 \u0633\u0631\u064a\u0631\u064a\u0629 \u062a\u0645\u062a\u062f \u0644\u0623\u0643\u062b\u0631 \u0645\u0646 \u0639\u0642\u062f\u060c \u0648\u0634\u0647\u0627\u062f\u0627\u062a \u062f\u0648\u0644\u064a\u0629 \u0645\u062a\u0642\u062f\u0645\u0629\u060c \u0648\u062a\u0631\u0643\u064a\u0632 \u0639\u0644\u0649 \u0627\u0644\u0637\u0628 \u0627\u0644\u0645\u0628\u0646\u064a \u0639\u0644\u0649 \u0627\u0644\u0623\u062f\u0644\u0629\u060c \u064a\u062c\u0645\u0639 QM Glow Center \u0628\u064a\u0646 \u0641\u062e\u0627\u0645\u0629 \u0627\u0644\u062c\u0645\u0627\u0644\u064a\u0627\u062a \u0648\u0627\u0644\u0631\u0639\u0627\u064a\u0629 \u0627\u0644\u0637\u0628\u064a\u0629 \u0627\u0644\u0645\u062a\u062e\u0635\u0635\u0629.',
      'about.cert': '\u0645\u0639\u062a\u0645\u062f\u0629 \u0631\u0633\u0645\u064a\u0627\u064b',
      'about.certSub': '\u0645\u062a\u062e\u0635\u0635\u0629 \u062a\u062c\u0645\u064a\u0644',
      'about.years': '\u0633\u0646\u0648\u0627\u062a \u0645\u0645\u0627\u0631\u0633\u0629',
      'about.f1title': '\u062a\u062d\u0644\u064a\u0644 \u0633\u0631\u064a\u0631\u064a \u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0639\u0631',
      'about.f1body': '\u0623\u062f\u0648\u0627\u062a \u062a\u0634\u062e\u064a\u0635\u064a\u0629 \u0645\u062a\u0642\u062f\u0645\u0629 \u0642\u0628\u0644 \u0643\u0644 \u062e\u0637\u0629 \u0639\u0644\u0627\u062c\u064a\u0629',
      'about.f2title': '\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0645\u062e\u0635\u0635\u0629',
      'about.f2body': '\u0644\u0627 \u0642\u0648\u0627\u0644\u0628 \u062c\u0627\u0647\u0632\u0629 \u2014 \u0643\u0644 \u062e\u0637\u0629 \u0639\u0644\u0627\u062c\u064a\u0629 \u0641\u0631\u064a\u062f\u0629 \u0644\u0637\u0628\u064a\u0639\u0629 \u062c\u0633\u0645\u0643\u0650',
      'about.f3title': '\u062e\u0628\u0631\u0629 \u062f\u0648\u0644\u064a\u0629',
      'about.f3body': '\u062e\u062f\u0645\u0629 \u0639\u0645\u0644\u0627\u0621 \u0645\u0646 \u062d\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645 \u0639\u0628\u0631 \u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a \u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0622\u0645\u0646\u0629',

      'treat.eyebrow': '\u0645\u0627 \u0646\u0639\u0627\u0644\u062c\u0647',
      'treat.heading': '\u062e\u0628\u0631\u0629 \u0639\u0644\u0627\u062c\u064a\u0629 <em>\u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0639\u0631</em>',
      'treat.sub': '\u0639\u0644\u0627\u062c\u0627\u062a \u0637\u0628\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629 \u062a\u064f\u0642\u062f\u0645 \u0628\u062f\u0642\u0629 \u0648\u0627\u0647\u062a\u0645\u0627\u0645 \u0644\u0646\u062a\u0627\u0626\u062c \u0648\u0627\u0636\u062d\u0629 \u0648\u0637\u0648\u064a\u0644\u0629 \u0627\u0644\u0623\u0645\u062f.',
      'treat.tabSkin': '\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0628\u0634\u0631\u0629',
      'treat.tabHair': '\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0634\u0639\u0631',
      'treat.viewPkg': '\u0639\u0631\u0636 \u0627\u0644\u0628\u0627\u0642\u0627\u062a',
      'treat.mostReq': '\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b',
      'treat.topResult': '\u0623\u0641\u0636\u0644 \u0646\u062a\u0627\u0626\u062c',

      'skin.1.title': '\u062a\u062c\u062f\u064a\u062f \u0627\u0644\u0628\u0634\u0631\u0629',
      'skin.1.body': '\u0627\u0644\u062d\u0642\u0646 \u0627\u0644\u062f\u0642\u064a\u0642 \u0648\u0639\u0644\u0627\u062c RF \u0648\u0627\u0644\u0633\u064a\u0631\u0648\u0645\u0627\u062a \u0627\u0644\u0645\u062e\u0635\u0635\u0629 \u0641\u064a \u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644 \u0634\u0627\u0645\u0644 \u0644\u0644\u0628\u0634\u0631\u0629 \u0627\u0644\u0645\u0634\u0631\u0642\u0629 \u0648\u0627\u0644\u0645\u0646\u062a\u0639\u0634\u0629.',
      'skin.2.title': '\u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u062a\u0635\u0628\u063a\u0627\u062a',
      'skin.2.body': '\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0639\u0644\u0627\u062c \u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0645\u0646 \u062c\u0630\u0648\u0631\u0647 \u0648\u062a\u0635\u062d\u064a\u062d \u0627\u0644\u062a\u0635\u0628\u063a\u0627\u062a \u0627\u0644\u0645\u062a\u0642\u062f\u0645\u0629 \u2014 \u0627\u0644\u0647\u0631\u0645\u0648\u0646\u064a\u0629 \u0648\u0627\u0644\u0627\u0644\u062a\u0647\u0627\u0628\u064a\u0629 \u0648\u0627\u0644\u0643\u0644\u0641.',
      'skin.3.title': '\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0644\u064a\u0632\u0631',
      'skin.3.body': '\u0644\u064a\u0632\u0631 \u062f\u0642\u064a\u0642 \u0644\u0644\u062a\u0635\u0628\u063a\u0627\u062a \u0648\u0627\u0644\u0622\u0641\u0627\u062a \u0627\u0644\u0648\u0639\u0627\u0626\u064a\u0629 \u0648\u0627\u0644\u0646\u062f\u0648\u0628 \u0648\u0627\u0644\u062a\u0642\u0634\u064a\u0631 \u2014 \u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0628\u062f\u0648\u0646 \u062a\u0648\u0642\u0641 \u0639\u0646 \u0627\u0644\u0646\u0634\u0627\u0637.',
      'skin.4.title': '\u0645\u0643\u0627\u0641\u062d\u0629 \u0627\u0644\u0634\u064a\u062e\u0648\u062e\u0629',
      'skin.4.body': '\u062a\u062d\u0641\u064a\u0632 \u0627\u0644\u0643\u0648\u0644\u0627\u062c\u064a\u0646 \u0648\u0627\u0644\u062d\u0634\u0648\u0627\u062a \u0627\u0644\u062c\u0644\u062f\u064a\u0629 \u0648\u0627\u0644\u0628\u0648\u062a\u0648\u0643\u0633 \u2014 \u0628\u0646\u062a\u0627\u0626\u062c \u0637\u0628\u064a\u0639\u064a\u0629 \u0648\u0645\u0646\u062a\u0639\u0634\u0629 \u0628\u062f\u0642\u0629 \u0633\u0631\u064a\u0631\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629.',
      'skin.5.title': '\u0627\u0644\u062a\u0642\u0634\u064a\u0631 \u0627\u0644\u0643\u064a\u0645\u064a\u0627\u0626\u064a',
      'skin.5.body': '\u062a\u0642\u0634\u064a\u0631 \u0637\u0628\u064a \u0633\u0637\u062d\u064a \u0648\u0645\u062a\u0648\u0633\u0637 \u0648\u0639\u0645\u064a\u0642 \u0645\u062e\u0635\u0635 \u0644\u0646\u0648\u0639 \u0628\u0634\u0631\u062a\u0643\u0650 \u0648\u0644\u0648\u0646\u0647\u0627 \u0648\u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0627\u0644\u0645\u0633\u062a\u0647\u062f\u0641\u0629.',
      'skin.6.title': '\u0627\u0644\u062a\u0631\u0637\u064a\u0628 \u0648\u0627\u0644\u0625\u0634\u0631\u0627\u0642',
      'skin.6.body': '\u0645\u062d\u0633\u0646\u0627\u062a \u0627\u0644\u0628\u0634\u0631\u0629 \u0627\u0644\u0648\u0631\u064a\u062f\u064a\u0629 \u0648\u0639\u0644\u0627\u062c \u0627\u0644\u062a\u0631\u0637\u064a\u0628 \u0627\u0644\u0637\u0628\u064a \u0648\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0627\u0644\u0625\u0634\u0631\u0627\u0642 \u0644\u0644\u062d\u0635\u0648\u0644 \u0639\u0644\u0649 \u0644\u0645\u0639\u0627\u0646 \u0639\u0645\u064a\u0642 \u0648\u062f\u0627\u0626\u0645.',

      'hair.1.title': '\u062a\u062d\u0644\u064a\u0644 \u062a\u0633\u0627\u0642\u0637 \u0627\u0644\u0634\u0639\u0631',
      'hair.1.body': '\u062a\u0642\u064a\u064a\u0645 \u0634\u0627\u0645\u0644 \u0644\u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u0633\u0631\u064a\u0631\u064a \u0644\u062a\u0633\u0627\u0642\u0637 \u0627\u0644\u0634\u0639\u0631 \u0623\u0648 \u062a\u0631\u0642\u0642\u0647 \u0642\u0628\u0644 \u0628\u062f\u0621 \u0623\u064a \u0639\u0644\u0627\u062c.',
      'hair.2.title': '\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0634\u0639\u0631 \u0628\u0627\u0644\u0628\u0644\u0627\u0632\u0645\u0627 PRP',
      'hair.2.body': '\u0639\u0644\u0627\u062c \u0628\u0644\u0627\u0632\u0645\u0627 \u0627\u0644\u062f\u0645 \u0627\u0644\u063a\u0646\u064a\u0629 \u0628\u0627\u0644\u0635\u0641\u0627\u0626\u062d \u0644\u062a\u062d\u0641\u064a\u0632 \u062a\u062c\u062f\u064a\u062f \u0628\u0635\u064a\u0644\u0627\u062a \u0627\u0644\u0634\u0639\u0631 \u0648\u0625\u064a\u0642\u0627\u0641 \u0627\u0644\u062a\u0633\u0627\u0642\u0637 \u2014 \u0646\u062a\u0627\u0626\u062c \u0645\u062b\u0628\u062a\u0629 \u0633\u0631\u064a\u0631\u064a\u0627\u064b.',
      'hair.3.title': '\u062a\u062c\u062f\u064a\u062f \u0641\u0631\u0648\u0629 \u0627\u0644\u0631\u0623\u0633',
      'hair.3.body': '\u062d\u0642\u0646 \u0627\u0644\u0645\u063a\u0630\u064a\u0627\u062a \u0627\u0644\u062f\u0642\u064a\u0642\u0629 \u0648\u0627\u0644\u062a\u0642\u0634\u064a\u0631 \u0648\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u062a\u062d\u0633\u064a\u0646 \u0627\u0644\u062f\u0648\u0631\u0629 \u0627\u0644\u062f\u0645\u0648\u064a\u0629 \u0644\u062e\u0644\u0642 \u0627\u0644\u0628\u064a\u0626\u0629 \u0627\u0644\u0645\u062b\u0644\u0649 \u0644\u0646\u0645\u0648 \u0627\u0644\u0634\u0639\u0631.',
      'hair.4.title': '\u0627\u0644\u0645\u064a\u0632\u0648\u062b\u064a\u0631\u0627\u0628\u064a',
      'hair.4.body': '\u062a\u0648\u0635\u064a\u0644 \u0645\u0628\u0627\u0634\u0631 \u0644\u0644\u0641\u064a\u062a\u0627\u0645\u064a\u0646\u0627\u062a \u0648\u0627\u0644\u0645\u0639\u0627\u062f\u0646 \u0648\u0639\u0648\u0627\u0645\u0644 \u0627\u0644\u0646\u0645\u0648 \u0625\u0644\u0649 \u0641\u0631\u0648\u0629 \u0627\u0644\u0631\u0623\u0633 \u0644\u0643\u062b\u0627\u0641\u0629 \u0648\u062d\u064a\u0648\u064a\u0629 \u0623\u0633\u0631\u0639.',
      'hair.5.title': '\u0628\u0631\u0646\u0627\u0645\u062c \u0646\u0645\u0648 \u0627\u0644\u0634\u0639\u0631',
      'hair.5.body': '\u062e\u0637\u0629 \u0645\u062a\u0639\u062f\u062f\u0629 \u0627\u0644\u062c\u0644\u0633\u0627\u062a \u062a\u062c\u0645\u0639 \u0628\u064a\u0646 \u0627\u0644\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0633\u0631\u064a\u0631\u064a\u0629 \u0648\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u062a \u0627\u0644\u0645\u0646\u0632\u0644 \u0648\u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u0645\u0646\u062a\u0638\u0645\u0629 \u0644\u0646\u0645\u0648 \u0645\u0644\u062d\u0648\u0638.',
      'hair.6.title': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0627\u0644\u0634\u0639\u0631 \u0623\u0648\u0646\u0644\u0627\u064a\u0646',
      'hair.6.body': '\u062a\u0642\u064a\u064a\u0645 \u0645\u062a\u062e\u0635\u0635 \u0644\u0644\u0634\u0639\u0631 \u0648\u0641\u0631\u0648\u0629 \u0627\u0644\u0631\u0623\u0633 \u0639\u0628\u0631 \u0641\u064a\u062f\u064a\u0648 \u0622\u0645\u0646 \u0644\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062f\u0648\u0644\u064a\u064a\u0646 \u0645\u0639 \u062e\u0637\u0629 \u0639\u0644\u0627\u062c\u064a\u0629 \u0645\u0641\u0635\u0644\u0629 \u0648\u0645\u062e\u0635\u0635\u0629.',

      'pkg.eyebrow': '\u0627\u0644\u0628\u0627\u0642\u0627\u062a \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631',
      'pkg.heading': '\u0627\u062e\u062a\u0627\u0631\u064a <em>\u062e\u0637\u062a\u0643\u0650 \u0627\u0644\u0639\u0644\u0627\u062c\u064a\u0629</em>',
      'pkg.sub': '\u0623\u0633\u0639\u0627\u0631 \u0634\u0641\u0627\u0641\u0629 \u0628\u062f\u0648\u0646 \u062a\u0643\u0627\u0644\u064a\u0641 \u062e\u0641\u064a\u0629. \u0643\u0644 \u0628\u0627\u0642\u0629 \u062a\u0634\u0645\u0644 \u062a\u0642\u064a\u064a\u0645\u0627\u064b \u0645\u062a\u062e\u0635\u0635\u0627\u064b \u0648\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644\u0627\u064b \u0645\u062e\u0635\u0635\u0627\u064b.',
      'pkg.popular': '\u0627\u0644\u0623\u0643\u062b\u0631 \u0637\u0644\u0628\u0627\u064b',
      'pkg.bookNow': '\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646',
      'pkg.note': '\u062c\u0645\u064a\u0639 \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a \u062a\u064f\u062c\u0631\u0649 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0639\u0628\u0631 \u0645\u0643\u0627\u0644\u0645\u0629 \u0641\u064a\u062f\u064a\u0648 \u0622\u0645\u0646\u0629. \u0645\u062a\u0627\u062d\u0629 \u0641\u064a \u062c\u0645\u064a\u0639 \u0623\u0646\u062d\u0627\u0621 \u0627\u0644\u0639\u0627\u0644\u0645.',

      'pkg1.name': '\u062c\u0644\u0633\u0629 \u0627\u0644\u062a\u0635\u062d\u064a\u062d \u0627\u0644\u0633\u0631\u064a\u0639',
      'pkg1.duration': '\u0662\u0665 \u062f\u0642\u064a\u0642\u0629',
      'pkg1.desc': '\u062c\u0644\u0633\u0629 \u0645\u0631\u0643\u0632\u0629 \u0644\u062a\u0635\u062d\u064a\u062d \u0631\u0648\u062a\u064a\u0646\u0643 \u0627\u0644\u062d\u0627\u0644\u064a \u0648\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0639\u0644\u0649 \u0623\u0633\u0626\u0644\u062a\u0643\u0650 \u0648\u0648\u0636\u0639\u0643\u0650 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0635\u062d\u064a\u062d \u0628\u0633\u0631\u0639\u0629.',
      'pkg1.f1': '\u062a\u0635\u062d\u064a\u062d \u0627\u0644\u0623\u062e\u0637\u0627\u0621',
      'pkg1.f2': '\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0631\u0648\u062a\u064a\u0646',
      'pkg1.f3': '\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0639\u0644\u0649 \u0623\u0633\u0626\u0644\u062a\u0643\u0650',
      'pkg1.f4': '\u0627\u0644\u062a\u0648\u062c\u064a\u0647 \u0646\u062d\u0648 \u0627\u0644\u0645\u0633\u0627\u0631 \u0627\u0644\u0635\u062d\u064a\u062d',

      'pkg2.name': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0627\u0644\u0639\u0644\u0627\u062c \u0627\u0644\u0643\u0627\u0645\u0644\u0629',
      'pkg2.duration': '\u0664\u0660 \u062f\u0642\u064a\u0642\u0629',
      'pkg2.desc': '\u062a\u0642\u064a\u064a\u0645 \u0634\u0627\u0645\u0644 \u0644\u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u062c\u0630\u0631\u064a \u0648\u0628\u0646\u0627\u0621 \u062e\u0637\u0629 \u0627\u0644\u0639\u0644\u0627\u062c \u0627\u0644\u062f\u0627\u062e\u0644\u064a\u0629 \u0648\u0627\u0644\u062e\u0627\u0631\u062c\u064a\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0644\u0643\u0650.',
      'pkg2.f1': '\u062a\u062d\u0644\u064a\u0644 \u0643\u0627\u0645\u0644 \u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0639\u0631',
      'pkg2.f2': '\u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u062c\u0630\u0631\u064a',
      'pkg2.f3': '\u062e\u0637\u0629 \u0639\u0644\u0627\u062c \u062f\u0627\u062e\u0644\u064a\u0629 \u0648\u062e\u0627\u0631\u062c\u064a\u0629',
      'pkg2.f4': '\u0631\u0648\u062a\u064a\u0646 \u0645\u0646\u0632\u0644\u064a \u0648\u0635\u064a\u062f\u0644\u0627\u0646\u064a',
      'pkg2.f5': '\u062a\u0635\u062d\u064a\u062d \u0627\u0644\u0623\u062e\u0637\u0627\u0621',
      'pkg2.f6': '\u0645\u062a\u0627\u0628\u0639\u0629 \u0645\u0627 \u0628\u0639\u062f \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0629',

      'pkg3.name': '\u0628\u0631\u0646\u0627\u0645\u062c VIP \u0644\u0644\u0639\u0644\u0627\u062c \u0648\u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629',
      'pkg3.duration': '\u0627\u0644\u062c\u0644\u0633\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0666\u0660 \u062f\u0642\u064a\u0642\u0629 + \u0645\u062a\u0627\u0628\u0639\u0629 \u0645\u0633\u062a\u0645\u0631\u0629',
      'pkg3.desc': '\u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u2014 \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0645\u0639\u0645\u0642\u0629 \u0648\u062f\u0639\u0645 \u0645\u0633\u062a\u0645\u0631 \u0648\u0645\u062e\u0635\u0635 \u062d\u062a\u0649 \u062a\u0635\u0644\u064a \u0644\u0623\u0647\u062f\u0627\u0641\u0643\u0650.',
      'pkg3.f1': '\u0643\u0644 \u0645\u0627 \u0641\u064a \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629',
      'pkg3.f2': '\u062e\u0637\u0629 \u0639\u0644\u0627\u062c\u064a\u0629 \u0645\u062e\u0635\u0635\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644',
      'pkg3.f3': '\u0645\u062a\u0627\u0628\u0639\u0629 \u0623\u0633\u0628\u0648\u0639\u064a\u0629 \u0645\u0628\u0627\u0634\u0631\u0629',
      'pkg3.f4': '\u062a\u0639\u062f\u064a\u0644 \u0645\u0633\u062a\u0645\u0631 \u0644\u0644\u062e\u0637\u0629',
      'pkg3.f5': '\u0623\u0648\u0644\u0648\u064a\u0629 \u0641\u064a \u0627\u0644\u0631\u062f',
      'pkg3.f6': '\u062f\u0639\u0645 \u0643\u0627\u0645\u0644 \u0648\u0645\u062a\u0648\u0627\u0635\u0644',

      'results.eyebrow': '\u0627\u0644\u0646\u062a\u0627\u0626\u062c \u0627\u0644\u0633\u0631\u064a\u0631\u064a\u0629',
      'results.heading': '\u062a\u062d\u0648\u0644\u0627\u062a \u062d\u0642\u064a\u0642\u064a\u0629.<br /><em>\u0639\u0645\u0644\u0627\u0621 \u062d\u0642\u064a\u0642\u064a\u0648\u0646.</em>',
      'results.sub': '\u0643\u0644 \u0646\u062a\u064a\u062c\u0629 \u0645\u0648\u062b\u0642\u0629 \u0648\u0645\u0631\u0627\u0642\u0628\u0629 \u0648\u0645\u064f\u062a\u062d\u0642\u0642 \u0645\u0646\u0647\u0627. \u0628\u062f\u0648\u0646 \u0641\u0644\u0627\u062a\u0631\u060c \u0628\u062f\u0648\u0646 \u0625\u062e\u0631\u0627\u062c \u2014 \u0641\u0642\u0637 \u0627\u0644\u062a\u0645\u064a\u0632 \u0627\u0644\u0633\u0631\u064a\u0631\u064a.',
      'results.before': '\u0642\u0628\u0644',
      'results.after': '\u0628\u0639\u062f',
      'results.t1': '\u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u062a\u0635\u0628\u063a\u0627\u062a',
      'results.s1': '\u0666 \u062c\u0644\u0633\u0627\u062a \u00b7 \u0661\u0662 \u0623\u0633\u0628\u0648\u0639\u0627\u064b',
      'results.t2': '\u062a\u062c\u062f\u064a\u062f \u0627\u0644\u0628\u0634\u0631\u0629',
      'results.s2': '\u0664 \u062c\u0644\u0633\u0627\u062a \u00b7 \u0668 \u0623\u0633\u0627\u0628\u064a\u0639',
      'results.t3': '\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0634\u0639\u0631 \u0628\u0627\u0644\u0628\u0644\u0627\u0632\u0645\u0627',
      'results.s3': '\u0664 \u062c\u0644\u0633\u0627\u062a \u00b7 \u0661\u0666 \u0623\u0633\u0628\u0648\u0639\u0627\u064b',
      'results.t4': '\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644 \u0645\u0643\u0627\u0641\u062d\u0629 \u0627\u0644\u0634\u064a\u062e\u0648\u062e\u0629',
      'results.s4': '\u0663 \u062c\u0644\u0633\u0627\u062a \u00b7 \u0666 \u0623\u0633\u0627\u0628\u064a\u0639',
      'results.cta': '\u0627\u062d\u062c\u0632\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u062a\u0643\u0650',

      'testi.eyebrow': '\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621',
      'testi.heading': '\u0645\u0648\u062b\u0648\u0642 \u0645\u0646 \u0639\u0645\u0644\u0627\u0621 <em>\u062d\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645</em>',
      'testi.r1.text': '\u201c\u0628\u0639\u062f \u0668 \u0633\u0646\u0648\u0627\u062a \u0645\u0646 \u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0641\u0627\u0634\u0644\u0629\u060c \u0643\u0627\u0646\u062a QM Glow \u0623\u0648\u0644 \u0645\u062a\u062e\u0635\u0635\u0629 \u0648\u062c\u062f\u062a \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u062c\u0630\u0631\u064a \u0641\u0639\u0644\u0627\u064b. \u0628\u0639\u062f \u0666 \u062c\u0644\u0633\u0627\u062a \u2014 \u0628\u0634\u0631\u062a\u064a \u0646\u0638\u064a\u0641\u0629 \u062a\u0645\u0627\u0645\u0627\u064b. \u063a\u064a\u0651\u0631 \u062d\u064a\u0627\u062a\u064a.\u201d',
      'testi.r1.name': '\u0631\u0627\u0646\u064a\u0627 \u0623.',
      'testi.r1.role': '\u0628\u0631\u0646\u0627\u0645\u062c \u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u062a\u0635\u0628\u063a\u0627\u062a \u2014 \u062f\u0628\u064a',
      'testi.r2.text': '\u201c\u062d\u062c\u0632\u062a \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0645\u0646 \u0644\u0646\u062f\u0646 \u2014 \u0643\u0627\u0646\u062a \u0627\u0644\u062a\u062c\u0631\u0628\u0629 \u0633\u0644\u0633\u0629 \u062a\u0645\u0627\u0645\u0627\u064b. \u0627\u0644\u062e\u0637\u0629 \u0627\u0644\u0645\u062e\u0635\u0635\u0629 \u0627\u0644\u062a\u064a \u062d\u0635\u0644\u062a \u0639\u0644\u064a\u0647\u0627 \u0643\u0627\u0646\u062a \u0623\u0643\u062b\u0631 \u062a\u0641\u0635\u064a\u0644\u0627\u064b \u0645\u0646 \u0623\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0634\u062e\u0635\u064a\u0629. \u062e\u0628\u0631\u0629 \u0627\u0633\u062a\u062b\u0646\u0627\u0626\u064a\u0629 \u062d\u0642\u0627\u064b.\u201d',
      'testi.r2.name': '\u0644\u064a\u0644\u0649 \u0643.',
      'testi.r2.role': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 + \u0628\u0631\u0646\u0627\u0645\u062c \u0628\u0634\u0631\u0629 \u2014 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062a\u062d\u062f\u0629',
      'testi.r3.text': '\u201c\u0628\u0631\u0646\u0627\u0645\u062c PRP \u0644\u0644\u0634\u0639\u0631 \u0623\u0639\u0637\u0627\u0646\u064a \u0646\u062a\u0627\u0626\u062c \u0644\u0645 \u0623\u0643\u0646 \u0623\u0635\u062f\u0642 \u0623\u0646\u0647\u0627 \u0645\u0645\u0643\u0646\u0629. \u0634\u0639\u0631\u064a \u0623\u0643\u062b\u0631 \u0643\u062b\u0627\u0641\u0629 \u0628\u0648\u0636\u0648\u062d \u0628\u0639\u062f \u0664 \u062c\u0644\u0633\u0627\u062a \u0641\u0642\u0637. \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u062a\u062e\u0635\u0635\u0629 \u0644\u0627 \u0645\u062b\u064a\u0644 \u0644\u0647\u0627.\u201d',
      'testi.r3.name': '\u062e\u0627\u0644\u062f \u0645.',
      'testi.r3.role': '\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0634\u0639\u0631 \u0628\u0627\u0644\u0628\u0644\u0627\u0632\u0645\u0627 \u2014 \u0627\u0644\u0643\u0648\u064a\u062a',
      'testi.r4.text': '\u201c\u062a\u062c\u0631\u0628\u0629 \u0637\u0628\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629 \u062d\u0642\u064a\u0642\u064a\u0629 \u0641\u064a \u0625\u0637\u0627\u0631 \u0641\u0627\u062e\u0631. \u0628\u0631\u0646\u0627\u0645\u062c VIP \u0639\u0627\u0644\u062c \u0628\u0634\u0631\u062a\u064a \u0648\u0634\u0639\u0631\u064a \u0645\u0639\u0627\u064b. \u0644\u0645 \u0623\u0634\u0639\u0631 \u0628\u0647\u0630\u0647 \u0627\u0644\u062b\u0642\u0629 \u0623\u0648 \u0627\u0644\u0631\u0639\u0627\u064a\u0629 \u0645\u0646 \u0642\u0628\u0644.\u201d',
      'testi.r4.name': '\u0646\u0648\u0631 \u062d.',
      'testi.r4.role': '\u0628\u0631\u0646\u0627\u0645\u062c VIP \u2014 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629',

      'intl.eyebrow': '\u0644\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u062f\u0648\u0644\u064a\u064a\u0646',
      'intl.heading': '\u0631\u0639\u0627\u064a\u0629 \u0645\u062a\u062e\u0635\u0635\u0629.<br /><em>\u0623\u064a\u0646\u0645\u0627 \u0643\u0646\u062a\u0650 \u0641\u064a \u0627\u0644\u0639\u0627\u0644\u0645.</em>',
      'intl.body': '\u0623\u064a\u0646\u0645\u0627 \u0643\u0646\u062a\u0650 \u0641\u064a \u0627\u0644\u0639\u0627\u0644\u0645\u061f \u062e\u062f\u0645\u0629 \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0627\u0644\u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0627\u0644\u0622\u0645\u0646\u0629 \u0644\u062f\u064a\u0646\u0627 \u062a\u062c\u0644\u0628 \u062e\u0628\u0631\u0629 QM Glow Center \u0627\u0644\u0633\u0631\u064a\u0631\u064a\u0629 \u0625\u0644\u064a\u0643\u0650 \u0645\u0628\u0627\u0634\u0631\u0629. \u0627\u062d\u0635\u0644\u064a \u0639\u0644\u0649 \u062a\u0642\u064a\u064a\u0645 \u0645\u062a\u062e\u0635\u0635 \u0643\u0627\u0645\u0644\u060c \u0648\u062e\u0637\u0629 \u0639\u0644\u0627\u062c\u064a\u0629 \u0645\u0643\u062a\u0648\u0628\u0629 \u0648\u0645\u062e\u0635\u0635\u0629\u060c \u0648\u062f\u0639\u0645 \u0645\u0633\u062a\u0645\u0631 \u2014 \u0645\u0646 \u0623\u064a \u0645\u0643\u0627\u0646.',
      'intl.s1title': '\u0627\u062d\u062c\u0632\u064a \u062c\u0644\u0633\u062a\u0643\u0650 \u0623\u0648\u0646\u0644\u0627\u064a\u0646',
      'intl.s1body': '\u0627\u062e\u062a\u0627\u0631\u064a \u062a\u0627\u0631\u064a\u062e\u0627\u064b \u0648\u0648\u0642\u062a\u0627\u064b \u064a\u0646\u0627\u0633\u0628 \u0645\u0646\u0637\u0642\u062a\u0643\u0650 \u0627\u0644\u0632\u0645\u0646\u064a\u0629',
      'intl.s2title': '\u062a\u0648\u0627\u0635\u0644\u064a \u0639\u0628\u0631 \u0645\u0643\u0627\u0644\u0645\u0629 \u0641\u064a\u062f\u064a\u0648 \u0622\u0645\u0646\u0629',
      'intl.s2body': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0645\u062a\u062e\u0635\u0635\u0629 \u0644\u0645\u062f\u0629 \u0664\u0665 \u062f\u0642\u064a\u0642\u0629 \u0645\u0639 \u062a\u0642\u064a\u064a\u0645 \u0633\u0631\u064a\u0631\u064a',
      'intl.s3title': '\u0627\u0633\u062a\u0644\u0645\u064a \u062e\u0637\u062a\u0643\u0650 \u0627\u0644\u0645\u062e\u0635\u0635\u0629',
      'intl.s3body': '\u0628\u0631\u0648\u062a\u0648\u0643\u0648\u0644 \u0645\u0643\u062a\u0648\u0628 \u0645\u0641\u0635\u0644 \u0645\u0639 \u062a\u0648\u0635\u064a\u0627\u062a \u0627\u0644\u0639\u0644\u0627\u062c \u0648\u0627\u0644\u0639\u0646\u0627\u064a\u0629 \u0627\u0644\u0645\u0646\u0632\u0644\u064a\u0629',
      'intl.cta': '\u0627\u062d\u062c\u0632\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646',
      'intl.worldwide': '\u062d\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645',

      'contact.eyebrow': '\u062a\u0648\u0627\u0635\u0644\u064a \u0645\u0639\u0646\u0627',
      'contact.heading': '\u0627\u062d\u062c\u0632\u064a <em>\u0627\u0633\u062a\u0634\u0627\u0631\u062a\u0643\u0650</em>',
      'contact.body': '\u0633\u0648\u0627\u0621 \u0643\u0646\u062a\u0650 \u062a\u062d\u062c\u0632\u064a\u0646 \u0634\u062e\u0635\u064a\u0627\u064b \u0623\u0648 \u0623\u0648\u0646\u0644\u0627\u064a\u0646\u060c \u0627\u0644\u062e\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0647\u064a \u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0645\u062a\u062e\u0635\u0635\u0629. \u0623\u0643\u0645\u0644\u064a \u0627\u0644\u0646\u0645\u0648\u0630\u062c \u0648\u0633\u0646\u0624\u0643\u062f \u0645\u0648\u0639\u062f\u0643\u0650 \u062e\u0644\u0627\u0644 \u0662\u0664 \u0633\u0627\u0639\u0629.',
      'contact.loc': '\u0627\u0644\u0645\u0648\u0642\u0639',
      'contact.locVal': '\u0645\u0631\u0643\u0632 QM Glow\u060c \u0644\u0646\u062f\u0646\u060c \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062a\u062d\u062f\u0629',
      'contact.phone': '\u0627\u0644\u0647\u0627\u062a\u0641 \u0648\u0648\u0627\u062a\u0633\u0622\u0628',
      'contact.email': '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      'contact.hours': '\u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0639\u0645\u0644',
      'contact.hoursVal': '\u0627\u0644\u0627\u062b\u0646\u064a\u0646 \u2013 \u0627\u0644\u0633\u0628\u062a: \u0669:\u0660\u0660 \u0635 \u2013 \u0667:\u0660\u0660 \u0645',

      'form.name': '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 *',
      'form.namePh': '\u0627\u0633\u0645\u0643\u0650 \u0627\u0644\u0643\u0627\u0645\u0644',
      'form.phone': '\u0627\u0644\u0647\u0627\u062a\u0641 / \u0648\u0627\u062a\u0633\u0622\u0628 *',
      'form.email': '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a *',
      'form.emailPh': '\u0628\u0631\u064a\u062f\u0643\u0650@\u0645\u062b\u0627\u0644.com',
      'form.country': '\u0627\u0644\u062f\u0648\u0644\u0629',
      'form.countryPh': '\u062f\u0648\u0644\u062a\u0643\u0650',
      'form.type': '\u0646\u0648\u0639 \u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0629 *',
      'form.typeDefault': '\u0627\u062e\u062a\u0627\u0631\u064a \u0627\u0644\u0646\u0648\u0639',
      'form.typeIn': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0634\u062e\u0635\u064a\u0629 \u0641\u064a \u0627\u0644\u0639\u064a\u0627\u062f\u0629',
      'form.typeOnline': '\u0627\u0633\u062a\u0634\u0627\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 (\u0641\u064a\u062f\u064a\u0648)',
      'form.date': '\u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0645\u0641\u0636\u0644',
      'form.interest': '\u0627\u0647\u062a\u0645\u0627\u0645 \u0627\u0644\u0639\u0644\u0627\u062c',
      'form.interestDefault': '\u0645\u0627 \u0627\u0644\u0630\u064a \u064a\u0642\u0644\u0642\u0643\u0650 \u0623\u0643\u062b\u0631\u061f',
      'form.skin': '\u0627\u0644\u0628\u0634\u0631\u0629',
      'form.hair': '\u0627\u0644\u0634\u0639\u0631',
      'form.i1': '\u062d\u0628 \u0627\u0644\u0634\u0628\u0627\u0628 \u0648\u0627\u0644\u062a\u0635\u0628\u063a\u0627\u062a',
      'form.i2': '\u062a\u062c\u062f\u064a\u062f \u0627\u0644\u0628\u0634\u0631\u0629',
      'form.i3': '\u0645\u0643\u0627\u0641\u062d\u0629 \u0627\u0644\u0634\u064a\u062e\u0648\u062e\u0629',
      'form.i4': '\u0639\u0644\u0627\u062c\u0627\u062a \u0627\u0644\u0644\u064a\u0632\u0631',
      'form.i5': '\u0627\u0644\u062a\u0642\u0634\u064a\u0631 \u0627\u0644\u0643\u064a\u0645\u064a\u0627\u0626\u064a',
      'form.i6': '\u0627\u0644\u062a\u0631\u0637\u064a\u0628 \u0648\u0627\u0644\u0625\u0634\u0631\u0627\u0642',
      'form.i7': '\u062a\u0633\u0627\u0642\u0637 \u0627\u0644\u0634\u0639\u0631 \u0648\u062a\u0631\u0642\u0642\u0647',
      'form.i8': '\u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0634\u0639\u0631 \u0628\u0627\u0644\u0628\u0644\u0627\u0632\u0645\u0627 PRP',
      'form.i9': '\u0645\u0634\u0627\u0643\u0644 \u0641\u0631\u0648\u0629 \u0627\u0644\u0631\u0623\u0633',
      'form.i10': '\u0628\u0631\u0646\u0627\u0645\u062c \u0646\u0645\u0648 \u0627\u0644\u0634\u0639\u0631',
      'form.i11': '\u063a\u064a\u0631 \u0645\u062a\u0623\u0643\u062f\u0629 \u2014 \u0623\u062d\u062a\u0627\u062c \u062a\u0648\u062c\u064a\u0647\u0627\u064b',
      'form.concern': '\u0623\u062e\u0628\u0631\u064a\u0646\u0627 \u0639\u0646 \u0645\u0634\u0643\u0644\u062a\u0643\u0650',
      'form.concernPh': '\u0635\u0641\u064a \u0628\u0627\u062e\u062a\u0635\u0627\u0631 \u0645\u0634\u0643\u0644\u0629 \u0628\u0634\u0631\u062a\u0643\u0650 \u0623\u0648 \u0634\u0639\u0631\u0643 \u0648\u0623\u0647\u062f\u0627\u0641\u0643\u0650...',
      'form.submit': '\u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0627\u0644\u062d\u062c\u0632',
      'form.success': '\u0634\u0643\u0631\u0627\u064b! \u0633\u0646\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0643\u0650 \u062e\u0644\u0627\u0644 \u0662\u0664 \u0633\u0627\u0639\u0629.',
      'form.error': '\u064a\u0631\u062c\u0649 \u0645\u0644\u0621 \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0644 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629.',
      'form.sending': '\u062c\u0627\u0631\u064d \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026',

      'footer.body': '\u0639\u0644\u0627\u062c\u0627\u062a \u062a\u062c\u0645\u064a\u0644\u064a\u0629 \u0645\u062a\u0642\u062f\u0645\u0629 \u0644\u0644\u0628\u0634\u0631\u0629 \u0648\u0627\u0644\u0634\u0639\u0631\u060c \u062a\u064f\u0642\u062f\u0645 \u0645\u0646 \u0645\u062a\u062e\u0635\u0635\u0629 \u0645\u0639\u062a\u0645\u062f\u0629. \u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a \u0641\u064a \u0627\u0644\u0639\u064a\u0627\u062f\u0629 \u0648\u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u062d\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645.',
      'footer.h1': '\u0627\u0644\u0639\u0644\u0627\u062c\u0627\u062a',
      'footer.h2': '\u0627\u0644\u0645\u0631\u0643\u0632',
      'footer.bookNow': '\u0627\u062d\u062c\u0632\u064a \u0627\u0644\u0622\u0646',
      'footer.loc': '\u0644\u0646\u062f\u0646\u060c \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062a\u062d\u062f\u0629',
      'footer.hours': '\u0627\u0644\u0627\u062b\u0646\u064a\u0646\u2013\u0627\u0644\u0633\u0628\u062a: \u0669 \u0635 \u2013 \u0667 \u0645',
      'footer.copy': '\u00a9 \u0662\u0660\u0662\u0666 QM Glow Center. \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629.',
      'footer.privacy': '\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629',
      'footer.terms': '\u0634\u0631\u0648\u0637 \u0627\u0644\u062e\u062f\u0645\u0629',

      'wa.label': '\u062a\u0648\u0627\u0635\u0644\u064a \u0645\u0639\u0646\u0627'
    }
  };

  /* ============================================================
     LANGUAGE TOGGLE
     ============================================================ */
  var currentLang = localStorage.getItem('qmLang') || 'en';

  function applyLang(lang) {
    var t = translations[lang];
    var html = document.documentElement;

    html.lang = lang;
    html.dir  = lang === 'ar' ? 'rtl' : 'ltr';

    /* Plain text nodes */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    /* HTML nodes (headings with <em> / <br>) */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    /* Input / textarea placeholders */
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      if (t[key] !== undefined) el.placeholder = t[key];
    });

    /* Optgroup labels */
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-label');
      if (t[key] !== undefined) el.label = t[key];
    });

    /* Toggle button label */
    var btn = document.getElementById('langToggle');
    if (btn) btn.textContent = lang === 'ar' ? 'EN' : '\u0639\u0631\u0628\u064a';

    currentLang = lang;
    localStorage.setItem('qmLang', lang);
  }

  /* Exposed globally so onclick= in HTML works */
  window.toggleLang = function () {
    applyLang(currentLang === 'en' ? 'ar' : 'en');
  };

  /* ── Navbar scroll ─────────────────────────────────────── */
  var nav = document.getElementById('mainNav');

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
    syncActiveLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Active nav link ───────────────────────────────────── */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function syncActiveLink() {
    var scrollY = window.scrollY + 120;
    sections.forEach(function (sec) {
      var top    = sec.offsetTop;
      var bottom = top + sec.offsetHeight;
      var id     = sec.getAttribute('id');
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) link.classList.add('active');
        });
      }
    });
  }

  /* ── Scroll-triggered animations ──────────────────────── */
  var animEls = document.querySelectorAll('[data-animate]');

  var animObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var delay = parseFloat(entry.target.style.animationDelay) || 0;
      setTimeout(function () {
        entry.target.classList.add('visible');
      }, delay * 1000);
      animObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  animEls.forEach(function (el) { animObserver.observe(el); });

  document.querySelectorAll('.hero-section [data-animate]').forEach(function (el) {
    var delay = parseFloat(el.style.animationDelay) || 0;
    setTimeout(function () { el.classList.add('visible'); }, delay * 1000 + 120);
  });

  /* ── Smooth anchor scroll ──────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var offset = nav ? nav.offsetHeight + 12 : 80;
      var top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
      var navMenu = document.getElementById('navMenu');
      if (navMenu && navMenu.classList.contains('show')) {
        var instance = bootstrap.Collapse.getInstance(navMenu);
        if (instance) instance.hide();
      }
    });
  });

  /* ── Treatment tabs ────────────────────────────────────── */
  var tabs   = document.querySelectorAll('.treat-tab');
  var panels = document.querySelectorAll('.treatment-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = this.getAttribute('data-target');
      tabs.forEach(function (t)   { t.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      this.classList.add('active');
      var panel = document.getElementById(target);
      if (panel) {
        panel.classList.add('active');
        panel.querySelectorAll('[data-animate]').forEach(function (el) {
          el.classList.remove('visible');
          setTimeout(function () {
            var delay = parseFloat(el.style.animationDelay) || 0;
            setTimeout(function () { el.classList.add('visible'); }, delay * 1000);
          }, 30);
        });
      }
    });
  });

  /* ── Booking form ──────────────────────────────────────── */
  var form      = document.getElementById('bookingForm');
  var submitBtn = document.getElementById('submitBtn');
  var formMsg   = document.getElementById('formMsg');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var required = form.querySelectorAll('[required]');
      var valid    = true;
      required.forEach(function (field) {
        if (!field.value.trim()) valid = false;
      });
      if (!valid) {
        showFormMsg(translations[currentLang]['form.error'] || 'Please fill in all required fields.', 'error');
        return;
      }
      submitBtn.disabled    = true;
      submitBtn.textContent = translations[currentLang]['form.sending'] || 'Sending\u2026';
      setTimeout(function () {
        submitBtn.disabled    = false;
        submitBtn.textContent = translations[currentLang]['form.submit'];
        form.reset();
        showFormMsg(translations[currentLang]['form.success'], 'success');
      }, 1500);
    });
  }

  function showFormMsg(text, type) {
    if (!formMsg) return;
    formMsg.className   = type === 'success' ? 'form-msg-success' : 'form-msg-error';
    formMsg.textContent = text;
    formMsg.style.display = 'block';
    setTimeout(function () { formMsg.style.display = 'none'; }, 7000);
  }

  /* ── Subtle parallax on hero gradient ─────────────────── */
  var heroBg = document.querySelector('.hero-gradient-bg');
  if (heroBg) {
    window.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth  - 0.5) * 18;
      var y = (e.clientY / window.innerHeight - 0.5) * 12;
      heroBg.style.transform = 'translate(' + x + 'px, ' + y + 'px) scale(1.04)';
    }, { passive: true });
  }

  /* ── Init: apply saved / default language ──────────────── */
  applyLang(currentLang);

})();
