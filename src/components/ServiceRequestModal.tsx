import { useEffect, useState } from 'react';
import { X, Send, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function ServiceRequestModal() {
  const {
    config,
    serviceRequestTitle,
    closeServiceRequest,
    addContactMessage,
    pushToast,
  } = useSite();

  const visibleServices = config.services.filter((s) => s.visible);

  const [selectedService, setSelectedService] = useState(
    serviceRequestTitle || 'Custom Cloud Engineering Project'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('$250 – $500');
  const [timeline, setTimeline] = useState('Within 1–2 weeks');
  const [scope, setScope] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (serviceRequestTitle) {
      setSelectedService(serviceRequestTitle);
      setSubmitted(false);
      setError('');
    }
  }, [serviceRequestTitle]);

  useEffect(() => {
    if (!serviceRequestTitle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeServiceRequest();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [serviceRequestTitle, closeServiceRequest]);

  if (!serviceRequestTitle) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !scope.trim()) {
      setError('Please enter your name, email address, and a brief project scope.');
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
      company: company.trim() || 'Direct Client',
      roleType: `Service: ${selectedService}`,
      budget,
      timeline,
      message: scope.trim(),
    });
    setSubmitted(true);
    pushToast('Project request submitted!', 'success');
  };

  const mailtoHref = `mailto:${config.profile.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(
    `Hi ${config.profile.fullName},\n\nService Requested: ${selectedService}\nEstimated Budget: ${budget}\nTarget Timeline: ${timeline}\nCompany: ${company || 'Direct Client'}\n\nProject Scope:\n${scope}\n\nBest regards,\n${name} (${email})`
  )}`;

  const handleClose = () => {
    closeServiceRequest();
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setScope('');
    setError('');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.68)', backdropFilter: 'blur(5px)' }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request a cloud engineering service"
    >
      <div
        className="theme-card w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start justify-between gap-4 pb-4"
          style={{ borderBottom: '1px solid var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              Client Work Request
            </p>
            <h2
              className="font-display text-2xl font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              Start a Project with {config.profile.brandWordmark}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close service request modal"
            className="p-1.5 cursor-pointer"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5 py-2">
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              Brief Received
            </p>
            <h3
              className="font-display text-xl font-bold"
              style={{ color: 'var(--ink-primary)' }}
            >
              Thanks, {name}. Your brief for &ldquo;{selectedService}&rdquo; is logged.
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Your inquiry has been saved to the portfolio inbox. Click below to also send an
              instant email copy directly to {config.profile.email}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                <span>Send Email Copy</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="theme-btn-secondary px-4 py-2.5 text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="req-service"
                className="block text-xs font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Service Needed
              </label>
              <select
                id="req-service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="theme-input w-full px-3.5 py-2.5 text-sm"
              >
                {visibleServices.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title} ({svc.startingPrice})
                  </option>
                ))}
                <option value="Custom Cloud Engineering Project">
                  Custom Cloud Engineering Project
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="req-name"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Your Name
                </label>
                <input
                  id="req-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Lee"
                  required
                  className="theme-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="req-email"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Email Address
                </label>
                <input
                  id="req-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@company.com"
                  required
                  className="theme-input w-full px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="req-company"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Company (optional)
                </label>
                <input
                  id="req-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Startup / Team"
                  className="theme-input w-full px-3 py-2 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="req-budget"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Budget Range
                </label>
                <select
                  id="req-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="theme-input w-full px-3 py-2 text-sm"
                >
                  <option value="Under $250">Under $250</option>
                  <option value="$250 – $500">$250 – $500</option>
                  <option value="$500 – $1,500">$500 – $1,500</option>
                  <option value="$1,500+">$1,500+</option>
                  <option value="Hourly / Ongoing">Hourly / Ongoing</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="req-timeline"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Target Timeline
                </label>
                <select
                  id="req-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="theme-input w-full px-3 py-2 text-sm"
                >
                  <option value="Urgent (This week)">Urgent (This week)</option>
                  <option value="Within 1–2 weeks">Within 1–2 weeks</option>
                  <option value="This month">This month</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req-scope"
                className="block text-xs font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Project Scope & Current Setup
              </label>
              <textarea
                id="req-scope"
                rows={4}
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                placeholder="Tell me about your AWS account, Terraform repo, Docker services, or infrastructure goals..."
                required
                className="theme-input w-full px-3.5 py-2.5 text-sm resize-y"
              />
            </div>

            {error && (
              <p className="text-xs font-medium" style={{ color: 'var(--danger)' }}>
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="theme-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Work Request</span>
              </button>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Typical response within 24 hours
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
