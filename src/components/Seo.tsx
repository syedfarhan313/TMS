import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'Tordher Model School';
const SITE_URL = 'https://www.tordhermodelschool.com';
const DEFAULT_DESCRIPTION =
  'Tordher Model School in Tordher, Swabi offers quality education, disciplined learning, admissions, campus information, and parent support.';

const PAGE_META: Record<
  string,
  { title: string; description: string; path: string }
> = {
  '/': {
    title: 'Tordher Model School | Tordher, Swabi, KP',
    description:
      'Tordher Model School in Tordher, Swabi, Khyber Pakhtunkhwa. Explore admissions, campuses, courses, fees, contact details, and school updates.',
    path: '/',
  },
  '/about': {
    title: 'About Tordher Model School | History, Mission, Vision',
    description:
      'Learn about Tordher Model School, its mission, leadership, values, and legacy of education since 1996 in Tordher, Swabi.',
    path: '/about',
  },
  '/campuses': {
    title: 'Tordher Model School Campuses | Muhammad, Ayesha, Baitul Huffaz',
    description:
      'Discover the Tordher Model School campuses, locations, campus offerings, and learning environment in Swabi.',
    path: '/campuses',
  },
  '/courses': {
    title: 'Courses at Tordher Model School | Primary to Matric',
    description:
      'Browse the courses and classes offered by Tordher Model School, including foundational, academic, and Hifz learning tracks.',
    path: '/courses',
  },
  '/admissions': {
    title: 'Admissions at Tordher Model School | Apply Online',
    description:
      'Apply for admission to Tordher Model School in Tordher, Swabi. Check admission process, requirements, and student enrollment details.',
    path: '/admissions',
  },
  '/news': {
    title: 'Tordher Model School News & Announcements',
    description:
      'Read the latest news, announcements, and school updates from Tordher Model School in Swabi.',
    path: '/news',
  },
  '/fees': {
    title: 'Tordher Model School Fees Policy',
    description:
      'View the fee policy and payment guidance for Tordher Model School parents and students.',
    path: '/fees',
  },
  '/leave': {
    title: 'Tordher Model School Leave Policy',
    description:
      'Review the leave policy and attendance guidance for students at Tordher Model School.',
    path: '/leave',
  },
  '/rules': {
    title: 'Tordher Model School Rules & Discipline',
    description:
      'Read the school rules, discipline guidelines, and student conduct policy at Tordher Model School.',
    path: '/rules',
  },
  '/parents': {
    title: 'Parent Instructions | Tordher Model School',
    description:
      'Find parent instructions, communication guidelines, and helpful school information for families.',
    path: '/parents',
  },
  '/contact': {
    title: 'Contact Tordher Model School | Tordher, Swabi',
    description:
      'Contact Tordher Model School by phone, WhatsApp, email, or Google Maps location in Tordher, Swabi, Khyber Pakhtunkhwa.',
    path: '/contact',
  },
};

function upsertMeta(name: string, content: string, attribute = 'name') {
  const selector = attribute === 'property'
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function Seo() {
  const location = useLocation();

  useEffect(() => {
    const meta = PAGE_META[location.pathname] ?? {
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      path: location.pathname,
    };

    const canonical = `${SITE_URL}${meta.path === '/' ? '' : meta.path}`;
    const image = `${SITE_URL}/favicon.svg`;
    const keywords = [
      'Tordher Model School',
      'School in Tordher',
      'School in Swabi',
      'Admissions in Swabi',
      'Khyber Pakhtunkhwa school',
      'Matric school',
      'Hifz school',
    ].join(', ');

    document.title = meta.title;
    upsertMeta('description', meta.description);
    upsertMeta('keywords', keywords);
    upsertMeta('robots', 'index, follow');
    upsertMeta('theme-color', '#0f766e');
    upsertMeta('author', SITE_NAME);
    upsertMeta('application-name', SITE_NAME);
    upsertMeta('og:site_name', SITE_NAME, 'property');
    upsertMeta('og:type', 'website', 'property');
    upsertMeta('og:title', meta.title, 'property');
    upsertMeta('og:description', meta.description, 'property');
    upsertMeta('og:url', canonical, 'property');
    upsertMeta('og:image', image, 'property');
    upsertMeta('og:locale', 'en_PK', 'property');
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', meta.title);
    upsertMeta('twitter:description', meta.description);
    upsertMeta('twitter:image', image);
    upsertMeta('twitter:site', '@tordhermodelschool');
    upsertMeta('twitter:creator', '@tordhermodelschool');

    let canonicalLink = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    const orgJsonLd = {
      '@context': 'https://schema.org',
      '@type': ['School', 'EducationalOrganization'],
      name: SITE_NAME,
      url: SITE_URL,
      logo: image,
      image,
      telephone: ['+923149010049', '+92338537100', '+92338539100'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tordher',
        addressRegion: 'Swabi',
        addressCountry: 'PK',
      },
      areaServed: ['Tordher', 'Swabi', 'Khyber Pakhtunkhwa'],
      email: 'info@tordhermodelschool.com',
      sameAs: [
        'https://www.facebook.com/share/1AzGRRcEB7/',
        'https://www.instagram.com/',
        'https://wa.me/923149010049',
      ],
      hasMap: 'https://www.google.com/maps/search/Tordher+Model+School',
    };

    const scriptId = 'seo-json-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(orgJsonLd);
  }, [location.pathname]);

  return null;
}
