import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function ContactPage() {
  const { config, addContactMessage, openServiceRequest, pushToast } = useSite();
  const { profile } = config;
  const visibleServices = config.services.filter((s) => s.visible);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [roleType, setRoleType] = useState('Cloud Engineer Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    pushToast('Email address copied.', 'success');
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    addContactMessage({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Independent / Direct',
      roleType,
      message: message.trim(),
    });
    setSubmitted(true);
    pushToast('Message recorded! You can also send a direct email copy below.', 'success');
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `${roleType} — ${name || 'Hiring Inquiry'}`
  )}&body=${encodeURIComponent(
    `Hi ${profile.fullName},\n\n${message}\n\nBest,\n${name}${company ? ` (${company})` : ''}`
  )}`;

  return (
    <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
          Contact · {profile.location}
        </p>
        <h1
          className="font-display font-bold tracking-tight text-balance"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3rem)',
            color: 'var(--ink-primary)',
          }}
        >
          Let&apos;s Talk Cloud Infrastructure
        </h1>
        <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {profile.availability}. Reach out for remote Cloud Engineering, DevOps, AWS
          infrastructure, or Terraform automation opportunities.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Direct Channels */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="theme-card p-6 space-y-4">
            <h2
              className="font-display text-base font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Direct Channels
            </h2>

            <div className="space-y-3 text-sm">
              <div className="space-y-1">
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Email
                </p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono-code text-xs sm:text-sm hover:underline truncate"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="theme-btn-secondary inline-flex items-center gap-1 px-2.5 py-1 text-xs shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div
                className="pt-3 space-y-1"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  LinkedIn
                </p>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>linkedin.com/in/muhammad-sameer-rehman</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {profile.githubUrl && (
                <div
                  className="pt-3 space-y-1"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    GitHub
                  </p>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium hover:underline"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <span>{profile.githubUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}

              <div
                className="pt-3 space-y-1"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Location & Timezone
                </p>
                <p style={{ color: 'var(--ink-secondary)' }}>
                  {profile.location} · PKT (UTC+5)
                </p>
              </div>
            </div>
          </div>

          {visibleServices.length > 0 && (
            <div className="theme-card p-6 space-y-3">
              <h2
                className="font-display text-base font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Hiring for a Freelance Project?
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Use the structured Project Brief form to select a specific AWS, Terraform, IAM,
                or Docker service with your budget and timeline.
              </p>
              <button
                type="button"
                onClick={() => openServiceRequest()}
                className="theme-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                <span>Open Service Brief Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </aside>

        {/* Inquiry Form */}
        <section className="lg:col-span-7">
          <div className="theme-card p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  Inquiry Saved
                </p>
                <h2
                  className="font-display text-2xl font-bold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Thanks for reaching out, {name}.
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Your message has been logged. Because this site runs on static edge hosting,
                  you can also dispatch an instant email copy directly from your mail app.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <span>Send via Email Client</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setCompany('');
                      setMessage('');
                    }}
                    className="theme-btn-secondary px-4 py-2.5 text-sm font-medium cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Chen"
                      required
                      className="theme-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      required
                      className="theme-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Company / Team (optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Cloud"
                      className="theme-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-role"
                      className="block text-xs font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      Topic
                    </label>
                    <select
                      id="contact-role"
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                      className="theme-input w-full px-3.5 py-2.5 text-sm"
                    >
                      <option value="Cloud Engineer Role">Cloud Engineer Role</option>
                      <option value="DevOps / Infrastructure Role">DevOps / Infrastructure Role</option>
                      {visibleServices.map((svc) => (
                        <option key={svc.id} value={`Service: ${svc.title}`}>
                          Service: {svc.title}
                        </option>
                      ))}
                      <option value="General Networking">General Networking</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, infrastructure stack, or project timeline..."
                    required
                    className="theme-input w-full px-3.5 py-2.5 text-sm resize-y"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs hover:underline"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Or email {profile.email} directly
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
