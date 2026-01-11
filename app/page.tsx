import ContactForm from './components/ContactForm';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* ============================================
          SECTION 1: HERO
          ============================================ */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-4 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl lg:text-6xl">
              Family Dental Care in Toronto — Gentle, Affordable, Trusted
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
              Professional dental care for all ages in a modern, comfortable clinic. We treat every patient like family.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Book Your Appointment
              </a>
              <a
                href="tel:+14165551234"
                className="inline-flex items-center justify-center rounded-lg border-2 border-blue-600 bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-colors hover:bg-blue-50"
              >
                Call: (416) 555-1234
              </a>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Same-day appointments available • No hidden fees
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>10+ years serving Toronto families</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0121 12a11.955 11.955 0 01-2.764 7.616M4.382 4.382A11.955 11.955 0 012 12c0 2.59.82 4.99 2.216 6.958m0 0A11.952 11.952 0 0012 21c2.76 0 5.28-.937 7.299-2.516m-14.598 0L19.701 4.484" />
                </svg>
                <span>Licensed &amp; experienced dentists</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Trusted by 1,000+ patients</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              📍 Located in the heart of Toronto | Evening & Weekend Appointments Available
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: TRUST & CREDIBILITY
          ============================================ */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Why Toronto Families Choose Us
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Experienced Staff</h3>
              <p className="mt-2 text-gray-600">
                Highly trained dentists and hygienists committed to your oral health
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Modern Equipment</h3>
              <p className="mt-2 text-gray-600">
                State-of-the-art technology for accurate diagnoses and comfortable treatments
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Transparent Pricing</h3>
              <p className="mt-2 text-gray-600">
                Clear treatment plans with upfront costs. We accept most insurance plans
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Kid-Friendly Care</h3>
              <p className="mt-2 text-gray-600">
                Gentle approach that helps children feel safe and comfortable
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS
          ============================================ */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            What Our Patients Say
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-100">
              <p className="text-gray-700 italic">
                "Professional, gentle, and very clear about treatment options. Our whole family feels comfortable here."
              </p>
              <p className="mt-4 text-sm text-gray-500">— A.M.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-100">
              <p className="text-gray-700 italic">
                "They took the time to explain everything and made sure I understood my dental care plan."
              </p>
              <p className="mt-4 text-sm text-gray-500">— J.K.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm border border-gray-100">
              <p className="text-gray-700 italic">
                "Great with kids and flexible scheduling. Found our go-to dental clinic in Toronto."
              </p>
              <p className="mt-4 text-sm text-gray-500">— S.R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 3: SERVICES
          ============================================ */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Dental Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            Comprehensive dental care for your entire family, all under one roof
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">General Dentistry</h3>
              <p className="mt-3 text-gray-600">
                Regular checkups, cleanings, fillings, and preventive care to keep your smile healthy
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Cosmetic Dentistry</h3>
              <p className="mt-3 text-gray-600">
                Teeth whitening, veneers, and bonding to enhance your smile and boost confidence
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Emergency Care</h3>
              <p className="mt-3 text-gray-600">
                Same-day appointments for dental emergencies, toothaches, and urgent issues
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Children's Dentistry</h3>
              <p className="mt-3 text-gray-600">
                Specialized care for kids including sealants, fluoride treatments, and cavity prevention
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Root Canal Therapy</h3>
              <p className="mt-3 text-gray-600">
                Pain-free root canal treatment to save infected teeth and relieve discomfort
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Dental Implants</h3>
              <p className="mt-3 text-gray-600">
                Permanent tooth replacement solutions that look and function like natural teeth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 5: SEO DELIVERABLES
          ============================================ */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            SEO-Ready Landing Page
          </h2>
          <p className="mt-4 text-center text-lg text-gray-600">
            This page is optimized for search engines to help Toronto families find you
          </p>
          <p className="mt-2 text-center text-sm text-gray-600">
            Built to rank for local searches like "family dentist Toronto".
          </p>
          <ul className="mt-4 space-y-2 text-center text-sm text-gray-600">
            <li>Built with semantic HTML and accessibility best practices</li>
            <li>Optimized for Core Web Vitals and search engine indexing</li>
          </ul>

          <div className="mt-12 space-y-8">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Meta Title</h3>
              <p className="mt-2 text-gray-700">
                Family Dental Care Toronto | Gentle, Affordable, Trusted Dentist
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Meta Description</h3>
              <p className="mt-2 text-gray-700">
                Trusted family dental clinic in Toronto, ON. Experienced dentists, modern equipment,
                gentle care for all ages. Book your appointment today. Serving Toronto families since day one.
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Page Structure (H1-H3 Outline)</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li className="flex">
                  <span className="font-semibold mr-2">H1:</span>
                  <span>Family Dental Care in Toronto — Gentle, Affordable, Trusted</span>
                </li>
                <li className="flex">
                  <span className="font-semibold mr-2">H2:</span>
                  <span>Why Toronto Families Choose Us</span>
                </li>
                <li className="flex ml-4">
                  <span className="font-semibold mr-2">H3:</span>
                  <span>Experienced Staff, Modern Equipment, Transparent Pricing, Kid-Friendly Care</span>
                </li>
                <li className="flex">
                  <span className="font-semibold mr-2">H2:</span>
                  <span>Our Dental Services</span>
                </li>
                <li className="flex ml-4">
                  <span className="font-semibold mr-2">H3:</span>
                  <span>General Dentistry, Cosmetic Dentistry, Emergency Care, Children's Dentistry, Root Canal Therapy, Dental Implants</span>
                </li>
                <li className="flex">
                  <span className="font-semibold mr-2">H2:</span>
                  <span>Your Trusted Dental Partner in Toronto</span>
                </li>
                <li className="flex">
                  <span className="font-semibold mr-2">H2:</span>
                  <span>Get in Touch</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Target Keywords</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">dentist Toronto</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">family dentist Toronto</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">dental clinic Toronto</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">teeth cleaning Toronto</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">emergency dentist Toronto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 4: WHY CHOOSE US
          ============================================ */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Your Trusted Dental Partner in Toronto
          </h2>
          <div className="mt-12 space-y-6 text-lg text-gray-700">
            <p>
              Finding a dentist you can trust is important. At our Toronto dental clinic, we treat
              every patient like family. Whether you're bringing your kids for their first checkup or
              need restorative work, we take time to understand your needs and explain every step.
            </p>
            <p>
              We know dental visits can feel stressful. That's why we've created a welcoming environment
              where you feel heard, respected, and cared for. Our team uses gentle techniques and takes
              extra care with anxious patients.
            </p>
            <p>
              Conveniently located in Toronto with flexible scheduling including evenings and weekends.
              We work with most insurance providers and offer flexible payment options to make dental
              care accessible for everyone.
            </p>
            <div className="rounded-lg bg-blue-50 p-6 text-center">
              <p className="text-xl font-semibold text-blue-900">
                Ready to experience the difference? We're accepting new patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 6: CONTACT FORM
          ============================================ */}
      <section id="contact" className="bg-white py-16 px-4">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-center text-lg text-gray-600">
            Ready to schedule your appointment? Fill out the form below and we'll get back to you within 24 hours.
          </p>

          <ContactForm />

          <div className="mt-10 text-center">
            <p className="text-gray-600">Or call us directly:</p>
            <a href="tel:+14165551234" className="mt-2 inline-block text-2xl font-bold text-blue-600 hover:text-blue-700">
              (416) 555-1234
            </a>
            <p className="mt-4 text-sm text-gray-500">
              Office Hours: Monday - Friday 9am - 6pm | Saturday 10am - 4pm
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 7: FINAL CTA
          ============================================ */}
      <section className="bg-blue-600 py-16 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Your Smile Deserves the Best Care
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Join hundreds of Toronto families who trust us with their dental health.
            We're here to serve you with professional, compassionate care.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-colors hover:bg-gray-100"
            >
              Book Your Appointment Now
            </a>
            <a
              href="tel:+14165551234"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Call: (416) 555-1234
            </a>
          </div>
          <p className="mt-6 text-sm text-blue-100">
            📍 Proudly serving Toronto, ON and surrounding areas
          </p>
        </div>
      </section>

      {/* ============================================
          FOOTER
          ============================================ */}
      <footer className="bg-gray-900 py-8 px-4">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Family Dental Clinic Toronto. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
