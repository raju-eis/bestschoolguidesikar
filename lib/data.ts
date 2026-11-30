// Typed port of the original schools-data.js (SCHOOL_DATA + SCHOOL_ENRICHMENT + BLOG_DATA).

export type FeeStatus = 'contact' | 'published';

type SchoolSource = {
  id: string;
  name: string;
  featured?: boolean;
  board: string;
  classes: string;
  area: string;
  address: string;
  phone: string;
  rating: number | null;
  reviews: number;
  type: string;
  feeStatus: FeeStatus;
  website: string;
  /** Path under /public, or null when the school has no usable image. */
  image: string | null;
  summary: string;
  facilities: string[];
  maps: string;
  feeNote?: string;
  reviewsChecked?: string;
  feeYear?: string;
  feeRows?: [string, number][];
  admissionDetail?: string;
  admissionSource?: string;
  feeSummary?: string;
  feeSource?: string;
  hostelDetail?: string;
  hostelSource?: string;
};

export type School = SchoolSource & { slug: string };

export type Blog = {
  id: string;
  category: string;
  label: string;
  title: string;
  readTime: string;
  summary: string;
  sections: [string, string][];
  path?: string;
  seoTitle?: string;
  seoDescription?: string;
  ranking?: string[];
};

const SCHOOL_DATA: SchoolSource[] = [
  {
    id: 'euro-international',
    name: 'Euro International School',
    featured: true,
    board: 'CBSE',
    classes: 'Playgroup to XII',
    area: 'Chandpura',
    address: 'Chandpura Chauraha, near Todi Nagar, Bajaj Gram Sanwali, Sikar',
    phone: '070092 70097',
    rating: 4.6,
    reviews: 438,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://eurointernationalschool.in/',
    image: '/schools/euro.jpg',
    summary:
      'A CBSE school serving Playgroup to Class XII, with skill clubs, AI and coding, laboratories, sports, a digital library and transport.',
    facilities: [
      'Smart classrooms',
      'AI and coding',
      'Science and computer labs',
      'Digital library',
      'Sports complex',
      'Transport',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Euro+International+School+Sikar',
  },
  {
    id: 'vidya-bharati',
    name: 'Vidya Bharati Public School',
    board: 'CBSE',
    classes: 'Primary to XII',
    area: 'Todi Nagar',
    address: 'Todi Nagar, Road Number 3, near Smriti Van, Sikar',
    phone: '093528 12501',
    rating: 4.1,
    reviews: 265,
    type: 'Day and boarding',
    feeStatus: 'contact',
    website: 'http://vps.ac.in/',
    image: '/schools/vidya.jpg',
    summary:
      'A CBSE school with digitally equipped classrooms, year-round activities, hostel provision and student safety facilities.',
    facilities: [
      'Digital classrooms',
      'Hostel',
      'School clinic',
      'CCTV',
      'Activities',
      'Transport',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Vidya+Bharati+Public+School+Sikar',
  },
  {
    id: 'bhartiya-public',
    name: 'Bhartiya Public School',
    board: 'CBSE',
    classes: 'Playgroup to XII',
    area: 'Sanwali Circle',
    address: 'Jaipur-Bikaner Bypass, near Sanwali Circle, Sikar',
    phone: '099833 14521',
    rating: null,
    reviews: 0,
    type: 'Day and boarding',
    feeStatus: 'published',
    website: 'https://bpssikar.org/',
    image: '/schools/bhartiya.webp',
    summary:
      'A CBSE co-educational school with smart classrooms, laboratories, library, sports, arts, transport and separate boarding facilities.',
    facilities: [
      'Smart classrooms',
      'Science and computer labs',
      'Digital library',
      'Sports complex',
      'Hostel',
      'Transport',
    ],
    feeNote:
      'The official site publishes a 2024-25 schedule. Confirm current fees directly with the school.',
    maps: 'https://www.google.com/maps/search/?api=1&query=Bhartiya+Public+School+Sikar',
  },
  {
    id: 'daffodils-world',
    name: 'Daffodils World School',
    board: 'CBSE',
    classes: 'Pre-primary to XII',
    area: 'Sikar',
    address: 'Sikar, Rajasthan',
    phone: '074528 74528',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://daffodilsworldschool.com/',
    image: '/schools/daffodils.jpeg',
    summary:
      'A CBSE school established in 2008, focused on academic learning and holistic development.',
    facilities: ['Classrooms', 'Activities', 'Sports', 'Laboratories', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Daffodils+World+School+Sikar',
  },
  {
    id: 'prince-academy',
    name: 'Prince Academy of Higher Education',
    board: 'CBSE',
    classes: 'Nursery to XII',
    area: 'Palwas Road',
    address: 'Jaipur-Bikaner Bypass, Palwas Road, Sikar',
    phone: '096107 52222',
    rating: 4.7,
    reviews: 410,
    type: 'Day and boarding',
    feeStatus: 'contact',
    website: 'https://princecbse.com/',
    image: null,
    summary:
      'A CBSE school in the Prince Education Hub with a large campus, technology-supported learning and academic programmes.',
    facilities: [
      'Modern campus',
      'Laboratories',
      'Sports',
      'Hostel',
      'Transport',
      'Co-curricular programmes',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Prince+Academy+of+Higher+Education+Sikar',
  },
  {
    id: 'floreto-world',
    name: 'Floreto World School',
    board: 'ICSE / Cambridge',
    classes: 'Pre-primary to XII',
    area: 'Palwas Road',
    address: 'Jaipur-Bikaner National Highway, Palwas Road, Sikar',
    phone: '096107 12222',
    rating: 4.6,
    reviews: 85,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://floretoworldschool.com/',
    image: '/schools/floreto.png',
    summary:
      'An ICSE and Cambridge-oriented school offering global programmes, campus learning and sports facilities.',
    facilities: [
      'ICSE curriculum',
      'Cambridge programmes',
      'Sports',
      'Campus activities',
      'Transport',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Floreto+World+School+Sikar',
  },
  {
    id: 'matrix-city',
    name: 'Matrix High School, City Campus',
    board: 'CBSE',
    classes: 'Middle to XII',
    area: 'Piprali Road',
    address: 'Piprali Road, opposite petrol pump, Sikar',
    phone: '097832 62999',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://matrixhighschool.org/',
    image: '/schools/matrix.webp',
    summary:
      'A CBSE city campus led by an academic team with a focus on structured learning and preparation.',
    facilities: ['Smart classrooms', 'Science labs', 'Sports', 'Academic mentoring', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Matrix+High+School+City+Campus+Sikar',
  },
  {
    id: 'st-marys',
    name: "St. Mary's Senior Secondary School",
    board: 'ICSE',
    classes: 'Primary to XII',
    area: 'Jaipur Road',
    address: 'Jaipur Road, near Circuit House, Sikar',
    phone: '073571 30624',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://stmaryschoolsikar.org/',
    image: '/schools/stmarys.jpg',
    summary:
      'An ICSE English-medium senior secondary school focused on academics, discipline and all-round student development.',
    facilities: ['ICSE curriculum', 'Laboratories', 'Library', 'Activities', 'Sports'],
    maps: 'https://www.google.com/maps/search/?api=1&query=St+Marys+Senior+Secondary+School+Sikar',
  },
  {
    id: 'navjeevan-cbse',
    name: 'Navjeevan CBSE School',
    board: 'CBSE',
    classes: 'Pre-primary to XII',
    area: 'Jaipur-Jhunjhunu Bypass',
    address: 'Vrindavan City, Jaipur-Jhunjhunu Bypass Road, Sikar',
    phone: '097999 01555',
    rating: null,
    reviews: 0,
    type: 'Day boarding',
    feeStatus: 'contact',
    website: 'https://navjeevanacademy.com/',
    image: '/schools/navjeevan-cbse.jpeg',
    summary:
      'A co-educational CBSE day-boarding school with academic programmes and a broad activity environment.',
    facilities: ['Day boarding', 'Laboratories', 'Sports', 'Activities', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Navjeevan+CBSE+School+Sikar',
  },
  {
    id: 'navjeevan-science',
    name: 'Navjeevan Science School',
    board: 'RBSE',
    classes: 'IX to XII',
    area: 'Piprali Road',
    address: 'Sikar, Rajasthan',
    phone: '088904 58888',
    rating: null,
    reviews: 0,
    type: 'Day and residential',
    feeStatus: 'contact',
    website: 'https://navjeevanschoolsikar.com/',
    image: '/schools/navjeevan-science.jpg',
    summary:
      'A state-board senior school in Sikar with an emphasis on science education and senior-secondary preparation.',
    facilities: ['Science learning', 'Academic mentoring', 'Hostel', 'Transport', 'Sports'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Navjeevan+Science+School+Sikar',
  },
  {
    id: 'matrix-residential',
    name: 'Matrix High School, Residential Campus',
    board: 'CBSE',
    classes: 'Middle to XII',
    area: 'Jaipur-Bikaner Bypass',
    address: 'Piplya Nagar, Malkera, Jaipur-Bikaner Bypass, Sikar',
    phone: '01572 299 956',
    rating: 4.7,
    reviews: 253,
    type: 'Residential',
    feeStatus: 'contact',
    website: 'https://matrixhighschool.org/',
    image: '/schools/matrix.webp',
    summary:
      'A co-educational CBSE English-medium residential campus with indoor and outdoor sports facilities.',
    facilities: [
      'Residential campus',
      'Science labs',
      'Indoor sports',
      'Outdoor sports',
      'Academic mentoring',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Matrix+High+School+Residential+Campus+Sikar',
  },
  {
    id: 'swami-keshwanand',
    name: 'Swami Keshwanand School',
    board: 'CBSE',
    classes: 'Pre-primary to XII',
    area: 'Bhadhadar',
    address: 'NH-52, Bhadhadar, Sikar',
    phone: '098292 19402',
    rating: 4.3,
    reviews: 198,
    type: 'Day and boarding',
    feeStatus: 'contact',
    website: 'https://keshwanandschool.com/',
    image: '/schools/keshwanand.jpg',
    summary:
      'A CBSE school with hostel facilities, sports academy programmes and a technology-supported campus.',
    facilities: ['Hostel', 'Sports academy', 'Smart campus', 'Laboratories', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Swami+Keshwanand+School+Sikar',
  },
  {
    id: 'bhartiya-sainik',
    name: 'Bhartiya Sainik School',
    board: 'CBSE / Sainik',
    classes: 'VI to XII',
    area: 'Sanwali Circle',
    address: 'Jaipur-Bikaner Bypass, near Sanwali Circle, Sikar',
    phone: '092510 05993',
    rating: 4.0,
    reviews: 70,
    type: 'Residential',
    feeStatus: 'contact',
    website: 'https://sainik.bpssikar.org/',
    image: '/schools/bhartiya.webp',
    summary:
      'A residential Sainik School programme associated with Bhartiya Public School, with structured routines and campus facilities.',
    facilities: [
      'Residential programme',
      'Sports',
      'NCC-oriented environment',
      'Laboratories',
      'Library',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Bhartiya+Sainik+School+Sikar',
  },
  {
    id: 'prince-school',
    name: 'Prince School',
    board: 'RBSE',
    classes: 'Nursery to XII',
    area: 'Sikar',
    address: 'Sikar, Rajasthan',
    phone: '096106 92222',
    rating: 4.8,
    reviews: 184,
    type: 'Day and residential',
    feeStatus: 'contact',
    website: 'https://princeschoolsikar.com/',
    image: null,
    summary:
      'An RBSE school with day-scholar and residential options, experienced teachers and co-curricular programmes.',
    facilities: ['RBSE curriculum', 'Residential option', 'Laboratories', 'Sports', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Prince+School+Sikar',
  },
  {
    id: 'prince-sainik',
    name: 'Prince Sainik School',
    board: 'CBSE / Sainik',
    classes: 'VI to XII',
    area: 'Palwas Road',
    address: 'Palwas Road, Sikar',
    phone: '096108 72222',
    rating: 4.9,
    reviews: 304,
    type: 'Residential',
    feeStatus: 'contact',
    website: 'https://princesainikschool.com/',
    image: '/schools/prince-sainik.png',
    summary:
      'A residential Sainik School environment with academics, physical training and campus activities.',
    facilities: [
      'Residential campus',
      'Physical training',
      'Sports',
      'Library',
      'Structured routine',
    ],
    maps: 'https://www.google.com/maps/search/?api=1&query=Prince+Sainik+School+Sikar',
  },
  {
    id: 'mhs-world',
    name: 'MHS World School',
    board: 'RBSE',
    classes: 'Pre-primary to XII',
    area: 'Piprali Road',
    address: 'Piprali Road, near Saket City, Sikar',
    phone: '092160 61999',
    rating: 4.9,
    reviews: 140,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://mhsworldschool.org/',
    image: '/schools/mhs-world.webp',
    summary:
      'An RBSE school on Piprali Road offering classroom learning, activities and campus facilities.',
    facilities: ['RBSE curriculum', 'Activities', 'Sports', 'Transport', 'Classrooms'],
    maps: 'https://www.google.com/maps/search/?api=1&query=MHS+World+School+Sikar',
  },
  {
    id: 'prince-rbse-piprali',
    name: 'Prince RBSE School, Piprali Road Campus',
    board: 'RBSE',
    classes: 'Nursery to XII',
    area: 'Piprali Road',
    address: 'Jaipur-Jhunjhunu Bypass, near Piprali Circle, Sikar',
    phone: '096106 42222',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://princeschoolsikar.com/',
    image: null,
    summary:
      'A Prince School RBSE campus near Piprali Circle with academic and co-curricular programmes.',
    facilities: ['RBSE curriculum', 'Laboratories', 'Sports', 'Transport', 'Activities'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Prince+RBSE+School+Piprali+Road+Sikar',
  },
  {
    id: 'vinayak-school',
    name: 'Vinayak School',
    board: 'RBSE',
    classes: 'Primary to XII',
    area: 'Rani Sati Road',
    address: 'Rani Sati Road, Sikar',
    phone: '094140 38240',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://vinayakschoolsikar.com/',
    image: '/schools/vinayak.jpg',
    summary: 'A secondary school on Rani Sati Road serving families in central Sikar.',
    facilities: ['Classrooms', 'Activities', 'Sports', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Vinayak+School+Sikar',
  },
  {
    id: 'tagore-international',
    name: 'Tagore International School',
    board: 'CBSE / RBSE',
    classes: 'Pre-primary to XII',
    area: 'Bhadwasi Road',
    address: 'Kudli, Bhadwasi Road, near Mayur Garden, Sikar',
    phone: '080947 70888',
    rating: 4.8,
    reviews: 94,
    type: 'Day and boarding',
    feeStatus: 'published',
    website: 'https://tagoreedu.in/',
    image: '/schools/tagore.jpg',
    summary:
      'A co-educational school serving pre-primary to Class XII with CBSE and RBSE programmes, hostel, labs, sports and smart classrooms.',
    facilities: [
      'Smart classrooms',
      'Science and computer labs',
      'Library',
      'Sports',
      'Hostel',
      'Transport',
    ],
    feeNote:
      'The official site publishes a 2024-25 schedule. Confirm current fees directly with the school.',
    maps: 'https://www.google.com/maps/search/?api=1&query=Tagore+International+School+Sikar',
  },
  {
    id: 'lbs-school',
    name: 'Lal Bahadur Shastri Senior Secondary School',
    board: 'RBSE',
    classes: 'Primary to XII',
    area: 'Shanti Nagar',
    address: 'Ward 26, Shanti Nagar, near Bus Depot, Devipura, Sikar',
    phone: '094610 44477',
    rating: null,
    reviews: 0,
    type: 'Day school',
    feeStatus: 'contact',
    website: 'https://lbsschoolsikar.com/',
    image: '/schools/lbs.webp',
    summary:
      'A senior secondary school in Devipura with a holistic education approach across academic, social and creative development.',
    facilities: ['Classrooms', 'Activities', 'Sports', 'Academic support', 'Transport'],
    maps: 'https://www.google.com/maps/search/?api=1&query=Lal+Bahadur+Shastri+Senior+Secondary+School+Sikar',
  },
];

const SCHOOL_ENRICHMENT: Record<string, Partial<SchoolSource>> = {
  'euro-international': {
    reviews: 488,
    reviewsChecked: '5 October 2026',
    feeYear: '2026-27',
    feeRows: [
      ['Playgroup-UKG', 70000],
      ['I-II', 80000],
      ['III-V', 87000],
      ['VI-VIII', 95000],
      ['IX', 101000],
      ['X', 106000],
      ['XI', 122000],
      ['XII', 134000],
    ],
    admissionDetail:
      'The official admissions page requests birth and address proof, Aadhaar copies, photographs, previous report cards and a transfer certificate where applicable. Grade I to XII applicants take a written entrance examination.',
    admissionSource: 'https://www.eurointernationalschool.in/admissions',
    feeStatus: 'published',
    feeSummary:
      '2026-27 tuition: ₹70,000 for Playgroup to UKG, ₹80,000 for I-II, rising by class to ₹1,34,000 for XII. Confirm extras with admissions.',
    feeSource: 'https://www.eurointernationalschool.in/admissions',
    hostelDetail:
      'The reviewed official admission page describes Euro as a day school. Ask directly about any residential arrangement.',
    facilities: [
      'Smart classrooms',
      'AI and coding',
      'Science and computer labs',
      'Digital library',
      'Sports complex',
      'Transport',
      'Skill clubs',
    ],
  },
  'daffodils-world': {
    reviewsChecked: '5 October 2026',
    feeYear: '2026-27',
    feeRows: [
      ['Nursery-Prep', 70000],
      ['I-II', 80000],
      ['III-V', 87000],
      ['VI-VIII', 95000],
      ['IX', 101000],
      ['X', 106000],
      ['XI', 122000],
      ['XII', 134000],
    ],
    address: 'Jeevan Nagar, Sanwali Road, Sikar',
    feeStatus: 'published',
    feeSummary:
      '2026-27 tuition: ₹70,000 for Nursery to Prep, ₹80,000 for I-II, rising by class to ₹1,34,000 for XII. Registration, transport, books and uniforms may add cost.',
    feeSource:
      'https://daffodilsworldschool.com/wp-content/uploads/2026/03/Fee-Structure-for-2026-27.pdf',
    hostelDetail:
      'No hostel provision was identified on the official pages reviewed. Confirm directly if required.',
  },
  'matrix-residential': {
    reviews: 256,
    reviewsChecked: '5 October 2026',
    feeYear: '2026-27',
    feeRows: [
      ['Playgroup-Prep', 65000],
      ['I-II', 70000],
      ['III-V', 75000],
      ['VI-VIII', 84000],
      ['IX', 93000],
      ['X', 99000],
      ['XI', 113000],
      ['XII', 120000],
    ],
    classes: 'Playgroup to XII',
    feeStatus: 'published',
    feeSummary:
      '2026-27 tuition: ₹65,000 for Playgroup to Prep, ₹70,000 for I-II, rising to ₹1,20,000 for XII. Hostel is charged separately.',
    feeSource: 'https://www.matrixhighschool.org/fee-structure',
    hostelDetail:
      'Separate girls and boys hostels offer two or three bed air-cooled rooms, study space, meals and medical support. The 2026-27 published hostel schedule begins at ₹1,30,000 annually for some room and class combinations.',
    hostelSource: 'https://www.matrixhighschool.org/high-quality-hostels/',
    facilities: [
      'Residential campus',
      'Science and computer labs',
      'Library',
      'Swimming and outdoor sports',
      'Study mentoring',
      'Transport',
    ],
  },
  'prince-academy': {
    reviews: 438,
    reviewsChecked: '5 October 2026',
    feeSummary:
      'A current official class-wise schedule was not located. Request tuition, registration, transport and hostel charges directly from Prince Academy.',
    hostelDetail:
      'The Prince Academy prospectus describes separate girls and boys hostels with double, triple and quadruple rooms and adult residential staff. Confirm current availability and fees.',
    hostelSource: 'https://princecbse.com/images/CBSE-Prospectus-2023.pdf',
  },
  'bhartiya-public': {
    reviewsChecked: '5 October 2026',
    feeYear: '2025-26',
    feeRows: [
      ['Playgroup', 45000],
      ['Nursery-KG', 55000],
      ['I-II', 68000],
      ['III-V', 71000],
      ['VI-VIII', 81000],
      ['IX', 87000],
      ['X', 95000],
      ['XI', 109000],
      ['XII', 117000],
    ],
    admissionDetail:
      'The official admission page describes kindergarten entry based on available seats and an entrance assessment for Class I onwards. It requests photographs, birth proof, previous marksheets and a school leaving certificate where applicable. Confirm the current dates and process.',
    admissionSource: 'https://bpssikar.org/admission.aspx',
    feeSummary:
      'The official 2025-26 chart lists tuition from ₹45,000 for Playgroup to ₹1,17,000 for XII. Hostel, registration and transport are separate. Ask for the 2026-27 schedule.',
    feeSource: 'https://www.bpssikar.org/school-docs/fee-chart.pdf',
    hostelDetail:
      'The official site describes separate boys and girls boarding blocks. Its 2025-26 hostel schedule varies by class and room type, from ₹1,30,000 to ₹1,78,000 annually.',
    hostelSource: 'https://bpssikar.org/Hostel.aspx',
  },
  'tagore-international': {
    reviews: 110,
    reviewsChecked: '5 October 2026',
    feeSummary:
      'The official fee page publishes registration and refundable caution charges of ₹2,000 each, plus school and hostel schedules. Confirm the session and class-wise totals before applying.',
    feeSource: 'https://tagoreedu.in/fee-structure',
    hostelDetail:
      'The official boarding page describes separate boys and girls accommodation, residential staff, meals, sports and extra academic support. Confirm the room, supervision and fee arrangement for your child.',
    hostelSource: 'https://tagoreedu.in/boarding',
  },
  'st-marys': {
    board: 'CISCE (ICSE / ISC)',
    classes: 'Nursery to XII',
    summary:
      'A Christian co-educational CISCE school founded in 1990 near Circuit House on Jaipur Road, offering Nursery to XII with classroom technology, student leadership, performing arts and collaborative learning.',
    facilities: [
      'Classroom technology',
      'Student leadership',
      'Performing arts',
      'Collaborative learning spaces',
      'Library',
    ],
    admissionDetail:
      'The school lists entrance assessment, interview and seat availability as admission conditions. Nursery requires a minimum age of three. The published guidelines state that fresh admissions are not taken in Classes X and XII.',
    admissionSource: 'https://stmaryschoolsikar.org/admission-procedure',
  },
  'vidya-bharati': {
    reviews: 266,
    reviewsChecked: '5 October 2026',
    feeSummary:
      'An older 2019-20 official school and hostel chart is available. It should not be used as a current fee quote. Request the latest tuition, boarding and transport schedule.',
    feeSource: 'https://vps.ac.in/CBSE%20Fees%20Chart%202019-20.pdf',
    hostelDetail:
      'The official fee document describes boarding for boys and girls. Current room choices, supervision, medical care and boarding charges need direct confirmation.',
  },
  'floreto-world': {
    rating: 4.7,
    reviews: 92,
    reviewsChecked: '5 October 2026',
    classes: 'Early years to XI, confirm current grades',
    summary:
      'A school on Palwas Road offering Cambridge early years and primary learning alongside CISCE classes. The official campus pages list science labs, AI and robotics, a library, arts spaces and indoor and outdoor sport.',
    facilities: [
      'Cambridge and CISCE programmes',
      'AI and robotics lab',
      'Science labs',
      'Library',
      'Theatre, art and music',
      'Gymnasium and outdoor sports',
    ],
    feeSource: 'https://floretoworldschool.com/fee-structure.php',
    feeSummary:
      'The official fee page displays a fee chart as an image. Confirm the applicable curriculum, grade, session and extra charges directly with admissions.',
  },
  'swami-keshwanand': {
    board: 'CBSE / RBSE',
    classes: 'Nursery to XII',
    summary:
      'A school on NH-52 at Bhadhadar offering CBSE and RBSE programmes from Nursery to XII. Its official site describes smart classrooms, a sports academy, boarding and structured academic mentoring.',
    hostelDetail:
      'Official pages describe separate girls and boys hostels with wardens, structured study hours, meals and health support. Ask about room availability and the current annual boarding cost.',
    hostelSource: 'https://www.keshwanandschool.com/home/home/1',
    facilities: [
      'Smart classrooms',
      'Science and computer labs',
      'Library',
      'Sports academy',
      'Boarding and supervised study',
      'Transport',
    ],
  },
  'prince-school': { reviews: 217, reviewsChecked: '5 October 2026' },
  'bhartiya-sainik': { reviews: 72, reviewsChecked: '5 October 2026' },
  'matrix-city': { reviewsChecked: '5 October 2026' },
};
SCHOOL_DATA.forEach((school) => Object.assign(school, SCHOOL_ENRICHMENT[school.id] || {}));

const BLOG_DATA: Blog[] = [
  {
    id: 'compare-schools',
    category: 'planning',
    label: 'Decision guide',
    title: 'How to compare schools without getting overwhelmed',
    seoTitle: 'How to Compare Schools in Sikar Without Stress',
    seoDescription:
      'A practical scorecard for Sikar parents: compare academics, travel, fees, facilities and your child\'s needs, then shortlist and verify with each school.',
    readTime: '7 min read',
    summary:
      "A practical scorecard for academics, travel, fees, facilities and your child's needs.",
    sections: [
      [
        'Start with your child',
        'Write down the three conditions that matter most for your child. These might be teaching support, commute time, sports, subject choices or a calmer campus.',
      ],
      [
        'Compare the same facts',
        'Use one checklist for every school. Record board, classes, current fees, travel time, facilities and admission steps before you rank anything.',
      ],
      [
        'Visit with questions',
        'Ask how classes are taught, how progress is shared, what is included in fees and how the school handles safety, transport and student support.',
      ],
      [
        'Shortlist, then verify',
        'Choose two or three schools for a final visit. Confirm current fees and admission dates directly with each school before applying.',
      ],
    ],
  },
  {
    id: 'school-visit-questions',
    category: 'planning',
    label: 'School visits',
    title: 'What to ask during a school visit',
    seoTitle: 'Questions to Ask on a School Visit in Sikar',
    seoDescription:
      'What to ask on a school visit in Sikar: class size, teacher continuity, safety, transport and the full annual cost, including books, uniforms and exams.',
    readTime: '6 min read',
    summary: 'Questions that reveal how the school works beyond the brochure.',
    sections: [
      [
        'Inside the classroom',
        'Ask about class size, teacher continuity, homework expectations and how the school supports a student who needs extra help.',
      ],
      [
        'Safety and transport',
        'Check entry controls, visitor procedures, transport supervision, first aid and how parents are contacted during an incident.',
      ],
      [
        'Fees and extras',
        'Ask for the full annual cost, including transport, books, uniforms, activities, exams and refundable deposits.',
      ],
    ],
  },
  {
    id: 'compare-fees',
    category: 'fees',
    label: 'Fees',
    title: 'How to compare school fees fairly',
    seoTitle: 'How to Compare School Fees in Sikar Fairly',
    seoDescription:
      'Compare school fees in Sikar fairly: add tuition, admission, transport, books and uniforms into one annual total, then confirm the current fee schedule.',
    readTime: '5 min read',
    summary: 'Turn fee sheets into a realistic annual family budget.',
    sections: [
      [
        'Use the annual total',
        'Add tuition, admission charges, transport, books, uniforms, activities and any recurring technology or examination costs.',
      ],
      [
        'Check the year',
        'A fee sheet from a previous session is useful context, but it is not a current quote. Ask the school to confirm the active schedule.',
      ],
      [
        'Compare what is included',
        'A higher headline fee may include services that another school charges separately. Compare like with like.',
      ],
    ],
  },
  {
    id: 'cbse-rbse',
    category: 'boards',
    label: 'Boards',
    title: 'CBSE or RBSE: a parent-friendly guide',
    seoTitle: 'CBSE vs RBSE: A Board Guide for Sikar Parents',
    seoDescription:
      'CBSE or RBSE in Sikar? A parent guide to weighing curriculum, teaching pace, language comfort and future plans, and verifying a school\'s affiliation.',
    readTime: '6 min read',
    summary: 'Understand the board choice through curriculum, language and future plans.',
    sections: [
      [
        'Look at learning fit',
        'Consider the teaching pace, subject structure, language comfort and the support your child needs.',
      ],
      [
        'Think beyond the label',
        'Board affiliation matters, but teacher quality, school culture, commute and student support shape the everyday experience.',
      ],
      [
        'Verify current affiliation',
        "Use the school's official disclosures or the relevant board directory before admission.",
      ],
    ],
  },
  {
    id: 'admission-documents',
    category: 'admissions',
    label: 'Admissions',
    title: 'Preparing documents for school admission',
    seoTitle: 'School Admission Documents Checklist for Sikar',
    seoDescription:
      'A school admission checklist for Sikar parents: birth certificate, photographs, address proof, report cards, transfer certificate and school forms.',
    readTime: '4 min read',
    summary: 'A simple folder checklist for smoother applications.',
    sections: [
      [
        'Common documents',
        'Keep copies of the birth certificate, recent photographs, address proof, previous report cards and transfer certificate if applicable.',
      ],
      [
        'Confirm school-specific needs',
        'Schools can request additional forms or assessments. Ask the admissions office for the current checklist and deadlines.',
      ],
    ],
  },
  {
    id: 'school-commute',
    category: 'planning',
    label: 'Planning',
    title: 'How far is too far for a school commute?',
    seoTitle: 'How Far Is Too Far? School Commutes in Sikar',
    seoDescription:
      'Choosing a school in Sikar? Test the real commute in school traffic and weigh travel time against sleep, play, family time and after-school activities.',
    readTime: '5 min read',
    summary: 'Balance travel time, routine, sleep and after-school activities.',
    sections: [
      [
        'Measure the real trip',
        'Test the route during school traffic hours and include pickup waiting time, not only the map estimate.',
      ],
      [
        'Protect the daily routine',
        'A longer commute can reduce sleep, play and family time. Compare the trade-off with the school benefits.',
      ],
    ],
  },
];

// Public article paths are permanent. Keep them unchanged when updating titles or content.
BLOG_DATA.unshift(
  {
    id: 'top-10-sikar',
    category: 'schools',
    label: 'School comparisons',
    title: 'Top 10 Schools in Sikar 2026',
    path: 'top-10-schools-in-sikar',
    seoTitle: 'Top 10 Schools in Sikar 2026: Fees, Boards & Boarding',
    seoDescription:
      'Explore the top 10 schools in Sikar for 2026. Compare boards, fees, boarding, facilities and review snapshots with links to official school sources.',
    readTime: '12 min read',
    summary:
      'A consistent look at ten Sikar schools, including fees, boarding, facilities and public review snapshots.',
    sections: [
      [
        'How this list works',
        'This is an editorial shortlist to help families begin research. The order is not a measured league table. Every school below uses the same information fields, with gaps made explicit. Visit and compare schools for your own child before deciding.',
      ],
    ],
    ranking: [
      'euro-international',
      'daffodils-world',
      'bhartiya-public',
      'matrix-residential',
      'prince-academy',
      'tagore-international',
      'st-marys',
      'vidya-bharati',
      'floreto-world',
      'swami-keshwanand',
    ],
  },
  {
    id: 'best-school-sikar',
    category: 'schools',
    label: 'School comparisons',
    title: 'Best School in Sikar',
    path: 'best-school-in-sikar',
    seoTitle: 'Best School in Sikar: 5 Schools Compared on Fees & Boards',
    seoDescription:
      'Find the best school in Sikar for your child. Explore five schools with consistent details on boards, fees, boarding, facilities and parent review snapshots.',
    readTime: '8 min read',
    summary:
      'Five options side by side, with the same facts for each school and links to official sources.',
    sections: [
      [
        'Finding the best fit',
        'There is no single best school for every child. Use this five-school starting list to compare curriculum, location, fees, boarding and facilities, then visit the schools that suit your family.',
      ],
    ],
    ranking: [
      'euro-international',
      'daffodils-world',
      'matrix-residential',
      'prince-academy',
      'bhartiya-public',
    ],
  },
);

/** Intrinsic pixel sizes of the files in /public/schools (measured with sips). */
export const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  '/schools/bhartiya.webp': { width: 1665, height: 600 },
  '/schools/daffodils.jpeg': { width: 2560, height: 934 },
  '/schools/euro.jpg': { width: 1120, height: 700 },
  '/schools/floreto.png': { width: 1074, height: 1007 },
  '/schools/keshwanand.jpg': { width: 1350, height: 500 },
  '/schools/lbs.webp': { width: 1920, height: 700 },
  '/schools/matrix.webp': { width: 1920, height: 426 },
  '/schools/mhs-world.webp': { width: 1920, height: 525 },
  '/schools/navjeevan-cbse.jpeg': { width: 1920, height: 720 },
  '/schools/navjeevan-science.jpg': { width: 1252, height: 826 },
  '/schools/prince-sainik.png': { width: 3086, height: 2186 },
  '/schools/stmarys.jpg': { width: 650, height: 337 },
  '/schools/tagore.jpg': { width: 1920, height: 710 },
  '/schools/vidya.jpg': { width: 650, height: 70 },
  '/schools/vinayak.jpg': { width: 1000, height: 666 },
};

/** Logo banners that must not be cropped. */
export const CONTAIN_IMAGES = new Set(['/schools/vidya.jpg']);

export function toSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/['’.,]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') + '-sikar'
  );
}

export const SCHOOLS: School[] = SCHOOL_DATA.map((school) => ({ ...school, slug: toSlug(school.name) }));
export const BLOGS: Blog[] = BLOG_DATA;

// Self-check at build time: every slug must be unique, and the documented examples must hold.
if (new Set(SCHOOLS.map((s) => s.slug)).size !== SCHOOLS.length) throw new Error('Duplicate school slug');
if (toSlug("St. Mary's Senior Secondary School") !== 'st-marys-senior-secondary-school-sikar')
  throw new Error('toSlug regression');

export const DEFAULT_COMPARE_IDS = ['euro-international', 'matrix-residential', 'prince-academy'];

export const getSchoolBySlug = (slug: string) => SCHOOLS.find((s) => s.slug === slug);
export const getSchoolById = (id: string) => SCHOOLS.find((s) => s.id === id);
export const schoolPath = (s: Pick<School, 'slug'>) => `/school/${s.slug}`;

export const getBlog = (id: string) => BLOGS.find((b) => b.id === id);
export const articlePath = (b: Blog) => (b.path ? `/${b.path}` : `/blogs/${b.id}`);

export function reviewDate(school: School): string {
  return school.reviewsChecked || '26 September 2026';
}

export const isBoarding = (s: School) => {
  const type = s.type.toLowerCase();
  return type.includes('boarding') || type.includes('residential');
};

/** Featured first, then most reviewed (the directory's default order). */
export function directoryOrder(list: School[], sort: string = 'popular'): School[] {
  return list.slice().sort((a, b) => {
    if (a.featured) return -1;
    if (b.featured) return 1;
    if (sort === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sort === 'name') return a.name.localeCompare(b.name);
    return (b.reviews || 0) - (a.reviews || 0);
  });
}

export function feeText(s: School): string {
  return (
    s.feeSummary ||
    s.feeNote ||
    'A current class-wise fee schedule was not available from the official pages reviewed. Ask for tuition, one-time charges, transport, books, uniform and hostel fees where relevant.'
  );
}
