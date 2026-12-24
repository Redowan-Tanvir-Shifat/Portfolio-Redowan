import { useState } from 'react';
import { ArrowUpRight, Check, Send } from 'lucide-react';

export default function Footer({ basics }) {
  const currentYear = new Date().getFullYear();
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.honey) return; // Honeypot spam check

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(basics.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            _subject: `Portfolio Inquiry from ${form.name.trim()}`,
            _replyto: form.email.trim(),
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      const data = await response.json();
      if (data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '', honey: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message && err.message !== 'Submission failed'
          ? err.message
          : 'Could not send message right now. Please try emailing directly.'
      );
    }
  };

  const quickLinks = (basics.links || []).filter(
    (l) => l.url && l.label.toLowerCase() !== 'email'
  );

  return (
    <footer className="w-full bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Info & Links */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
                Get In Touch
              </p>
              <h2 className="text-lg font-semibold text-gray-900 mt-1">
                Send a Direct Message
              </h2>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Open to ML/AI engineering roles, internships, research collaborations, or questions about my work. Send a note here and it will arrive directly in my Gmail inbox.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                >
                  {link.label}
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                </a>
              ))}
              {basics.cvUrl && (
                <a
                  href={basics.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4"
                >
                  CV
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Compact Message Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Honeypot field for spam bots */}
              <input
                type="text"
                name="_honey"
                value={form.honey}
                onChange={(e) => setForm({ ...form, honey: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-700 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-700 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-700 transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-gray-700 border border-gray-700 px-4 py-2 rounded-sm hover:bg-gray-600 hover:border-gray-600 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-gray-200" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'success' && (
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-gray-800 font-medium">
                    <Check className="w-4 h-4 text-gray-700" />
                    Message sent to {basics.email}
                  </span>
                )}

                {status === 'error' && (
                  <span className="text-[13px] text-gray-700">
                    {errorMsg}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-gray-500">
          <span>
            © {currentYear} {basics.name}
          </span>
          <span>{basics.location}</span>
        </div>
      </div>
    </footer>
  );
}

