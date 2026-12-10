// Every editable piece of site text / image. `default` is shown until the admin saves a value.
// type: text | textarea | image
export const SETTING_FIELDS = [
  // ---------- Hero ----------
  { group: 'Hero (top of the home page)', key: 'full_name', label: 'Name', type: 'text', default: 'Dr AZINWI Terence Niba' },
  { group: 'Hero (top of the home page)', key: 'credentials', label: 'Credentials', type: 'text', default: 'PhD, PMP' },
  { group: 'Hero (top of the home page)', key: 'eyebrow', label: 'Small line above the name', type: 'text', default: 'International expertise • Human impact' },
  { group: 'Hero (top of the home page)', key: 'headline', label: 'Headline', type: 'text', default: 'Humanitarian Psychology, Global Mental Health & Strategic Programme Leadership' },
  { group: 'Hero (top of the home page)', key: 'tagline', label: 'Tagline', type: 'text', default: 'Advancing mental health, strengthening institutions and empowering communities.' },
  { group: 'Hero (top of the home page)', key: 'brand_lines', label: 'Professional titles (one per line)', type: 'textarea',
    default: `Licensed Humanitarian Psychologist\nSenior International MHPSS Expert\nStrategic Programme Leadership & Technical Advisory\nSenior Psychology Academic, Researcher & Author\nRegional Staff Counsellor – UNDP (former)` },
  { group: 'Hero (top of the home page)', key: 'availability', label: 'Availability line', type: 'text', default: 'Based in Bamenda, Cameroon • Available for international assignments and emergency deployments' },
  { group: 'Hero (top of the home page)', key: 'expertise_areas', label: 'Areas of expertise tags (one per line)', type: 'textarea',
    default: `Humanitarian Psychology\nInternational MHPSS\nStrategic Leadership\nAcademic Research\nStaff Wellbeing\nTechnical Advisory` },
  { group: 'Hero (top of the home page)', key: 'portrait_media_id', label: 'Professional portrait', type: 'image', default: '' },

  // ---------- About ----------
  { group: 'About', key: 'about_text', label: 'Biography (separate paragraphs with a blank line)', type: 'textarea',
    default: `I am a humanitarian psychologist, international mental health and psychosocial support (MHPSS) specialist, programme leader and academic with 16 years of experience across United Nations, humanitarian, development, public health and higher education settings. My work connects individual psychological care with institutional wellbeing, evidence-informed policy and sustainable programme delivery.\n\nAs Regional Staff Counsellor for the United Nations Development Programme (UNDP), Regional Bureau for academia, from July 2024 to August 2026, I supported leadership and personnel across 45+ country offices. I combine doctoral expertise in community psychology, professional mental health licensure in Cameroon, Project Management Professional (PMP) certification and World Health Organization (WHO) mhGAP training and clinical supervision experience.` },
  { group: 'About', key: 'about_media_id', label: 'Second photo (shown beside the biography)', type: 'image', default: '' },
  { group: 'About', key: 'impact_note', label: 'Note shown under the impact figures', type: 'text', default: 'Figures are reported professional achievements; reach across different programmes should not be added together.' },

  // ---------- Work with me ----------
  { group: 'Work with me', key: 'work_text', label: 'Collaboration and employment opportunities', type: 'textarea',
    default: `Available for senior international appointments, regional and global technical advisory assignments, humanitarian deployments, programme leadership, staff wellbeing roles, research collaboration, guest teaching and professional training. Engagements are subject to appropriate licensing, contractual and safeguarding requirements.` },
  { group: 'Work with me', key: 'work_partners', label: 'Potential partners', type: 'textarea',
    default: `UN agencies, international NGOs, universities, research institutions, public health organisations, humanitarian donors and employers seeking workforce wellbeing expertise.` },

  // ---------- Frameworks ----------
  { group: 'Frameworks and standards', key: 'frameworks_text', label: 'One group per line, written as  Group name | item; item; item', type: 'textarea',
    default: `Mental health & psychosocial support | Inter-Agency Standing Committee (IASC) MHPSS Guidelines; WHO Mental Health Gap Action Programme Humanitarian Intervention Guide (mhGAP-HIG); Psychological First Aid (PFA); Problem Management Plus (PM+); MHPSS Minimum Service Package; UNHCR MHPSS guidance\nDuty of care & wellbeing | UN Duty of Care; UN System Mental Health and Wellbeing Strategy\nHumanitarian & rights standards | Sphere Standards; Core Humanitarian Standard (CHS); Human Rights-Based Approach (HRBA); Safeguarding and PSEA\nProgramme management | Results-Based Management (RBM); Project Management Body of Knowledge (PMBOK); Theory of change; Logical frameworks\nISO standards | ISO 45003 (psychological health and safety at work); ISO 45001 (occupational health and safety management); ISO 31000 (risk management); ISO 9001 (quality management); ISO 21502 (project management guidance); ISO/IEC 27001 (information security management)` },

  // ---------- Research & book ----------
  { group: 'Research and book', key: 'research_interests', label: 'Research interests', type: 'textarea',
    default: `Humanitarian workforce wellbeing, community mental healthcare, crisis and displacement, digital mental health, child protection, psychosocial resilience and educational psychology.` },
  { group: 'Research and book', key: 'book_title', label: 'Book title', type: 'text', default: 'From Zero to Hero' },
  { group: 'Research and book', key: 'book_subtitle', label: 'Book subtitle', type: 'text', default: 'A Psychologist’s Journey of Grit and Resilience from Cameroon to Global Impact' },
  { group: 'Research and book', key: 'book_citation', label: 'Citation line', type: 'text', default: 'Niba, A. T. (2026). ISBN 9781105407277' },
  { group: 'Research and book', key: 'book_text', label: 'About the book', type: 'textarea',
    default: `A psychologist’s journey of grit and resilience, from Cameroon to global impact. Now available in paperback.` },
  { group: 'Research and book', key: 'book_link', label: 'Link to buy / view the book', type: 'text',
    default: 'https://www.lulu.com/shop/dr-azinwi-terence-niba-phd/from-zero-to-hero/paperback/product-2mdrvnd.html?page=1&pageSize=4' },
  { group: 'Research and book', key: 'book_media_id', label: 'Book photo', type: 'image', default: '' },

  // ---------- International assignments ----------
  { group: 'International Travels/assignments', key: 'assignments_intro', label: 'Introduction', type: 'text',
    default: 'International assignments, missions and technical support across Africa and the Middle East (engagement type varies by country).' },
  { group: 'International assignments', key: 'assignments_text', label: 'One region per line, written as  Region | Country; Country; Country', type: 'textarea',
    default: `East Africa | Ethiopia; Kenya; Tanzania; Rwanda\nSouthern Africa | Malawi; Zimbabwe; Mozambique; South Africa; Lesotho; Eswatini\nWest Africa | Nigeria; Senegal; Sierra Leone; Côte d’Ivoire; Guinea; Mali; Niger; Burkina Faso; Benin; Togo; The Gambia\nCentral Africa | Cameroon; Chad; Gabon; Republic of Congo; Democratic Republic of the Congo (DRC); São Tomé and Príncipe\nMiddle East | UAE` },
  { group: 'International assignments', key: 'assignments_partners', label: 'Beneficiaries and partners', type: 'text',
    default: 'UN and humanitarian personnel; IDPs; refugees; GBV survivors; children; health workers; government and civil society.' },

  // ---------- Languages & digital ----------
  { group: 'Languages and digital competencies', key: 'languages_text', label: 'Languages (one per line, written as  Language | Level)', type: 'textarea',
    default: `English | Native\nFrench | Fluent\nCreole / Pidgin English | Native` },
  { group: 'Languages and digital competencies', key: 'digital_text', label: 'Digital competencies (one group per line, written as  Group | item; item)', type: 'textarea',
    default: `Microsoft 365 | Word; Excel; PowerPoint; Teams; SharePoint; OneDrive\nCollaboration | Zoom; Google Workspace; Virtual Facilitation\nResearch | SPSS; NVivo; ATLAS.ti; Survey Design; Quantitative and Qualitative Analysis\nProgramme Reporting | MEAL; Data Management; Technical Reporting\nDigital Care | Electronic Health Records (EHR); Virtual Counselling; Online Training` },

  // ---------- Contact & links ----------
  { group: 'Contact and professional links', key: 'contact_email', label: 'Email', type: 'text', default: 'azinwiterenceniba@gmail.com' },
  { group: 'Contact and professional links', key: 'contact_phone', label: 'Telephone (leave empty to hide)', type: 'text', default: '+237 679 20 32 68' },
  { group: 'Contact and professional links', key: 'contact_location', label: 'Location', type: 'text', default: 'Bamenda, Cameroon' },
  { group: 'Contact and professional links', key: 'contact_note', label: 'Note under the contact details', type: 'text', default: 'Professional references are available on request.' },
  { group: 'Contact and professional links', key: 'linkedin', label: 'LinkedIn', type: 'text', default: 'https://et.linkedin.com/in/dr-azinwi-terence-niba-phd-a479731a4' },
  { group: 'Contact and professional links', key: 'orcid', label: 'ORCID', type: 'text', default: 'https://orcid.org/0000-0002-7968-8172' },
  { group: 'Contact and professional links', key: 'researchgate', label: 'ResearchGate', type: 'text', default: 'https://www.researchgate.net/lab/Azinwi-Terence-Niba-Lab' },
  { group: 'Contact and professional links', key: 'academia', label: 'Academia.edu', type: 'text', default: 'https://uibda.academia.edu/azinwiterenceniba' },
  { group: 'Contact and professional links', key: 'Google_Scholar', label: 'GoogleScholar.com', type: 'text', default: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=AZINWI+Terence+niba&oq=' },

  // ---------- SEO ----------
  { group: 'Search engines (SEO)', key: 'seo_title', label: 'Page title', type: 'text', default: 'Dr AZINWI Terence Niba | Humanitarian Psychologist & International MHPSS Expert' },
  { group: 'Search engines (SEO)', key: 'seo_description', label: 'Description', type: 'textarea',
    default: 'International MHPSS specialist, former UNDP Regional Staff Counsellor, programme leader, psychology academic and author. Available for global assignments, advisory and research collaboration.' },
];

export const SETTING_KEYS = SETTING_FIELDS.map((f) => f.key);
export const IMAGE_KEYS = SETTING_FIELDS.filter((f) => f.type === 'image').map((f) => f.key);
export const SETTING_DEFAULTS = Object.fromEntries(SETTING_FIELDS.map((f) => [f.key, f.default]));

// Reasons a visitor can pick on the contact form
export const CONTACT_TOPICS = [
  { value: 'assignment', label: 'Discuss an assignment' },
  { value: 'speak', label: 'Invite Dr Azinwi to speak or teach' },
  { value: 'research', label: 'Explore research collaboration' },
  { value: 'cv', label: 'Request a recruiter CV' },
  { value: 'other', label: 'Something else' },
];
