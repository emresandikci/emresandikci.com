import { Link } from '@tanstack/react-router';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { GITHUB_URL, LINKEDIN_URL, MAILTO, NAME, ROLES, X_URL } from '~/utils/site';
import { useTypewriter } from './typewriter';

const SOCIAL_LINKS = [
  { label: 'github', href: GITHUB_URL, Icon: FaGithub },
  { label: 'linkedin', href: LINKEDIN_URL, Icon: FaLinkedin },
  { label: 'X (Twitter)', href: X_URL, Icon: FaXTwitter, iconOnly: true },
];

const SIDE_PROJECTS = [
  { name: 'Keysty', href: 'https://keysty.com', text: 'a platform for real estate agencies' },
  {
    name: 'aducad',
    href: 'https://aducad.com',
    text: 'school management for English-language schools',
  },
  {
    name: 'Heybe',
    href: 'https://github.com/emresandikci/heybe',
    text: 'an open source backend in a single binary',
  },
];

export function Hero() {
  const role = useTypewriter(ROLES);

  return (
    <section className="pt-16 pb-8 sm:pt-28">
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">~ $</span> whoami
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
        {NAME}
        <span className="text-accent">.</span>
      </h1>
      <p className="mt-3 min-h-[1.75em] font-mono text-lg text-accent" aria-live="off">
        {'> '}
        {role}
        <span
          aria-hidden
          className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-accent motion-safe:animate-blink"
        />
      </p>
      <ul className="mt-4 flex flex-wrap gap-2 font-mono text-sm">
        {SOCIAL_LINKS.map(({ label, href, Icon, iconOnly }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={iconOnly ? label : undefined}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-heading transition hover:border-accent hover:text-accent"
            >
              <Icon aria-hidden className="size-3.5" />
              {!iconOnly && label} ↗
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-2xl leading-snug font-normal text-heading sm:text-3xl">
        I turn slow, fragile systems into{' '}
        <em className="text-accent not-italic">simple, automated ones</em>, across code,
        infrastructure and teams.
      </p>
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-sm text-muted">
        <dt className="text-accent">work →</dt>
        <dd>
          Staff Engineer & Team Lead at{' '}
          <a
            href="https://www.walnutlab.com.tr"
            target="_blank"
            rel="noreferrer"
            className="text-fg underline decoration-line underline-offset-4 hover:text-accent"
          >
            Walnut Lab
          </a>
        </dd>
        <dt className="text-accent">side →</dt>
        <dd>
          <ul className="space-y-1">
            {SIDE_PROJECTS.map(({ name, href, text }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-fg underline decoration-line underline-offset-4 hover:text-accent"
                >
                  {name}
                </a>
                : {text}
              </li>
            ))}
          </ul>
        </dd>
      </dl>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={MAILTO}
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-heading"
        >
          Get in touch
        </a>
        <Link
          to="/blog"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-heading transition hover:border-accent hover:text-accent"
        >
          Read the blog
        </Link>
      </div>
    </section>
  );
}
