'use client';

import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowUpRight, HiOutlineCheckCircle } from 'react-icons/hi2';
import { BioPharmaContactData } from '@/types/templates.types';

interface ContactProps {
  data: BioPharmaContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [organization, setOrganization] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center lg:mb-10">
            <h2 className="font-display-title text-2xl font-extrabold leading-tight text-[var(--color-heading)] sm:text-3xl lg:text-4xl">
              {data.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--color-text)]">
              {data.subtitle}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <HiOutlineCheckCircle className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display-title mt-4 text-2xl font-bold text-[var(--color-heading)]">
                    {data.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text)]">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                  >
                    {data.resetButtonText}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.namePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.emailPlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-heading)]"
                      >
                        {data.organizationLabel}
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={data.organizationPlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--color-heading)]"
                    >
                      {data.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={data.messagePlaceholder}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)]"
                    />
                  </div>

                  <div className="flex justify-center pt-2">
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-10 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] sm:w-auto"
                    >
                      <span>{data.submitText}</span>
                      <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
