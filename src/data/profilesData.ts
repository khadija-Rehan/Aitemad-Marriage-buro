export type ProfileCategoryId =
  | 'engineer'
  | 'doctor'
  | 'business_finance'
  | 'graduates';

export interface RishtaProfile {
  code: string;
  category: ProfileCategoryId;
  categoryLabel: string;
  gender: 'Groom' | 'Bride';
  displayName: string;
  age: string;
  height: string;
  maritalStatus: string;
  education: string;
  profession: string;
  sectCaste: string;
  residence: string;
  familyDetails: string;
  requirements: string;
}

export const PROFILE_CATEGORIES: {
  id: ProfileCategoryId;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'engineer',
    title: 'Engineers & IT Professionals',
    subtitle: 'Qualified engineering & technology proposals',
  },
  {
    id: 'doctor',
    title: 'Doctors & Medical',
    subtitle: 'Healthcare & pharmacy professionals',
  },
  {
    id: 'business_finance',
    title: 'Business, Finance & CA',
    subtitle: 'Chartered accountants, ACCA & established business families',
  },
  {
    id: 'graduates',
    title: 'Graduates & Overseas Families',
    subtitle: 'Educated local & settled overseas proposals',
  },
];

export const RISHTA_PROFILES: RishtaProfile[] = [
  // ---- 1. ENGINEERS & IT ----
  {
    code: 'ATD-101',
    category: 'engineer',
    categoryLabel: 'Engineer & IT',
    gender: 'Groom',
    displayName: 'Muhammad Usama',
    age: '28 Years',
    height: '5\'8"',
    maritalStatus: 'Single',
    education:
      'Qualified Engineer (Lahore) & Masters in Business Management (Birmingham University, UK)',
    profession: 'Works for Amazon (England, UK — Graduate Visa)',
    sectCaste: 'Sunni (5x Prayer, Beard) • Mughal',
    residence:
      'England, UK (Family origin: Cantt, Lahore; 1 Kanal house Walton Road + 2.5 Marla house & shop in Shalmi)',
    familyDetails:
      'Father: Own printing business in Lahore • Mother: Housewife • 2 unmarried brothers (studying) • 1 younger sister (Doctor, married in Glasgow)',
    requirements: 'Contact Mr. Rehan for family discussion & match details.',
  },
  {
    code: 'ATD-102',
    category: 'engineer',
    categoryLabel: 'Engineer & IT',
    gender: 'Groom',
    displayName: 'Abdullah',
    age: '25 Years',
    height: '5\'7"',
    maritalStatus: 'Single',
    education: 'BBA',
    profession: 'IT Support Engineer in Gulberg, Lahore (80k/month)',
    sectCaste: 'Sunni • Mughal',
    residence: 'Own 5 Marla house — Canal Bank, Lahore',
    familyDetails:
      'Father: Administrator, Lahore Center (Abid Market) • 1 brother, 4 sisters (2 sisters married)',
    requirements:
      'Age 20–22 • Height 5\'4" • Intermediate • Small family • Lahore',
  },

  // ---- 2. DOCTORS & MEDICAL ----
  {
    code: 'ATD-103',
    category: 'doctor',
    categoryLabel: 'Doctor / Pharmacy',
    gender: 'Groom',
    displayName: 'Verified Candidate',
    age: '26 Years',
    height: '5\'7"',
    maritalStatus: 'Never Married',
    education: 'Pharm-D (Doctor of Pharmacy)',
    profession:
      'Hospital Pharmacist (Renowned Lahore Hospital) + Real Estate & Construction business',
    sectCaste: 'Quran-o-Sunnah • Arain',
    residence:
      'Own 15 Marla house (+10 Marla new house under construction) — Nabi Park, Ravi Road, Lahore',
    familyDetails:
      'Father: Own Diesel Lab business (Truck Adda) + rental income • Mother: Housewife • Eldest of 3 siblings: 1 sister (Nutritionist, engaged), 1 younger brother (FSc Pre-Medical)',
    requirements:
      'Age 20–26 • Never married • Educated, good looking & moderately religious • Quran-o-Sunnah • Lahore / Islamabad or nearby',
  },

  // ---- 3. BUSINESS, FINANCE & CA ----
  {
    code: 'ATD-104',
    category: 'business_finance',
    categoryLabel: 'Finance & Business',
    gender: 'Groom',
    displayName: 'M. Ubaid Ullah',
    age: '23 Years (DOB: 10-12-2003)',
    height: '5\'8"',
    maritalStatus: 'Single',
    education: 'O/A Levels (Beaconhouse) & ACCA (SKANS)',
    profession: 'Own Business',
    sectCaste: 'Sunni • Arain',
    residence: 'Own 1 Kanal house — Phase 5, DHA, Lahore',
    familyDetails:
      'Father: Businessman • Mother: Housewife • 2 sisters (Elder: Town Planner, married in London; Younger: Dietitian, engaged) • 1 younger brother (Pre-Medical)',
    requirements: 'Educated and religious girl (preferably Hijabi).',
  },
  {
    code: 'ATD-105',
    category: 'business_finance',
    categoryLabel: 'Finance & CA',
    gender: 'Bride',
    displayName: 'Verified Candidate',
    age: '25 Years',
    height: '5\'6"',
    maritalStatus: 'Unmarried',
    education: 'CA Finalist',
    profession: 'Articles Training (Chartered Accountancy)',
    sectCaste: 'Quran, Sunnat & Hadith • Rajpoot',
    residence: 'Own 12 Marla house — Johar Town, Lahore',
    familyDetails:
      'Father: Quality Assurance Consultant & Visiting University Faculty • Mother: Housewife • 1 brother (unmarried), 3 sisters (1 married)',
    requirements:
      'Height 5\'7"+ • Preferably Qualified CA or professional degree holder • Lahore • Quran-o-Sunnat & Hadith (except Kakaizai, Yousafzai & Syed)',
  },
  {
    code: 'ATD-106',
    category: 'business_finance',
    categoryLabel: 'Own Business',
    gender: 'Groom',
    displayName: 'Usman Saleem',
    age: '26 Years',
    height: '5\'8"',
    maritalStatus: 'Single',
    education: 'I.Com',
    profession:
      'Business (Exercise machines sale & purchase, Gulberg Main Market)',
    sectCaste: 'Ahl-e-Sunnat • Yousafzai (Urdu Speaking)',
    residence: 'Own house — Sally Town Society (near Askari 10), Lahore',
    familyDetails:
      'Father: Late • Mother: Widowed • 2 brothers (1 married), 2 sisters (2 married)',
    requirements: 'Caste: Any • Maslak: Ahl-e-Sunnat',
  },
  {
    code: 'ATD-107',
    category: 'business_finance',
    categoryLabel: 'Management & UK',
    gender: 'Groom',
    displayName: 'Verified Candidate',
    age: '29 Years',
    height: '5\'8"',
    maritalStatus: 'Single',
    education:
      'MSc Management & Digital Marketing (Univ. of Hertfordshire, UK), MS Management Sciences (Riphah), BS CS (UOL)',
    profession: 'Full-Time Security (Will\'s Company) & Part-Time (UK)',
    sectCaste: 'Sunni • Arain',
    residence: 'Reading, UK & Own house in Faisal Town, Lahore',
    familyDetails:
      'Father: Private Job • Mother: Former Teacher • 1 younger sister (BS Home Economics, married)',
    requirements: 'Age 24–27 • Height 5\'5" • Arain • Masters qualification',
  },

  // ---- 4. GRADUATES & OVERSEAS FAMILIES ----
  {
    code: 'ATD-108',
    category: 'graduates',
    categoryLabel: 'Graduate • UAE',
    gender: 'Groom',
    displayName: 'Naeem Mairaj',
    age: '27 Years',
    height: '5\'7"',
    maritalStatus: 'Single',
    education: 'Graduate in Political Science',
    profession: 'Working & Living in Sharjah, UAE (Couple will stay in UAE)',
    sectCaste: 'Ahl-e-Sunnat • Arain',
    residence: 'Sharjah, UAE & Lahore (10 Acres agricultural land, dairy farm & housing society)',
    familyDetails:
      'Father: Landlord • Mother: Housewife • 4 sisters (Pharmacist, Pathologist, 2 Nutritionists — all married) • 4 brothers (MBA Bank Branch Manager, Own Paint Factory, Student)',
    requirements: 'Wife will live together with husband in Sharjah, UAE.',
  },
  {
    code: 'ATD-109',
    category: 'graduates',
    categoryLabel: 'Gold Medalist',
    gender: 'Bride',
    displayName: 'Sobia Razzaq',
    age: '26 Years',
    height: '5\'11"',
    maritalStatus: 'Unmarried',
    education:
      'BS Applied Arts (Gold Medal 2025) — University of Home Economics, Lahore',
    profession: 'Educated Graduate',
    sectCaste: 'Sunni • Mughal',
    residence: 'Al Ahmed Garden, Manawa, Lahore',
    familyDetails: 'Parents • 5 siblings: 4 brothers (3 married), 1 unmarried sister',
    requirements: 'Contact Mr. Rehan for suitable match details.',
  },
  {
    code: 'ATD-110',
    category: 'graduates',
    categoryLabel: 'Graduate',
    gender: 'Bride',
    displayName: 'Darakhshan Eman',
    age: '22 Years',
    height: '5\'6"',
    maritalStatus: 'Single',
    education: 'Bachelors in Applied Psychology & English Literature (Completed)',
    profession: 'Recent Graduate',
    sectCaste: 'Sunni • Rajpoot',
    residence: 'Own house — Garhi Shahu, Lahore',
    familyDetails: 'No brothers • 2 unmarried sisters',
    requirements: 'Contact Mr. Rehan for family discussion.',
  },
  {
    code: 'ATD-111',
    category: 'graduates',
    categoryLabel: 'BS CS (PU)',
    gender: 'Bride',
    displayName: 'Verified Candidate',
    age: '35 Years',
    height: '5\'2"',
    maritalStatus: 'Single',
    education: 'BS Computer Science (Punjab University)',
    profession: 'Educated Graduate',
    sectCaste: 'Sunni • Awan',
    residence: 'Own 3 Kanal house — New Garden Town, Lahore',
    familyDetails:
      'Father: Businessman • Mother: Housewife • 3 brothers (2 married), 0 sisters',
    requirements: 'Contact Mr. Rehan for suitable proposal details.',
  },
  {
    code: 'ATD-112',
    category: 'graduates',
    categoryLabel: 'BS (Hons)',
    gender: 'Bride',
    displayName: 'Muskan Amin',
    age: '22 Years',
    height: '5\'2"',
    maritalStatus: 'Single',
    education: 'BS (Hons)',
    profession: 'Educated Graduate',
    sectCaste: 'Sunni • Rajpoot',
    residence: 'Own 5 Marla house — Lahore',
    familyDetails:
      'Father: Building Contractor • Mother: Housewife • 1 married sister, 2 brothers',
    requirements: 'Decent and educated family.',
  },
  {
    code: 'ATD-113',
    category: 'graduates',
    categoryLabel: 'Graduate (BA)',
    gender: 'Bride',
    displayName: 'Fiza',
    age: '25 Years',
    height: '5\'3"',
    maritalStatus: 'Single',
    education: 'BA (Queen Mary College, Lahore)',
    profession: 'Educated Graduate',
    sectCaste: 'Sunni • Malik Khokhar',
    residence: 'Own house — Cantt View, Lahore (plus other property)',
    familyDetails:
      'Father: Chef • Mother: Housewife • 3 siblings: 1 married brother, Sister (Teacher)',
    requirements:
      'Age 29–30 • Height 5\'8" • Lahore • Decent & small family (except Arain & Jutt)',
  },
  {
    code: 'ATD-114',
    category: 'graduates',
    categoryLabel: 'Intermediate (ICS)',
    gender: 'Bride',
    displayName: 'Rimsha',
    age: '21 Years',
    height: 'On Request',
    maritalStatus: 'Single',
    education: 'ICS',
    profession: 'Educated Bride',
    sectCaste: 'Yousafzai Pathan (Urdu Speaking)',
    residence: 'Lahore',
    familyDetails:
      'Father: Retired (Pakistan Railways) • Mother: Housewife • 3 unmarried brothers, 2 sisters (1 married)',
    requirements:
      'Own house • Minimum Intermediate • Permanent job • Small family',
  },
];
