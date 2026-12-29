import { config, collection, singleton, fields } from '@keystatic/core';

/*
 * The private admin at /keystatic. Every form below edits files in this
 * repository; saving in production commits to GitHub and Vercel rebuilds.
 * Only GitHub users with write access to the repository can log in.
 */

const show = (label: string, defaultValue = true) => fields.checkbox({ label, defaultValue });
const pdf = (label: string, directory: string) =>
  fields.file({ label, directory: `public/files/${directory}`, publicPath: `/files/${directory}/` });
const image = (label: string, directory: string) =>
  fields.image({ label, directory: `public/images/${directory}`, publicPath: `/images/${directory}/` });
const list = (label: string) =>
  fields.array(fields.text({ label: 'Item' }), { label, itemLabel: (p) => p.value });


/* Finnish translations. Each entry only holds the text; empty fields fall back
 * to English. Give a translation the same file name as its English entry. */
const fiKey = () =>
  fields.slug({
    name: { label: 'English entry', description: 'Type the English entry\'s file name (e.g. "cycup") so the translation matches it.' },
  });
const fiText = (label: string, multiline = false) => fields.text({ label, multiline });

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: 'NiladriKuntol2001/vercelappsahaniladri2001' }
    : { kind: 'local' },
  ui: {
    brand: { name: 'Niladri Saha · admin' },
    navigation: {
      'About me': ['profile', 'skills', 'documents'],
      Work: ['projects', 'experience', 'education', 'thesis', 'publications'],
      More: ['awards', 'activities', 'testimonials', 'letters'],
      Suomeksi: ['profileFi', 'skillsFi', 'thesisFi', 'projectsFi', 'experienceFi', 'educationFi', 'awardsFi', 'activitiesFi'],
    },
  },

  singletons: {

    profileFi: singleton({
      label: 'Profiili (suomeksi)',
      path: 'src/content/fi/profile',
      format: { data: 'yaml' },
      schema: {
        headline: fiText('Headline'),
        tagline: fiText('Tagline'),
        intro: fiText('Intro', true),
        availability: fiText('Availability line'),
        story: fiText('Story', true),
        languages: fields.array(
          fields.object({ language: fields.text({ label: 'Language' }), level: fields.text({ label: 'Level' }) }),
          { label: 'Languages', itemLabel: (p) => p.fields.language.value },
        ),
        interests: list('Interests'),
        galleryCaptions: list('Photo captions (same order as the English photos)'),
      },
    }),
    skillsFi: singleton({
      label: 'Osaaminen (suomeksi)',
      path: 'src/content/fi/skills',
      format: { data: 'yaml' },
      schema: {
        groups: fields.array(
          fields.object({ name: fields.text({ label: 'Group name' }), items: list('Skills') }),
          { label: 'Skill groups (leave empty to use English)', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
    thesisFi: singleton({
      label: 'Gradu (suomeksi)',
      path: 'src/content/fi/thesis',
      format: { data: 'yaml' },
      schema: {
        expected: fiText('Expected completion'),
        summary: fiText('Summary', true),
        methods: list('Methods'),
        findings: fields.array(fields.text({ label: 'Finding', multiline: true }), { label: 'Findings', itemLabel: (p) => p.value }),
        findingsNote: fiText('Findings note', true),
        bachelorTitle: fiText('B.Sc. thesis: title'),
        bachelorDetails: fiText('B.Sc. thesis: details'),
        bachelorSummary: fiText('B.Sc. thesis: summary', true),
        bachelorResults: list('B.Sc. thesis: key results'),
        bachelorPhotoCaption: fiText('B.Sc. thesis: photo caption'),
      },
    }),
    profile: singleton({
      label: 'Profile',
      path: 'src/content/profile',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Name' }),
        headline: fields.text({ label: 'Headline (big text on the home page)' }),
        tagline: fields.text({ label: 'Short role line', description: 'Shown under your name, e.g. "Full-stack developer · data"' }),
        intro: fields.text({ label: 'Intro paragraph', multiline: true }),
        availability: fields.text({ label: 'Availability line', description: 'e.g. "Open to summer 2027 internships in Finland"' }),
        openToWork: show('Show the availability line'),
        photo: image('Photo', 'profile'),
        city: fields.text({ label: 'City' }),
        email: fields.text({ label: 'Email' }),
        github: fields.url({ label: 'GitHub URL' }),
        linkedin: fields.url({ label: 'LinkedIn URL' }),
        story: fields.text({ label: 'About me story', multiline: true }),
        languages: fields.array(
          fields.object({ language: fields.text({ label: 'Language' }), level: fields.text({ label: 'Level' }) }),
          { label: 'Spoken languages', itemLabel: (p) => `${p.fields.language.value} (${p.fields.level.value})` },
        ),
        interests: list('Interests'),
        gallery: fields.array(
          fields.object({ image: image('Photo', 'about'), caption: fields.text({ label: 'Caption' }) }),
          { label: 'Photos', itemLabel: (p) => p.fields.caption.value || 'Photo' },
        ),
      },
    }),
    skills: singleton({
      label: 'Skills',
      path: 'src/content/skills',
      format: { data: 'yaml' },
      schema: {
        top: list('Top skills (shown first, highlighted). Keep it to 6-8.'),
        groups: fields.array(
          fields.object({ name: fields.text({ label: 'Group name' }), items: list('Skills') }),
          { label: 'Skill groups', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),
    documents: singleton({
      label: 'CV and cover letter',
      path: 'src/content/documents',
      format: { data: 'yaml' },
      schema: {
        cv: pdf('CV (PDF)', 'cv'),
        showCv: show('Show the CV button'),
        coverLetter: pdf('General cover letter (PDF)', 'cover-letter'),
        showCoverLetter: show('Show the Cover letter button', false),
        updated: fields.date({ label: 'Last updated' }),
      },
    }),
    thesis: singleton({
      label: "Master's thesis",
      path: 'src/content/thesis',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Title' }),
        supervisor: fields.text({ label: 'Supervisor' }),
        university: fields.text({ label: 'University' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Planning', value: 'planning' },
            { label: 'In progress', value: 'in-progress' },
            { label: 'Submitted', value: 'submitted' },
            { label: 'Approved', value: 'approved' },
          ],
          defaultValue: 'in-progress',
        }),
        expected: fields.text({ label: 'Expected completion', description: 'e.g. "Spring 2027"' }),
        summary: fields.text({ label: 'Abstract or summary', multiline: true }),
        methods: list('Methods and tools'),
        findings: list('Key findings so far'),
        findingsNote: fields.text({ label: 'Note under the findings', description: 'e.g. "Preliminary results, December 2026"' }),
        file: pdf('Thesis PDF (when public)', 'thesis'),
        link: fields.url({ label: 'Link to the published thesis' }),
        bachelorTitle: fields.text({ label: 'B.Sc. thesis: title' }),
        bachelorDetails: fields.text({ label: 'B.Sc. thesis: university, year and supervisors' }),
        bachelorSummary: fields.text({ label: 'B.Sc. thesis: summary', multiline: true }),
        bachelorResults: list('B.Sc. thesis: key results'),
        bachelorPhoto: image('B.Sc. thesis: photo', 'projects'),
        bachelorPhotoCaption: fields.text({ label: 'B.Sc. thesis: photo caption' }),
        bachelorProject: fields.text({ label: 'B.Sc. thesis: project file name for the case study link', description: 'e.g. colorectal-polyp-classification' }),
      },
    }),
  },

  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'content' },
      columns: ['title', 'year'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        summary: fields.text({ label: 'One-line summary', multiline: true }),
        area: fields.select({
          label: 'Area',
          options: [
            { label: 'Full-stack', value: 'full-stack' },
            { label: 'Backend', value: 'backend' },
            { label: 'Data', value: 'data' },
            { label: 'Machine learning', value: 'ml' },
            { label: 'Research', value: 'research' },
          ],
          defaultValue: 'full-stack',
        }),
        year: fields.integer({ label: 'Year', defaultValue: 2026 }),
        role: fields.text({ label: 'Your role' }),
        team: fields.text({ label: 'Team', description: 'e.g. "Team of 3", "Solo"' }),
        context: fields.text({ label: 'Context', description: 'e.g. "Software Construction course, Åbo Akademi"' }),
        stack: list('Tech stack'),
        award: fields.text({ label: 'Award (optional)' }),
        featured: show('Feature on the home page', false),
        order: fields.integer({ label: 'Order (lower comes first)', defaultValue: 10 }),
        cover: image('Cover image', 'projects'),
        gallery: fields.array(
          fields.object({ image: image('Photo', 'projects'), caption: fields.text({ label: 'Caption' }) }),
          { label: 'Photos', itemLabel: (p) => p.fields.caption.value || 'Photo' },
        ),
        links: fields.array(
          fields.object({ label: fields.text({ label: 'Link text' }), url: fields.url({ label: 'URL' }) }),
          { label: 'Links (code, demo, slides)', itemLabel: (p) => p.fields.label.value },
        ),
        codeNote: fields.text({ label: 'Note instead of code link', description: 'e.g. "Code is private, available on request"' }),
        content: fields.markdoc({ label: 'Case study' }),
      },
    }),
    experience: collection({
      label: 'Experience',
      slugField: 'role',
      path: 'src/content/experience/*',
      format: { data: 'yaml' },
      columns: ['role', 'organisation'],
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        organisation: fields.text({ label: 'Organisation' }),
        place: fields.text({ label: 'Place' }),
        start: fields.text({ label: 'Start', description: 'e.g. "Apr 2024"' }),
        end: fields.text({ label: 'End', description: 'e.g. "Jul 2025" or "present"' }),
        kind: fields.select({
          label: 'Kind',
          options: [
            { label: 'Job', value: 'job' },
            { label: 'Teaching', value: 'teaching' },
            { label: 'Volunteer', value: 'volunteer' },
          ],
          defaultValue: 'job',
        }),
        highlight: fields.text({ label: 'One-line achievement (optional)', description: 'Shown in bold under the role, also on the home page.' }),
        points: list('What you did'),
        photo: image('Photo (optional)', 'experience'),
        certificate: pdf('Experience certificate (optional, check it has no private phone numbers)', 'certificates'),
        order: fields.integer({ label: 'Order (lower comes first)', defaultValue: 10 }),
      },
    }),
    education: collection({
      label: 'Education',
      slugField: 'degree',
      path: 'src/content/education/*',
      format: { data: 'yaml' },
      schema: {
        degree: fields.slug({ name: { label: 'Degree' } }),
        school: fields.text({ label: 'University' }),
        place: fields.text({ label: 'Place' }),
        years: fields.text({ label: 'Years' }),
        grade: fields.text({ label: 'Grade or GPA' }),
        showGrade: show('Show the grade'),
        points: list('Details'),
        order: fields.integer({ label: 'Order (lower comes first)', defaultValue: 10 }),
      },
    }),
    publications: collection({
      label: 'Publications',
      slugField: 'title',
      path: 'src/content/publications/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        authors: fields.text({ label: 'Authors' }),
        venue: fields.text({ label: 'Venue or journal' }),
        year: fields.integer({ label: 'Year' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Published', value: 'published' },
            { label: 'Accepted', value: 'accepted' },
            { label: 'Under review', value: 'under-review' },
            { label: 'Preprint', value: 'preprint' },
          ],
          defaultValue: 'published',
        }),
        abstract: fields.text({ label: 'Abstract', multiline: true }),
        file: pdf('PDF', 'papers'),
        link: fields.url({ label: 'DOI or link' }),
      },
    }),
    awards: collection({
      label: 'Awards and certificates',
      slugField: 'title',
      path: 'src/content/awards/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        kind: fields.select({
          label: 'Kind',
          options: [
            { label: 'Award or recognition', value: 'award' },
            { label: 'Certificate, card or licence', value: 'certificate' },
          ],
          defaultValue: 'award',
        }),
        issuer: fields.text({ label: 'Issuer' }),
        date: fields.text({ label: 'Date', description: 'e.g. "Apr 2026" or "In progress"' }),
        note: fields.text({ label: 'Short note', multiline: true }),
        file: pdf('Certificate (PDF or image)', 'certificates'),
        attachment: pdf('Attachment, e.g. learning outcomes (optional)', 'certificates'),
        verifyUrl: fields.url({ label: 'Online verification link (optional)' }),
        highlight: show('Highlight on the home page', false),
        order: fields.integer({ label: 'Order (lower comes first)', defaultValue: 10 }),
        isPublic: show('Show on the site'),
      },
    }),
    activities: collection({
      label: 'Activities and posts',
      slugField: 'title',
      path: 'src/content/activities/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.text({ label: 'Date' }),
        kind: fields.select({
          label: 'Kind',
          options: [
            { label: 'Hackathon', value: 'hackathon' },
            { label: 'Volunteering', value: 'volunteering' },
            { label: 'Leadership', value: 'leadership' },
            { label: 'Note', value: 'note' },
          ],
          defaultValue: 'volunteering',
        }),
        text: fields.text({ label: 'Text', multiline: true }),
        image: image('Photo (optional)', 'activities'),
        order: fields.integer({ label: 'Order (lower comes first)', defaultValue: 10 }),
      },
    }),
    testimonials: collection({
      label: 'Testimonials',
      slugField: 'name',
      path: 'src/content/testimonials/*',
      format: { data: 'yaml' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        title: fields.text({ label: 'Their title' }),
        quote: fields.text({ label: 'Quote', multiline: true }),
        isPublic: show('Show on the site (only with their permission)', false),
      },
    }),
    letters: collection({
      label: 'Unlisted cover letters',
      slugField: 'company',
      path: 'src/content/letters/*',
      format: { contentField: 'content' },
      schema: {
        company: fields.slug({
          name: { label: 'Company' },
          slug: { label: 'Link name', description: 'The letter opens at /letters/<link name>. Not in menus or search.' },
        }),
        role: fields.text({ label: 'Role applied for' }),
        file: pdf('Letter PDF (optional)', 'letters'),
        content: fields.markdoc({ label: 'Letter text' }),
      },
    }),

    projectsFi: collection({
      label: 'Projektit (suomeksi)',
      slugField: 'key',
      path: 'src/content/fi/projects/*',
      format: { contentField: 'content' },
      schema: {
        key: fiKey(),
        title: fiText('Title'),
        summary: fiText('One-line summary', true),
        role: fiText('Your role'),
        team: fiText('Team'),
        context: fiText('Context'),
        award: fiText('Award'),
        codeNote: fiText('Code note'),
        galleryCaptions: list('Photo captions (same order as the English photos)'),
        content: fields.markdoc({ label: 'Case study (leave empty to use English)' }),
      },
    }),
    experienceFi: collection({
      label: 'Työkokemus (suomeksi)',
      slugField: 'key',
      path: 'src/content/fi/experience/*',
      format: { data: 'yaml' },
      schema: {
        key: fiKey(),
        role: fiText('Role'),
        place: fiText('Place'),
        start: fiText('Start'),
        end: fiText('End'),
        highlight: fiText('One-line achievement'),
        points: list('What you did'),
      },
    }),
    educationFi: collection({
      label: 'Koulutus (suomeksi)',
      slugField: 'key',
      path: 'src/content/fi/education/*',
      format: { data: 'yaml' },
      schema: {
        key: fiKey(),
        degree: fiText('Degree'),
        place: fiText('Place'),
        years: fiText('Years'),
        grade: fiText('Grade'),
        points: list('Details'),
      },
    }),
    awardsFi: collection({
      label: 'Palkinnot ja todistukset (suomeksi)',
      slugField: 'key',
      path: 'src/content/fi/awards/*',
      format: { data: 'yaml' },
      schema: {
        key: fiKey(),
        title: fiText('Title'),
        issuer: fiText('Issuer'),
        date: fiText('Date'),
        note: fiText('Short note', true),
      },
    }),
    activitiesFi: collection({
      label: 'Aktiviteetit (suomeksi)',
      slugField: 'key',
      path: 'src/content/fi/activities/*',
      format: { data: 'yaml' },
      schema: {
        key: fiKey(),
        title: fiText('Title'),
        date: fiText('Date'),
        text: fiText('Text', true),
      },
    }),
  },
});
