/** English is the default (no prefix); Finnish pages live under /fi/. */
export type Lang = 'en' | 'fi';
export const langs: Lang[] = ['en', 'fi'];

/** getStaticPaths helper for pages under src/pages/[...lang]/. */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'fi' } }];

export const getLang = (param: string | undefined): Lang => (param === 'fi' ? 'fi' : 'en');

/** Prefix an internal path for the given language. */
export const href = (lang: Lang, path: string) => (lang === 'fi' ? `/fi${path}` : path);

/** The same page in the other language. */
export const otherLangPath = (pathname: string) =>
  pathname === '/fi' || pathname.startsWith('/fi/') ? pathname.replace(/^\/fi/, '') || '/' : `/fi${pathname}`;

export const ui = {
  en: {
    htmlLang: 'en',
    skip: 'Skip to content',
    nav: { projects: 'Projects', experience: 'Experience', thesis: 'Thesis', publications: 'Publications', about: 'About', contact: 'Contact', coverLetter: 'Cover letter', cv: 'Download CV' },
    menu: 'Menu',
    switchTo: 'Suomeksi',
    switchLabel: 'Lue sivu suomeksi',
    themeDark: 'Switch to dark mode',
    themeLight: 'Switch to light mode',
    home: {
      seeProjects: 'See my projects', contactMe: 'Contact me', languages: 'Languages',
      featured: 'Featured projects', allProjects: 'All projects', thesis: "Master's thesis",
      supervised: 'Supervised by', readResearch: 'Read about the research', experience: 'Experience',
      fullExperience: 'Full experience and education', skills: 'Skills', topSkills: 'Top skills',
      awards: 'Awards and recognition', viewCertificate: 'View certificate', photoOf: 'Photo of', seeAll: 'See all awards and certificates',
    },
    projects: {
      title: 'Projects', description: 'Software, data and research projects by Niladri Saha.',
      intro: 'Full-stack apps, data pipelines and research. Each card opens a short case study.',
      filter: 'Filter projects by area', all: 'All', back: '← All projects', award: 'Award',
      role: 'Role', team: 'Team', context: 'Context', year: 'Year', stack: 'Tech stack', screenshot: 'Screenshot of', photos: 'Photos',
    },
    areas: { 'full-stack': 'Full-stack', backend: 'Backend', data: 'Data', ml: 'Machine learning', research: 'Research' } as Record<string, string>,
    experience: {
      title: 'Experience and education', description: 'Work experience, teaching and education of Niladri Saha.',
      heading: 'Experience', education: 'Education', certificate: 'View experience certificate',
      kinds: { job: 'Work', teaching: 'Teaching', volunteer: 'Volunteer' } as Record<string, string>,
    },
    thesis: {
      title: "Master's thesis", label: "Master's thesis", supervisor: 'Supervisor', methods: 'Methods and tools',
      findings: 'Key findings so far', pdf: 'Read the thesis (PDF)', published: 'Published version',
      bachelor: "Bachelor's thesis", results: 'Key results', caseStudy: 'Read the full case study',
      status: { planning: 'Planning', 'in-progress': 'In progress', submitted: 'Submitted', approved: 'Approved' } as Record<string, string>,
    },
    about: {
      title: 'About', heading: 'About me', photos: 'Photos', languages: 'Languages', outside: 'Outside work',
      awards: 'Awards and recognition', certificates: 'Certificates, cards and licences', viewCertificate: 'View certificate', viewAttachment: 'Learning outcomes', verify: 'Verify online',
      activities: 'Hackathons, volunteering and clubs', testimonials: 'What colleagues say',
    },
    footer: {},
  },
  fi: {
    htmlLang: 'fi',
    skip: 'Siirry sisältöön',
    nav: { projects: 'Projektit', experience: 'Kokemus', thesis: 'Gradu', publications: 'Julkaisut', about: 'Minusta', contact: 'Yhteystiedot', coverLetter: 'Saatekirje', cv: 'Lataa CV' },
    menu: 'Valikko',
    switchTo: 'English',
    switchLabel: 'Read this page in English',
    themeDark: 'Vaihda tummaan teemaan',
    themeLight: 'Vaihda vaaleaan teemaan',
    home: {
      seeProjects: 'Katso projektini', contactMe: 'Ota yhteyttä', languages: 'Kielet',
      featured: 'Valitut projektit', allProjects: 'Kaikki projektit', thesis: 'Pro gradu -tutkielma',
      supervised: 'Ohjaaja:', readResearch: 'Lue tutkimuksesta', experience: 'Työkokemus',
      fullExperience: 'Koko työkokemus ja koulutus', skills: 'Osaaminen', topSkills: 'Vahvimmat taidot',
      awards: 'Palkinnot ja tunnustukset', viewCertificate: 'Näytä todistus', photoOf: 'Kuva:', seeAll: 'Kaikki palkinnot ja todistukset',
    },
    projects: {
      title: 'Projektit', description: 'Niladri Sahan ohjelmisto-, data- ja tutkimusprojektit.',
      intro: 'Full-stack-sovelluksia, dataputkia ja tutkimusta. Jokainen kortti avaa lyhyen projektikuvauksen.',
      filter: 'Suodata projekteja alueen mukaan', all: 'Kaikki', back: '← Kaikki projektit', award: 'Palkinto',
      role: 'Rooli', team: 'Tiimi', context: 'Konteksti', year: 'Vuosi', stack: 'Teknologiat', screenshot: 'Kuvakaappaus:', photos: 'Kuvat',
    },
    areas: { 'full-stack': 'Full-stack', backend: 'Backend', data: 'Data', ml: 'Koneoppiminen', research: 'Tutkimus' } as Record<string, string>,
    experience: {
      title: 'Työkokemus ja koulutus', description: 'Niladri Sahan työkokemus, opetustehtävät ja koulutus.',
      heading: 'Työkokemus', education: 'Koulutus', certificate: 'Näytä työtodistus',
      kinds: { job: 'Työ', teaching: 'Opetus', volunteer: 'Vapaaehtoistyö' } as Record<string, string>,
    },
    thesis: {
      title: 'Pro gradu -tutkielma', label: 'Pro gradu -tutkielma', supervisor: 'Ohjaaja', methods: 'Menetelmät ja työkalut',
      findings: 'Keskeiset alustavat tulokset', pdf: 'Lue tutkielma (PDF)', published: 'Julkaistu versio',
      bachelor: 'Kandidaatintutkielma', results: 'Keskeiset tulokset', caseStudy: 'Lue koko projektikuvaus',
      status: { planning: 'Suunnitteilla', 'in-progress': 'Työn alla', submitted: 'Jätetty', approved: 'Hyväksytty' } as Record<string, string>,
    },
    about: {
      title: 'Minusta', heading: 'Minusta', photos: 'Kuvat', languages: 'Kielet', outside: 'Vapaa-ajalla',
      awards: 'Palkinnot ja tunnustukset', certificates: 'Todistukset, kortit ja luvat', viewCertificate: 'Näytä todistus', viewAttachment: 'Osaamistavoitteet', verify: 'Tarkista aitous verkossa',
      activities: 'Hackathonit, vapaaehtoistyö ja kerhot', testimonials: 'Kollegoiden sanomaa',
    },
    footer: {},
  },
} as const;
