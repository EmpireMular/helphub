'use client';
import React, { useEffect } from 'react';
import AOS from "aos";
import 'aos/dist/aos.css';
import Image from 'next/image';





const Contact = () => {

  useEffect(() => {
    const iniAOS = async() => {
      await import('aos');
      AOS.init({
        duration:1000,
        easing:'ease',
        anchorPlacement:'top-bottom',
      });
    };

    iniAOS();
  },[])



  const [form, setForm] = React.useState({
    first_name: '',
    last_name: '',
    email: '',
    company_name: '',
    company_size: '',
    help: '',
    info: '',
  });
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState<string|null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Your message has been sent successfully!');
        setForm({
          first_name: '',
          last_name: '',
          email: '',
          company_name: '',
          company_size: '',
          help: '',
          info: '',
        });
      } else {
        setMessage('Failed to send message. Please try again.');
      }
    } catch {
      setMessage('Failed to send message. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-rose-950 flex items-center justify-center py-25 px-4">
      <div className="w-full max-w-4xl bg-[#ebcdd2] rounded-xl shadow-lg grid grid-cols-1 xl:grid-cols-2 overflow-hidden">
        {/* Left Side: Info & Illustration */}
        <div className="p-8 flex flex-col justify-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-300">Contact Us</h2>
          <p className="mb-6 text-gray-800">We'd love to hear from you! Fill out the form and our team will get back to you as soon as possible.</p>
          <ul className="mb-8 text-sm text-gray-800">
            <li>Email: udoyebismack73@gmail.com</li>
            <li>Phone: +234 000 0000</li>
            <li>Address: Lagos, Nigeria</li>
          </ul>
          <Image src="/images/i.webp" alt="Contact" width={400} height={400} className="rounded-lg shadow-xl" />
        </div>
        {/* Right Side: Form */}
        <form className="bg-rose-950 p-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="first_name" value={form.first_name} onChange={handleChange} required placeholder="First Name" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
            <input name="last_name" value={form.last_name} onChange={handleChange} required placeholder="Last Name" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
          </div>
          <input name="email" value={form.email} onChange={handleChange} required type="email" placeholder="Work Email" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
          <input name="company_name" value={form.company_name} onChange={handleChange} placeholder="Company Name" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
          <input name="company_size" value={form.company_size} onChange={handleChange} placeholder="Company Size" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
          <select name="help" value={form.help} onChange={handleChange} required className="px-4 py-2 rounded bg-blue-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-300">
            <option value="">How can we help?</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App">Mobile App</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Consulting">Consulting</option>
            <option value="Other">Other</option>
          </select>
          <textarea name="info" value={form.info} onChange={handleChange} rows={4} placeholder="Additional Information" className="px-4 py-2 rounded bg-[#ebcdd2] text-blue-900 focus:outline-none focus:ring-2 focus:ring-yellow-300" />
          <button type="submit" disabled={loading} className="mt-2 px-6 py-3 bg-yellow-300 text-blue-950 font-bold rounded hover:bg-yellow-400 transition-all">
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          {message && <div className="mt-2 text-center text-white font-semibold">{message}</div>}
        </form>
      </div>
    </div>
  );
};

export default Contact;


