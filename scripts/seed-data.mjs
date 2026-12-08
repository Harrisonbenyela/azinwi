// Starting content transcribed from "Dr_Azinwi_Website_Professional_Portfolio.docx".
// Everything here is editable afterwards in the admin section.

// [value, label, showAtTopOfHome]
export const STATS = [
  ['16+', 'Years of professional MHPSS experience', true],
  ['45+', 'African country offices supported', true],
  ['4,000+', 'UNDP personnel reached', true],
  ['500+', 'Confidential counselling sessions', false],
  ['80+', 'Staff wellbeing interventions', false],
  ['100', 'Healthcare workers trained and supervised', false],
  ['1,000+', 'Learners taught and mentored', false],
  ['500 hours', 'Clinical supervision', false],
  ['10', 'Research articles', false],
  ['1', 'Published book', false],
];

// [title, description]
export const PILLARS = [
  ['Licensed humanitarian psychologist', 'Confidential psychological assessment, counselling, trauma-informed care, crisis stabilisation, referral and supervision. Approaches include cognitive behavioural therapy, solution-focused brief therapy, Problem Management Plus, psychological first aid, behavioural activation and stress management.'],
  ['Senior international MHPSS expert', 'Emergency response, community-based MHPSS, integration with primary healthcare and protection, technical quality assurance, capacity building, contextual adaptation and support for displaced and conflict-affected populations.'],
  ['Strategic programme leadership & technical advisory', 'Programme design, strategy, governance, risk management, financial stewardship, multidisciplinary leadership, donor accountability, monitoring and evaluation, institutional change and executive advisory.'],
  ['Senior psychology academic, researcher & author', 'University teaching, curriculum development, experiential learning, research supervision, mixed-methods research, scholarly publishing and editorial peer review.'],
  ['Regional staff counselling & organisational wellbeing', 'Former UNDP regional staff counsellor: workplace psychosocial risk, duty of care, critical incident response, management consultation, confidential staff care, burnout prevention and organisational recovery.'],
];

// Entries: [section, group, title, organization, location, period, description (bullets, one per line), link]
const E = [];
const add = (section, group, title, organization, location, period, description = '', link = '') =>
  E.push({ section, group, title, organization, location, period, description, link });

// ---------- Professional experience ----------
add('experience', '', 'Regional Staff Counsellor', 'UNDP, Regional Bureau for Africa', 'Addis Ababa, Ethiopia', 'Jul 2024 – Aug 2026',
`Shaped regional and country management decisions on psychological safety, psychosocial risk and duty of care, translating staff engagement evidence into targeted interventions adopted by high-risk offices.
Established country office wellbeing plans and risk assessment mechanisms; guided management on workload, preventive interventions and accountability during funding cuts and organisational restructuring.
Coordinated international missions and concurrent crisis responses with HR, UNDSS/CISMS and medical services, including incidents in Goma (DRC) and Burundi in 2026; advised leadership on psychosocial recovery and operational continuity.
Delivered 500+ confidential counselling sessions and 80+ wellbeing interventions reaching 4,000+ personnel; informed regional planning through evidence and contributed to recruitment.`);
add('experience', '', 'Senior Lecturer (Part-time) — MHPSS in Emergencies', 'IFP-HS Institute of Humanitarian Studies', 'Douala', 'Jan 2023 – Present',
`Advanced academic quality through curriculum reform, competency-based assessment and research supervision, improving reported teaching and research quality indicators from 30% to 80%.
Integrated simulations, emergency case studies and practical tools into experiential learning, raising reported indicators from 50% to 90%; mentored learners for humanitarian field practice.`);
add('experience', '', 'WHO mhGAP Trainer and Clinical Supervisor (Part-Time)', 'International Medical Corps / Humanitarian Mental Health Programmes', '', 'May 2023 – Oct 2024',
`Built clinical capacity by training and supervising 100 healthcare workers, including nurses and medical doctors, across hospitals and health clinics in Cameroon; delivered approximately 500 hours of clinical supervision.
Contextualised mhGAP-HIG training and established structured supervision schedules, competency monitoring, clinical mentoring and follow-up mechanisms.
Advanced primary healthcare integration, screening, assessment and referral pathways, improving frontline clinical competencies and adherence to WHO standards.`);
add('experience', '', 'Mental Health & Psychosocial Support (MHPSS) Team Leader', 'INTERSOS / UNHCR', 'Bamenda, Cameroon', 'Apr 2023 – Jun 2024',
`Directed programme planning, performance management and technical quality assurance for a multidisciplinary team of 15 psychologists, social workers, caseworkers, protection monitors and team leads.
Designed MHPSS projects, costed work plans, proposals, logical frameworks and theories of change; expanded service access by approximately 35% across 20+ communities, reaching 15,000+ people.
Managed programme budgets, resource allocation, procurement planning, expenditure monitoring and donor financial reporting, strengthening cost-effectiveness and financial accountability.
Reinforced service governance through case management protocols, integrated protection referrals, MEAL tools and corrective action plans, improving quality and reducing operational bottlenecks.`);
add('experience', '', 'Mental Health & Psychosocial Support (MHPSS) Specialist', 'LUKMEF / UNFPA', 'Buea, Cameroon', 'Jan – Apr 2023',
`Advanced survivor-centred MHPSS and referral support for internally displaced people, women, children, adolescents and survivors of gender-based violence.
Built community psychosocial capacity by training and mentoring 30+ psychosocial workers and volunteers, supporting frontline service quality.
Coordinated inter-agency service pathways with UNFPA, local authorities, healthcare facilities and civil society partners.`);
add('experience', '', 'Clinical Psychologist', 'Living Vine Mental Health Clinic', 'Bamenda, Cameroon', 'Jan – Dec 2022',
`Delivered evidence-informed psychological assessments and individual, family and group interventions to 500+ clients.
Strengthened multidisciplinary case management, specialised referrals, psychoeducation and community mental health promotion; developed practitioner capacity through mentoring of psychology trainees and junior practitioners.`);
add('experience', '', 'Mental Health Counsellor & Educator', 'Médecins Sans Frontières (MSF-OCBA)', 'Widikum, Cameroon', 'Mar 2019 – Aug 2020',
`Delivered humanitarian counselling, community outreach and psychoeducation to 1,200+ people affected by conflict and displacement.
Built frontline capacity by training and mentoring 30+ community health workers and volunteers in practical psychosocial support; coordinated mental health, medical and protection referral pathways in a high-risk environment.`);
add('experience', '', 'Co-Founder & MHPSS Programme Manager (Concurrent)', 'Cameroon Association for the Promotion of Mental Health (CAPMEH)', 'Cameroon', 'Jan 2015 – Jan 2023',
`Co-founded and managed CAPMEH, delivering 15+ projects reaching 50,000+ people; led 20 employees and coordinated a network of 100+ professionals and volunteers.
Established strategic and operational plans, governance structures, policies, performance indicators and internal controls; led budgeting, procurement planning, expenditure oversight and resource mobilisation.
Cultivated partnerships with government, UN agencies, NGOs and universities to strengthen community service models, quality assurance and organisational sustainability.`);
add('experience', '', 'Senior Guidance Counsellor', 'Government Bilingual High School (GBHS), Santa', 'Cameroon', 'Dec 2014 – Jul 2018',
`Delivered school-based counselling and psychosocial support to 2,000+ students through mental health, life-skills, peer-support, referral and mentoring initiatives.
Coordinated multidisciplinary student case support with teachers, families, healthcare professionals and child-protection partners.`);
add('experience', '', 'Social & Behaviour Change Specialist', 'Population Services International (PSI)', 'Yaoundé, Cameroon', 'May 2010 – Sep 2016',
`Contributed to public health and behaviour-change programmes reaching 120,000+ community members; built frontline capacity by training and supervising 300+ community health workers, peer educators and volunteers.
Advanced community engagement in HIV, sexual and reproductive health, gender-based violence (GBV), and maternal and child health programming.`);

// ---------- Academic and editorial appointments ----------
add('academic', '', 'Senior Lecturer (Part-time) — Psychology, Guidance and Counselling', 'University of Bamenda', '', '2024 – Present');
add('academic', '', 'Senior Lecturer (Part-time) — Education and Psychology', 'HIPTEX, Yaoundé', '', 'Oct 2022 – Present');
add('academic', '', 'Senior Lecturer (Part-time) — Education, Clinical Counselling and Social Work', 'HIPEP, Bafoussam', '', 'Oct 2021 – Present');
add('academic', '', 'Lecturer — Communication and Psychology', 'National Polytechnic University Institute, Bamenda', '', 'Oct 2006 – Jul 2012',
  'Developed academic and professional capacity through teaching and mentoring 1,000+ learners and supervising 100+ research projects; contributed to curriculum review, assessment, academic advising and applied professional training.');
add('academic', '', 'Editorial Board Member', 'IJTSRD, India', '', 'Aug 2024 – Present',
  'Contributed to scholarly quality assurance through peer review of 100+ manuscripts, assessing research methodology, integrity and quality.');

// ---------- Education ----------
add('education', '', 'PhD in Community Psychology — Specialization: Community-Based Mental Healthcare', 'University of Bamenda, Cameroon', '', 'Oct 2020 – Dec 2023',
`GPA 3.92/4.00, First Class Honours
Focus: community mental health systems; humanitarian mental health; trauma-informed interventions; psychosocial resilience.`);
add('education', '', 'Master’s Degree (MSc) in Counselling Psychology', 'University of Bamenda, Cameroon', '', 'Oct 2017 – Jul 2020',
`GPA 3.72/4.00, First Class Honours
Focus: psychological assessment; therapeutic counselling; behavioural interventions; mental health promotion.`);
add('education', '', 'Master’s Degree (M.Ed) in Guidance and Counselling', 'University of Bamenda, Cameroon', '', 'Nov 2012 – Jul 2014',
`GPA 3.70/4.00, First Class Honours
Focus: educational psychology; school counselling; guidance and career development.`);
add('education', '', 'Bachelor of Science (BSc) in Communications', 'University of Buea, Cameroon', '', 'Oct 2002 – Jul 2005',
`GPA 3.11/4.00, Second Class Upper Division
Focus: communication; public speaking; crisis communication; community engagement.`);

// ---------- Credentials ----------
const G1 = 'Staff Counselling, Mental Health & Psychosocial Support';
add('credential', G1, 'Licensed Mental Health Counsellor', 'Cameroon Guidance Counsellors’ Association (CGCA)', '', '2021');
add('credential', G1, 'mhGAP Humanitarian Intervention Guide (mhGAP-HIG), Training of Trainers and Supervisors', 'WHO / International Medical Corps', '', '2023–2024');
add('credential', G1, 'Psychological First Aid (PFA) Trainer', 'Médecins Sans Frontières (MSF-OCBA)', '', '2020');
add('credential', G1, 'Community-Based Psychosocial Support in Emergencies', 'International Organization for Migration (IOM)', '', '2020');
add('credential', G1, 'Certified Trauma-Informed Care Coach', 'The Centre for Healing', '', '2019');
add('credential', G1, 'Burnout Prevention and Recovery; Compassion Fatigue Awareness and Prevention; Compassion Fatigue Certification; Solution-Focused Brief Therapy Essentials', 'MaQPACRC', '', '2024');
const G2 = 'Humanitarian Programming, Protection & Safeguarding';
add('credential', G2, 'Humanitarian Relief Operations; Sexual and Gender-Based Violence Programming', 'Peace Operations Training Institute', '', '2021');
add('credential', G2, 'Minimum Standards for Child Protection in Humanitarian Action', 'Alliance for Child Protection in Humanitarian Action', '', '2022');
add('credential', G2, 'Accountability to Affected Populations (AAP); Prevention of Sexual Exploitation and Abuse (PSEA)', 'Humanitarian Leadership Academy (Kaya)', '', '2022');
add('credential', G2, 'BSAFE Security Awareness', 'UNDSS', '', '2023');
const G3 = 'Leadership, Project Management & Public Health';
add('credential', G3, 'Project Management Professional (PMP)', 'Project Management Institute', '', '2022');
add('credential', G3, 'Public Health Certification', 'CRID USA / FOMCAM', '', '2023');

// ---------- Publications (title; authors; journal; year; link) ----------
const pub = (authors, year, title, journal, link) => add('publication', '', title, journal, '', String(year), authors, link);
pub('Niba, A. T.', 2026, 'Funding Cuts, Uncertainty, and Organisational Change: Effects on the Psychosocial Well-Being of UN/INGO Personnel in Sub-Saharan Africa', 'IJTSRD, 10(1), 240–255', 'https://www.ijtsrd.com/papers/ijtsrd100049.pdf');
pub('Niba, A. T., Babila, F. P., & Neba, N. P.', 2025, 'Use of Computers and the Provision of Community-Based Mental Health Services in the Northwest and Southwest Regions of Cameroon', 'IJTSRD, 9(4), 61–78', 'https://www.ijtsrd.com/papers/ijtsrd97200.pdf');
pub('Chongwain, B. C., & Niba, A. T.', 2024, 'The Impact of Domestic Abuse on Children (Prenatal to 5 Years): Implications for Social Work Practice', 'IJTSRD, 8(4), 583–592', 'https://www.ijtsrd.com/papers/ijtsrd67202.pdf');
pub('Neba, N. P., & Niba, A. T.', 2024, 'The Effects of Academic Related Stress on the Performance Scores of Students of Ordinary Level Chemistry in Bamenda III', 'IJTSRD, 8(2), 675–683', 'https://www.ijtsrd.com/papers/ijtsrd64742.pdf');
pub('Niba, A. T., & Babila, F. P.', 2024, 'Effects of the Anglophone Crisis on the Mental Health of Teachers in Bui Division, Northwest Cameroon', 'IJTSRD, 8(1), 766–774', 'https://www.ijtsrd.com/papers/ijtsrd63510.pdf');
pub('Niba, A. T., Nsagha, S. M., & Fokum, S. M.', 2023, 'Telephones and the Provision of Community-Based Mental Health Services in the Northwest and Southwest Regions of Cameroon', 'IJTSRD, 7(2), 628–641', 'https://www.ijtsrd.com/papers/ijtsrd55110.pdf');
pub('Niba, A. T.', 2022, 'Barriers to the Use of ICTs in the Provision of Community-Based Mental Health Services: Case of the Northwest and Southwest Regions of Cameroon', 'IJTSRD, 6(5)', 'https://doi.org/10.5281/zenodo.7047727');
pub('Niba, A. T.', 2022, 'The Role of Social Workers and Community Psychologists in Promoting the Social Welfare of Vulnerable Persons and Groups in Mezam Division of Northwest Cameroon', 'IJTSRD, 6(4)', 'https://www.ijtsrd.com/papers/ijtsrd50305.pdf');
pub('Niba, A. T.', 2022, 'The Use of ICTs in Mental Healthcare Service Provision during COVID-19 and the Anglophone Crisis in Cameroon', 'International Journal of Innovative Analyses and Emerging Technology, 2(5), 44–53', 'https://www.oajournals.net/index.php/ijiaet/article/view/1324');
pub('Niba, A. T.', 2022, 'ICT Utilization and Mental Healthcare Service Provision in the Northwest and Southwest Communities of Cameroon', 'International Journal of Innovative Science and Research Technology, 7(5), 1120–1129', 'https://zenodo.org/records/6658820/files/IJISRT22MAY1417%20%281%29.pdf?download=1');

// ---------- Media coverage ----------
add('media', '', 'Hilltop Voices — book launch announcement', '', '', '', '', 'https://www.hilltopvoices.com/2026/04/dr-azinwi-terence-niba-to-launch-new.html');
add('media', '', 'Atlantic Chronicles — book launch announcement', '', '', '', '', 'https://atlanticchronicles.com/dr-azinwi-terence-niba-to-launch-new-book-on-resilience-and-mental-health-in-bamenda/');

// ---------- Book quick links ----------
add('booklink', '', 'Watch the book launch (YouTube)', '', '', '', '', 'https://www.youtube.com/watch?v=XTC-pPhdgPs');
add('booklink', '', 'Buy the book (Lulu)', '', '', '', '', 'https://www.lulu.com/shop/dr-azinwi-terence-niba-phd/from-zero-to-hero/paperback/product-2mdrvnd.html?page=1&pageSize=4');
add('booklink', '', 'ResearchGate lab', '', '', '', '', 'https://www.researchgate.net/lab/Azinwi-Terence-Niba-Lab');
add('booklink', '', 'Hilltop Voices', '', '', '', '', 'https://www.hilltopvoices.com/2026/04/dr-azinwi-terence-niba-to-launch-new.html');
add('booklink', '', 'The Observer237', '', '', '', '', 'https://share.google/LF3E1ci8CrUFv9dom');

// ---------- Affiliations ----------
add('affiliation', '', 'Licensed Member, Cameroon Guidance Counsellors’ Association');
add('affiliation', '', 'Cameroon Psychology Association');
add('affiliation', '', 'Mental Health Innovations Network');
add('affiliation', '', 'MHPSS Technical Working Group (NW/SW Cameroon)');
add('affiliation', '', 'IJTSRD Editorial Board');
add('affiliation', '', 'CAPMEH Co-Founder');

export const ENTRIES = E;

// ---------- Photos ----------
// settings images: key -> file in seed-assets
export const SETTING_IMAGES = {
  portrait_media_id: 'portrait-azinwi.jpg',
  about_media_id: 'about-azinwi.jpg',
  book_media_id: 'book-signing.jpg',
};
// gallery: [file, caption]
export const GALLERY = [
  ['book-signing.jpg', 'Signing copies of “From Zero to Hero”'],
  ['about-azinwi.jpg', 'Dr AZINWI Terence Niba'],
];
