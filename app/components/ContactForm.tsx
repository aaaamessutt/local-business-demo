'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newErrors: Record<string, string> = {};

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name || name.trim().length < 2) {
      newErrors.name = 'Please enter your full name';
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!message || message.trim().length < 10) {
      newErrors.message = 'Please provide more details (at least 10 characters)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setFormSubmitted(true);

    setTimeout(() => {
      window.location.href = `mailto:contact@familydentalclinic.com?subject=New Appointment Request&body=Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${formData.get('phone')}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    }, 1500);
  };

  if (formSubmitted) {
    return (
      <div className="mt-10 rounded-lg bg-green-50 border border-green-200 p-8 text-center">
        <svg
          className="mx-auto h-12 w-12 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="mt-4 text-xl font-semibold text-gray-900">Thank you for reaching out!</h3>
        <p className="mt-2 text-gray-600">
          Your default email client will open shortly. Please send the pre-filled email to complete your request.
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="mt-6 text-center text-sm text-gray-600">
        We respond within 24 hours. Your information is secure and never shared.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className={`mt-2 block w-full rounded-lg border ${
              errors.name ? 'border-red-300' : 'border-gray-300'
            } px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="John Smith"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className={`mt-2 block w-full rounded-lg border ${
              errors.email ? 'border-red-300' : 'border-gray-300'
            } px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            className="mt-2 block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="(416) 555-0123"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            name="message"
            id="message"
            rows={4}
            className={`mt-2 block w-full rounded-lg border ${
              errors.message ? 'border-red-300' : 'border-gray-300'
            } px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder="Tell us about your dental needs or preferred appointment time..."
          />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Send Message
        </button>

        <p className="text-center text-sm text-gray-500">
          Form is ready for production integration (API / Formspree / Resend).
        </p>
      </form>
    </>
  );
}
