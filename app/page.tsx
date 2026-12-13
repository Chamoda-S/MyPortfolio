'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { Menu, X, ExternalLink, Github, Linkedin, Mail, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Snowfall } from '@/components/snowfall';
import { portfolioConfig } from '@/lib/portfolio-config';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { personal, contact, projects, skills, experience } = portfolioConfig;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const [isThemeMounted, setIsThemeMounted] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    setIsThemeMounted(true);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setSubmitStatus('error');
        setSubmitError(data.error || 'Something went wrong. Please try again.');
      } else {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitError('Unable to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const getCompanyInitials = (companyName: string) => {
    return companyName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="portfolio-page relative isolate min-h-screen text-foreground">
      <Snowfall />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
          {/* Logo */}
          <div className="w-10 h-10 relative">
            <Image
              src="/monogram.jpg"
              alt="Monogram logo"
              width={40}
              height={40}
              className="seasonal-monogram object-contain transition duration-200 dark:invert"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {[
                { label: 'About', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Skills', id: 'skills' },
                { label: 'Experience', id: 'experience' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  suppressHydrationWarning
                  className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            {isThemeMounted && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="rounded-full border border-border/60 bg-background/60 hover:bg-secondary/70 backdrop-blur-sm"
                aria-label="Toggle dark mode"
                title="Dark mode"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                <Moon className={theme === 'dark' ? 'text-white' : 'text-black'} />
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              suppressHydrationWarning
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="flex flex-col gap-4 px-6 py-4">
              {[
                { label: 'About', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Skills', id: 'skills' },
                { label: 'Experience', id: 'experience' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  suppressHydrationWarning
                  className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity text-left"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-16 sm:pb-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p
                className="text-sm uppercase tracking-widest font-medium"
                style={{ color: 'var(--accent-burgundy)' }}
              >
                  Welcome to my portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold leading-tight tracking-tight text-balance">
                {personal.name}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                {personal.tagline}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button
                onClick={() => scrollToSection('contact')}
                suppressHydrationWarning
                className="px-6 sm:px-8 py-3 text-sm sm:text-base text-primary-foreground font-medium hover:opacity-90 transition-opacity w-full sm:w-auto text-center"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                Get in Touch
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                suppressHydrationWarning
                className="px-6 sm:px-8 py-3 text-sm sm:text-base border hover:opacity-70 transition-opacity w-full sm:w-auto text-center"
                style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
              >
                View Work
              </button>
            </div>
          </div>

          {/* Right Image Placeholder */}
          <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary order-first md:order-last">
            <div className="w-full h-full flex items-center justify-center">
              <Image
                src="/chamodaSuraweera.jpeg"
                alt="Chamoda Suraweera portrait"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <p
              className="text-sm uppercase tracking-widest font-medium mb-4"
              style={{ color: 'var(--accent-burgundy)' }}
            >
              About
            </p>
            <h2 className="text-3xl font-serif font-bold">A Bit About Me</h2>
          </div>
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {personal.description}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {personal.bio}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond coursework, I contribute to public knowledge through long-form writing on{' '}
              <a
                href={contact.medium}
                className="font-medium hover:opacity-70 transition-opacity"
                style={{ color: 'var(--accent-burgundy)' }}
              >
                Medium
              </a>
              {' '}and research-based editorial work on{' '}
              <a
                href={contact.wikipedia}
                className="font-medium hover:opacity-70 transition-opacity"
                style={{ color: 'var(--accent-burgundy)' }}
              >
                Wikipedia
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <div>
            <p
              className="text-sm uppercase tracking-widest font-medium mb-4"
              style={{ color: 'var(--accent-burgundy)' }}
            >
              Featured Work
            </p>
            <h2 className="text-3xl font-serif font-bold">Selected Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {(showAllProjects ? projects : projects.slice(0, 4)).map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary mb-6 group-hover:opacity-80 transition-opacity">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-serif font-bold">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                <a
                  href={project.githubUrl}
                  className="inline-block px-6 py-2 border border-border hover:opacity-70 transition-opacity text-sm font-medium mt-4"
                  style={{ color: 'var(--accent-burgundy)', borderColor: 'var(--accent-burgundy)' }}
                >
                  GitHub Repo
                </a>
                <p className="text-xs text-muted-foreground mt-2">{project.skills.join(', ')}</p>
              </div>
            </div>
          ))}
        </div>

        {projects.length > 4 && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="inline-block px-10 py-2 border border-border hover:opacity-70 transition-opacity text-xs font-medium tracking-[0.25em] uppercase rounded-full cursor-pointer"
              style={{ color: 'var(--accent-burgundy)', borderColor: 'var(--accent-burgundy)' }}
              suppressHydrationWarning
            >
              {showAllProjects ? 'Show Less' : 'Show More'}
            </button>
          </div>
        )}
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <div>
            <p
              className="text-sm uppercase tracking-widest font-medium mb-4"
              style={{ color: 'var(--accent-burgundy)' }}
            >
              Skills
            </p>
            <h2 className="text-3xl font-serif font-bold">Technical Expertise</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Skill Category 1 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wide">Frontend</h3>
            <ul className="space-y-3">
              {skills.frontend.map((skill) => (
                <li key={skill} className="text-muted-foreground flex items-center gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-burgundy)' }}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Skill Category 2 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wide">Backend</h3>
            <ul className="space-y-3">
              {skills.backend.map((skill) => (
                <li key={skill} className="text-muted-foreground flex items-center gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-burgundy)' }}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Skill Category 3 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wide">Design & Other</h3>
            <ul className="space-y-3">
              {skills.design.map((skill) => (
                <li key={skill} className="text-muted-foreground flex items-center gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-burgundy)' }}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <div>
            <p
              className="text-sm uppercase tracking-widest font-medium mb-4"
              style={{ color: 'var(--accent-burgundy)' }}
            >
              Career
            </p>
            <h2 className="text-3xl font-serif font-bold">Experience</h2>
          </div>
        </div>

        <div className="space-y-14">
          {experience.map((company) => (
            <div key={company.company} className="grid md:grid-cols-3 gap-6 md:gap-8">
              {/* Company header (logo + name) */}
              <div className="flex items-start gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border bg-secondary flex items-center justify-center shrink-0">
                  {company.logo ? (
                    <Image
                      src={company.logo}
                      alt={`${company.company} logo`}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-xs font-semibold tracking-[0.22em] text-muted-foreground">
                      {getCompanyInitials(company.company)}
                    </span>
                  )}
                </div>
                <div className="pt-0.5">
                  <p className="font-bold text-lg leading-tight">{company.company}</p>
                  <p className="text-sm text-muted-foreground mt-1">{company.location}</p>
                </div>
              </div>

              {/* Roles (nested under the same company, LinkedIn-style) */}
              <div className="md:col-span-2">
                <div className="space-y-10">
                  {company.roles.map((role) => (
                    <div key={`${role.title}-${role.period}`} className="relative pl-6">
                      <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />
                      <p className="text-sm uppercase tracking-wider text-muted-foreground">{role.period}</p>
                      <p className="font-bold text-lg mt-2">{role.title}</p>
                      <p className="text-muted-foreground leading-relaxed mt-3">{role.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <div>
            <p
              className="text-sm uppercase tracking-widest font-medium mb-4"
              style={{ color: 'var(--accent-burgundy)' }}
            >
              Get In Touch
            </p>
            <h2 className="text-3xl font-serif font-bold">Let's Connect</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-6 order-last md:order-first">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always interested in discussing new projects, innovative ideas, or just connecting 
              with like-minded professionals. Feel free to reach out!
            </p>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 text-lg font-medium hover:opacity-70 transition-opacity"
              >
                <Mail size={20} style={{ color: 'var(--accent-burgundy)' }} />
                {contact.email}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-lg font-medium hover:opacity-70 transition-opacity"
              >
                <Linkedin size={20} style={{ color: 'var(--accent-burgundy)' }} />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-lg font-medium hover:opacity-70 transition-opacity"
              >
                <Github size={20} style={{ color: 'var(--accent-burgundy)' }} />
                GitHub
              </a>
            </div>
          </div>

          <div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  suppressHydrationWarning
                  className="contact-form-field w-full px-4 py-3 text-foreground placeholder-muted-foreground border border-border rounded focus:outline-none transition-colors"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, name: event.target.value }))
                  }
        style={{ "--focus-color": "var(--accent-burgundy)" } as React.CSSProperties}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider font-medium">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  suppressHydrationWarning
                  className="contact-form-field w-full px-4 py-3 text-foreground placeholder-muted-foreground border border-border rounded focus:outline-none transition-colors"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, email: event.target.value }))
                  }
        style={{ "--focus-color": "var(--accent-burgundy)" } as React.CSSProperties}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider font-medium">Message</label>
                <textarea
                  placeholder="Your message..."
                  rows={5}
                  suppressHydrationWarning
                  className="contact-form-field w-full px-4 py-3 text-foreground placeholder-muted-foreground border border-border rounded focus:outline-none focus:border-accent-teal transition-colors resize-none"
                  value={formData.message}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, message: event.target.value }))
                  }
                />
              </div>
              <button
                type="submit"
                suppressHydrationWarning
                className="w-full px-8 py-3 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isSubmitting}
                style={{ backgroundColor: 'var(--primary)' }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {submitStatus === 'success' && (
                <p className="text-sm text-green-600">
                  Thank you! Your message has been sent.
                </p>
              )}
              {submitStatus === 'error' && submitError && (
                <p className="text-sm text-red-600">
                  {submitError}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-t border-border text-center text-muted-foreground text-sm">
        <p>© 2024 {personal.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
