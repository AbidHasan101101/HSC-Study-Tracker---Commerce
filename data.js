// HSC Commerce Study Tracker - Full Dataset
// Transcribed with 100% precision from official HSC Commerce FRH Revision Tracker
// 6 Revision Stages per topic:
// 1. archive: Archive Class
// 2. note: Revision Note
// 3. recall: Active Recall Card
// 4. mcq: MCQ Exam
// 5. live: Live Class
// 6. testpaper: Test Paper Solving (On your own)

const REVISION_STAGES = [
  { id: 'archive', title: 'Archive Class', titleBn: 'আর্কাইভ ক্লাস', short: 'Archive', icon: '▶' },
  { id: 'note', title: 'Revision Note', titleBn: 'রিভিশন নোট', short: 'Note', icon: '📝' },
  { id: 'recall', title: 'Active Recall Card', titleBn: 'অ্যাক্টিভ রিকল কার্ড', short: 'Recall', icon: '🧠' },
  { id: 'mcq', title: 'MCQ Exam', titleBn: 'এমসিকিউ এক্সাম', short: 'MCQ', icon: '✓' },
  { id: 'live', title: 'Live Class', titleBn: 'লাইভ ক্লাস', short: 'Live', icon: '📡' },
  { id: 'testpaper', title: 'Test Paper Solving', titleBn: 'টেস্ট পেপার সলভিং', short: 'Test Paper', icon: '📄', subtitle: '(On your own)' }
];

const SYLLABUS_DATA = [
  // 1. হিসাববিজ্ঞান (Accounting)
  {
    id: 'accounting',
    name: 'হিসাববিজ্ঞান',
    nameEn: 'Accounting',
    icon: '📊',
    sections: [
      {
        id: 'acc-1',
        paper: 1,
        name: '১ম পত্র',
        nameEn: '1st Paper',
        chapters: [
          { id: 'acc1_1', no: 1, title: 'হিসাববিজ্ঞান পরিচিতি', titleEn: 'Introduction to Accounting' },
          { id: 'acc1_2', no: 2, title: 'হিসাবের বইসমূহ', titleEn: 'Books of Accounts' },
          { id: 'acc1_3', no: 3, title: 'ব্যাংক সমন্বয় বিবরণী', titleEn: 'Bank Reconciliation Statement' },
          { id: 'acc1_4', no: 4, title: 'রেওয়ামিল', titleEn: 'Trial Balance' },
          { id: 'acc1_5', no: 5, title: 'হিসাববিজ্ঞানের নীতিমালা', titleEn: 'Accounting Principles' },
          { id: 'acc1_6', no: 6, title: 'প্রাপ্য হিসাবসমূহের হিসাবরক্ষণ', titleEn: 'Accounting for Receivables' },
          { id: 'acc1_7', no: 7, title: 'কার্যপত্র', titleEn: 'Work Sheet' },
          { id: 'acc1_8', no: 8, title: 'দৃশ্যমান ও অদৃশ্যমান সম্পদের হিসাবরক্ষণ', titleEn: 'Accounting for Tangible & Intangible Assets' },
          { id: 'acc1_9', no: 9, title: 'আর্থিক বিবরণী', titleEn: 'Financial Statements' },
          { id: 'acc1_10', no: 10, title: 'একতরফা দাখিলা পদ্ধতি', titleEn: 'Single Entry System' }
        ]
      },
      {
        id: 'acc-2',
        paper: 2,
        name: '২য় পত্র',
        nameEn: '2nd Paper',
        chapters: [
          { id: 'acc2_11', no: 11, title: 'অব্যবসায়ী প্রতিষ্ঠানের হিসাব', titleEn: 'Accounts of Non-Trading Concerns' },
          { id: 'acc2_12', no: 12, title: 'অংশীদারি ব্যবসায়ের হিসাব', titleEn: 'Accounting for Partnership Business' },
          { id: 'acc2_13', no: 13, title: 'নগদ প্রবাহ বিবরণী', titleEn: 'Cash Flow Statement' },
          { id: 'acc2_14', no: 14, title: 'যৌথ মূলধনী কোম্পানির মূলধন', titleEn: 'Share Capital of Joint Stock Companies' },
          { id: 'acc2_15', no: 15, title: 'কোম্পানির আর্থিক বিবরণী', titleEn: 'Financial Statements of Companies' },
          { id: 'acc2_16', no: 16, title: 'অনুপাত বিশ্লেষণ', titleEn: 'Ratio Analysis' },
          { id: 'acc2_17', no: 17, title: 'উৎপাদন ব্যয় হিসাব', titleEn: 'Cost Accounting' },
          { id: 'acc2_18', no: 18, title: 'মজুদপণ্যের হিসাবরক্ষণ পদ্ধতি', titleEn: 'Inventory Valuation Methods' },
          { id: 'acc2_19', no: 19, title: 'ব্যয় ও ব্যয়ের শ্রেণিবিভাগ', titleEn: 'Classification of Costs' },
          { id: 'acc2_20', no: 20, title: 'ব্যবস্থাপনা হিসাববিজ্ঞান', titleEn: 'Management Accounting' }
        ]
      }
    ]
  },

  // 2. ব্যবসায় সংগঠন ও ব্যবস্থাপনা (Business Organisation and Management)
  {
    id: 'business_org',
    name: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা',
    nameEn: 'Business Organisation & Mgmt',
    icon: '🏢',
    sections: [
      {
        id: 'bom-1',
        paper: 1,
        name: '১ম পত্র',
        nameEn: '1st Paper',
        chapters: [
          { id: 'bom1_1', no: 1, title: 'ব্যবসায়ের মৌলিক ধারণা', titleEn: 'Basic Concept of Business' },
          { id: 'bom1_2', no: 2, title: 'ব্যবসায় পরিবেশ', titleEn: 'Business Environment' },
          { id: 'bom1_3', no: 3, title: 'একমালিকানা ব্যবসায়', titleEn: 'Sole Proprietorship' },
          { id: 'bom1_4', no: 4, title: 'অংশীদারি ব্যবসায়', titleEn: 'Partnership Business' },
          { id: 'bom1_5', no: 5, title: 'যৌথমূলধনী ব্যবসায়', titleEn: 'Joint Stock Company' },
          { id: 'bom1_6', no: 6, title: 'সমবায় সমিতি', titleEn: 'Co-operative Society' },
          { id: 'bom1_7', no: 7, title: 'রাষ্ট্রীয় ব্যবসায়', titleEn: 'State Enterprise' },
          { id: 'bom1_8', no: 8, title: 'ব্যবসায়ের আইনগত দিক', titleEn: 'Legal Aspects of Business' },
          { id: 'bom1_9', no: 9, title: 'ব্যবসায়ের সহায়ক সেবা', titleEn: 'Business Support Services' },
          { id: 'bom1_10', no: 10, title: 'ব্যবসায় উদ্যোগ', titleEn: 'Entrepreneurship' },
          { id: 'bom1_11', no: 11, title: 'ব্যবসায়ে তথ্য ও যোগাযোগ প্রযুক্তির ব্যবহার', titleEn: 'Use of ICT in Business' },
          { id: 'bom1_12', no: 12, title: 'ব্যবসায়ের নৈতিকতা ও সামাজিক দায়বদ্ধতা', titleEn: 'Business Ethics & Social Responsibility' }
        ]
      },
      {
        id: 'bom-2',
        paper: 2,
        name: '২য় পত্র',
        nameEn: '2nd Paper',
        chapters: [
          { id: 'bom2_13', no: 13, title: 'ব্যবস্থাপনার ধারণা', titleEn: 'Concept of Management' },
          { id: 'bom2_14', no: 14, title: 'ব্যবস্থাপনা নীতি', titleEn: 'Principles of Management' },
          { id: 'bom2_15', no: 15, title: 'পরিকল্পনা প্রণয়ন ও সিদ্ধান্ত গ্রহণ', titleEn: 'Planning & Decision Making' },
          { id: 'bom2_16', no: 16, title: 'সংগঠিতকরণ', titleEn: 'Organizing' },
          { id: 'bom2_17', no: 17, title: 'কর্মীসংস্থান', titleEn: 'Staffing' },
          { id: 'bom2_18', no: 18, title: 'নেতৃত্ব', titleEn: 'Leadership' },
          { id: 'bom2_19', no: 19, title: 'প্রেষণা', titleEn: 'Motivation' },
          { id: 'bom2_20', no: 20, title: 'যোগাযোগ', titleEn: 'Communication' },
          { id: 'bom2_21', no: 21, title: 'সমন্বয়সাধন', titleEn: 'Coordination' },
          { id: 'bom2_22', no: 22, title: 'নিয়ন্ত্রণ', titleEn: 'Control' }
        ]
      }
    ]
  },

  // 3. ফিন্যান্স, ব্যাংকিং ও বীমা (Finance, Banking and Insurance)
  {
    id: 'finance',
    name: 'ফিন্যান্স, ব্যাংকিং ও বীমা',
    nameEn: 'Finance, Banking & Insurance',
    icon: '💳',
    sections: [
      {
        id: 'fin-1',
        paper: 1,
        name: '১ম পত্র',
        nameEn: '1st Paper',
        chapters: [
          { id: 'fin1_1', no: 1, title: 'অর্থায়নের সূচনা', titleEn: 'Introduction to Finance' },
          { id: 'fin1_2', no: 2, title: 'আর্থিক বাজারের আইনগত দিকসমূহ', titleEn: 'Legal Aspects of Financial Markets' },
          { id: 'fin1_3', no: 3, title: 'অর্থের সময় মূল্য', titleEn: 'Time Value of Money' },
          { id: 'fin1_4', no: 4, title: 'আর্থিক বিশ্লেষণ', titleEn: 'Financial Analysis' },
          { id: 'fin1_5', no: 5, title: 'স্বল্প ও মধ্যমেয়াদি অর্থায়ন', titleEn: 'Short & Medium Term Financing' },
          { id: 'fin1_6', no: 6, title: 'দীর্ঘমেয়াদি অর্থায়ন', titleEn: 'Long Term Financing' },
          { id: 'fin1_7', no: 7, title: 'মূলধন ব্যয়', titleEn: 'Cost of Capital' },
          { id: 'fin1_8', no: 8, title: 'মূলধন বাজেটিং ও বিনিয়োগ সিদ্ধান্ত', titleEn: 'Capital Budgeting & Investment Decision' },
          { id: 'fin1_9', no: 9, title: 'ঝুঁকি এবং মুনাফার হার', titleEn: 'Risk and Return' }
        ]
      },
      {
        id: 'fin-2',
        paper: 2,
        name: '২য় পত্র',
        nameEn: '2nd Paper',
        chapters: [
          { id: 'fin2_10', no: 10, title: 'ব্যাংক ব্যবস্থার প্রাথমিক ধারণা', titleEn: 'Introduction to Banking System' },
          { id: 'fin2_11', no: 11, title: 'কেন্দ্রীয় ব্যাংক', titleEn: 'Central Bank' },
          { id: 'fin2_12', no: 12, title: 'বাণিজ্যিক ব্যাংক', titleEn: 'Commercial Bank' },
          { id: 'fin2_13', no: 13, title: 'ব্যাংক হিসাব', titleEn: 'Bank Accounts' },
          { id: 'fin2_14', no: 14, title: 'হস্তান্তরযোগ্য ঋণের দলিল', titleEn: 'Negotiable Instruments' },
          { id: 'fin2_15', no: 15, title: 'চেক, বিল অব এক্সচেঞ্জ ও প্রমিসরি নোট', titleEn: 'Cheques, Bills of Exchange & Promissory Notes' },
          { id: 'fin2_16', no: 16, title: 'ব্যাংক তহবিলের উৎস ও ব্যবহার', titleEn: 'Sources & Uses of Bank Funds' },
          { id: 'fin2_17', no: 17, title: 'বৈদেশিক বিনিময় ও বৈদেশিক মুদ্রা', titleEn: 'Foreign Exchange & Currency' },
          { id: 'fin2_18', no: 18, title: 'ইলেকট্রনিক ও আধুনিক ব্যাংকিং', titleEn: 'Electronic & Modern Banking' },
          { id: 'fin2_19', no: 19, title: 'বীমা সম্পর্কে মৌলিক ধারণা', titleEn: 'Fundamentals of Insurance' },
          { id: 'fin2_20', no: 20, title: 'জীবন বীমা', titleEn: 'Life Insurance' },
          { id: 'fin2_21', no: 21, title: 'নৌ বীমা', titleEn: 'Marine Insurance' },
          { id: 'fin2_22', no: 22, title: 'অগ্নিবীমা', titleEn: 'Fire Insurance' },
          { id: 'fin2_23', no: 23, title: 'বিবিধ বীমা', titleEn: 'Miscellaneous Insurance' }
        ]
      }
    ]
  },

  // 4. উৎপাদন ব্যবস্থাপনা ও বিপণন (Production Management and Marketing)
  {
    id: 'prod_mgmt',
    name: 'উৎপাদন ব্যবস্থাপনা ও বিপণন',
    nameEn: 'Production Mgmt & Marketing',
    icon: '📦',
    sections: [
      {
        id: 'pm-1',
        paper: 1,
        name: '১ম পত্র',
        nameEn: '1st Paper',
        chapters: [
          { id: 'pm1_1', no: 1, title: 'উৎপাদন', titleEn: 'Production' },
          { id: 'pm1_2', no: 2, title: 'উৎপাদনের উপকরণ', titleEn: 'Factors of Production' },
          { id: 'pm1_3', no: 3, title: 'উৎপাদনের মাত্রা', titleEn: 'Scale of Production' },
          { id: 'pm1_4', no: 4, title: 'সামষ্টিক পর্যায়ের উৎপাদন', titleEn: 'Macro-Level Production' },
          { id: 'pm1_5', no: 5, title: 'উৎপাদন ব্যবস্থাপনা', titleEn: 'Production Management' },
          { id: 'pm1_6', no: 6, title: 'পণ্য ডিজাইন', titleEn: 'Product Design' },
          { id: 'pm1_7', no: 7, title: 'মান ব্যবস্থাপনা', titleEn: 'Quality Management' },
          { id: 'pm1_8', no: 8, title: 'উৎপাদন ক্ষমতা', titleEn: 'Production Capacity' },
          { id: 'pm1_9', no: 9, title: 'ব্যবসায়ের অবস্থান', titleEn: 'Business Location' },
          { id: 'pm1_10', no: 10, title: 'লে আউট', titleEn: 'Plant Layout' }
        ]
      },
      {
        id: 'pm-2',
        paper: 2,
        name: '২য় পত্র',
        nameEn: '2nd Paper',
        chapters: [
          { id: 'pm2_11', no: 11, title: 'বিপণন পরিচিতি', titleEn: 'Introduction to Marketing' },
          { id: 'pm2_12', no: 12, title: 'বাজারজাতকরণ পরিবেশ', titleEn: 'Marketing Environment' },
          { id: 'pm2_13', no: 13, title: 'বিপণন কার্যাবলি', titleEn: 'Marketing Functions' },
          { id: 'pm2_14', no: 14, title: 'বাজার বিভক্তিকরণ ও বিপণন মিশ্রণ', titleEn: 'Market Segmentation & Marketing Mix' },
          { id: 'pm2_15', no: 15, title: 'পণ্য ও পণ্যের মূল্য নির্ধারণ', titleEn: 'Product & Pricing' },
          { id: 'pm2_16', no: 16, title: 'পণ্য বণ্টন প্রণালী', titleEn: 'Distribution Channels' },
          { id: 'pm2_17', no: 17, title: 'পাইকারি ও খুচরা ব্যবসায়', titleEn: 'Wholesale & Retail Business' },
          { id: 'pm2_18', no: 18, title: 'বিক্রয় প্রসার ও বিজ্ঞাপন', titleEn: 'Sales Promotion & Advertising' },
          { id: 'pm2_19', no: 19, title: 'ব্যক্তিক বিক্রয় ও বিক্রিয়িকতা', titleEn: 'Personal Selling & Salesmanship' },
          { id: 'pm2_20', no: 20, title: 'বিপণনের সমসাময়িক বিষয়াবলি', titleEn: 'Contemporary Issues in Marketing' }
        ]
      }
    ]
  },

  // 5. বাংলা (Bangla)
  {
    id: 'bangla',
    name: 'বাংলা',
    nameEn: 'Bangla',
    icon: '🇧🇩',
    sections: [
      {
        id: 'ban-1-gadya',
        paper: 1,
        name: '১ম পত্র — গদ্য',
        nameEn: '1st Paper — Prose',
        chapters: [
          { id: 'ban1_1', no: 1, title: 'বাঙ্গালার নব্য লেখকদিগের প্রতি নিবেদন', author: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়' },
          { id: 'ban1_2', no: 2, title: 'অপরিচিতা', author: 'রবীন্দ্রনাথ ঠাকুর' },
          { id: 'ban1_3', no: 3, title: 'সাহিত্যে খেলা', author: 'প্রমথ চৌধুরী' },
          { id: 'ban1_4', no: 4, title: 'বিলাসী', author: 'শরৎচন্দ্র চট্টোপাধ্যায়' },
          { id: 'ban1_5', no: 5, title: 'অর্ধাঙ্গী', author: 'রোকেয়া সাখাওয়াত হোসেন' },
          { id: 'ban1_6', no: 6, title: 'যৌবনের গান', author: 'কাজী নজরুল ইসলাম' },
          { id: 'ban1_7', no: 7, title: 'জীবন ও বৃক্ষ', author: 'মোতাহের হোসেন চৌধুরী' },
          { id: 'ban1_8', no: 8, title: 'গন্তব্য কাবুল', author: 'সৈয়দ মুজতবা আলী' },
          { id: 'ban1_9', no: 9, title: 'মাসি-পিসি', author: 'মানিক বন্দ্যোপাধ্যায়' },
          { id: 'ban1_10', no: 10, title: 'কপিলদাস মুর্মুর শেষ কাজ', author: 'শওকত আলী' },
          { id: 'ban1_11', no: 11, title: 'রেইনকোট', author: 'আখতারুজ্জামান ইলিয়াস' },
          { id: 'ban1_12', no: 12, title: 'নেকলেস', author: 'গী দ্য মোপাসাঁ' }
        ]
      },
      {
        id: 'ban-1-kobita',
        paper: 1,
        name: '১ম পত্র — কবিতা',
        nameEn: '1st Paper — Poetry',
        chapters: [
          { id: 'ban1_13', no: 13, title: 'ঋতু-বর্ণন', author: 'আলাওল' },
          { id: 'ban1_14', no: 14, title: 'বিভীষণের প্রতি মেঘনাদ', author: 'মাইকেল মধুসূদন দত্ত' },
          { id: 'ban1_15', no: 15, title: 'সোনার তরী', author: 'রবীন্দ্রনাথ ঠাকুর' },
          { id: 'ban1_16', no: 16, title: 'বিদ্রোহী', author: 'কাজী নজরুল ইসলাম' },
          { id: 'ban1_17', no: 17, title: 'সুচেতনা', author: 'জীবনানন্দ দাশ' },
          { id: 'ban1_18', no: 18, title: 'প্রতিদান', author: 'জসীমউদ্দীন' },
          { id: 'ban1_19', no: 19, title: 'তাহারেই পড়ে মনে', author: 'সুফিয়া কামাল' },
          { id: 'ban1_20', no: 20, title: 'পদ্মা', author: 'ফররুখ আহমদ' },
          { id: 'ban1_21', no: 21, title: 'ফেব্রুয়ারি ১৯৬৯', author: 'শামসুর রাহমান' },
          { id: 'ban1_22', no: 22, title: 'আঠারো বছর বয়স', author: 'সুকান্ত ভট্টাচার্য' },
          { id: 'ban1_23', no: 23, title: 'আমি কিংবদন্তির কথা বলছি', author: 'আবু জাফর ওবায়দুল্লাহ' },
          { id: 'ban1_24', no: 24, title: 'প্রত্যাবর্তনের লজ্জা', author: 'আল মাহমুদ' }
        ]
      },
      {
        id: 'ban-1-sahopath',
        paper: 1,
        name: '১ম পত্র — সহপাঠ',
        nameEn: '1st Paper — Supplementary Literature',
        chapters: [
          { id: 'ban1_25', no: 25, title: 'লালসালু (উপন্যাস)', author: 'সৈয়দ ওয়ালীউল্লাহ্' },
          { id: 'ban1_26', no: 26, title: 'সিরাজউদ্দৌলা (নাটক)', author: 'সিকান্দার আবু জাফর' }
        ]
      },
      {
        id: 'ban-2-manbonton',
        paper: 2,
        name: '২য় পত্র — ব্যাকরণ ও নির্মিতি',
        nameEn: '2nd Paper — Grammar & Composition',
        chapters: [
          { id: 'ban2_27', no: 27, title: 'উচ্চারণের নিয়ম', titleEn: 'Rules of Pronunciation' },
          { id: 'ban2_28', no: 28, title: 'বাংলা বানানের নিয়ম', titleEn: 'Bengali Spelling Rules' },
          { id: 'ban2_29', no: 29, title: 'বাক্য শুদ্ধিকরণ', titleEn: 'Sentence Correction' },
          { id: 'ban2_30', no: 30, title: 'এক কথায় প্রকাশ', titleEn: 'One Word Substitution' },
          { id: 'ban2_31', no: 31, title: 'বাগধারা ও প্রবাদ-প্রবচন', titleEn: 'Idioms & Proverbs' },
          { id: 'ban2_32', no: 32, title: 'পারিভাষিক শব্দ', titleEn: 'Terminology' },
          { id: 'ban2_33', no: 33, title: 'সমার্থক শব্দ', titleEn: 'Synonyms' },
          { id: 'ban2_34', no: 34, title: 'বিপরীতার্থক শব্দ', titleEn: 'Antonyms' },
          { id: 'ban2_35', no: 35, title: 'অনুবাদ', titleEn: 'Translation' },
          { id: 'ban2_36', no: 36, title: 'সারাংশ ও সারমর্ম', titleEn: 'Summary Writing' },
          { id: 'ban2_37', no: 37, title: 'ভাব-সম্প্রসারণ', titleEn: 'Amplification of Ideas' },
          { id: 'ban2_38', no: 38, title: 'প্রতিবেদন রচনা', titleEn: 'Report Writing' },
          { id: 'ban2_39', no: 39, title: 'অনুচ্ছেদ রচনা', titleEn: 'Paragraph Writing' },
          { id: 'ban2_40', no: 40, title: 'পত্র লিখন (আবেদনপত্র/ব্যক্তিগত পত্র)', titleEn: 'Letter / Application Writing' },
          { id: 'ban2_41', no: 41, title: 'প্রবন্ধ রচনা', titleEn: 'Essay Writing' }
        ]
      }
    ]
  },

  // 6. English
  {
    id: 'english',
    name: 'English',
    nameEn: 'English',
    icon: '📖',
    sections: [
      {
        id: 'eng-1',
        paper: 1,
        name: '১ম পত্র',
        nameEn: '1st Paper',
        chapters: [
          { id: 'eng1_1', no: 1, title: 'Unit 1: Education and Life' },
          { id: 'eng1_2', no: 2, title: 'Unit 2: Art and Craft' },
          { id: 'eng1_3', no: 3, title: 'Unit 3: Myths and Literature' },
          { id: 'eng1_4', no: 4, title: 'Unit 4: History' },
          { id: 'eng1_5', no: 5, title: 'Unit 5: Human Rights' },
          { id: 'eng1_6', no: 6, title: 'Unit 6: Dreams' },
          { id: 'eng1_7', no: 7, title: 'Unit 7: Youthful Achievers' },
          { id: 'eng1_8', no: 8, title: 'Unit 8: Relationships' },
          { id: 'eng1_9', no: 9, title: 'Unit 9: Adolescence' },
          { id: 'eng1_10', no: 10, title: 'Unit 10: Lifestyle' },
          { id: 'eng1_11', no: 11, title: 'Unit 11: Peace and Conflict' },
          { id: 'eng1_12', no: 12, title: 'Unit 12: Environment and Nature' }
        ]
      },
      {
        id: 'eng-2',
        paper: 2,
        name: '২য় পত্র — মানবণ্টন',
        nameEn: '2nd Paper — Grammar & Composition',
        chapters: [
          { id: 'eng2_13', no: 13, title: 'Gap Filling without Clues' },
          { id: 'eng2_14', no: 14, title: 'Cloze Test with Clues' },
          { id: 'eng2_15', no: 15, title: 'Cloze Test without Clues' },
          { id: 'eng2_16', no: 16, title: 'Rearranging' },
          { id: 'eng2_17', no: 17, title: 'Completing Sentences' },
          { id: 'eng2_18', no: 18, title: 'Right Form of Verbs' },
          { id: 'eng2_19', no: 19, title: 'Preposition' },
          { id: 'eng2_20', no: 20, title: 'Use of Articles' },
          { id: 'eng2_21', no: 21, title: 'Transformation of Sentences' },
          { id: 'eng2_22', no: 22, title: 'Narration (Direct-Indirect Speech)' },
          { id: 'eng2_23', no: 23, title: 'Paragraph Writing' },
          { id: 'eng2_24', no: 24, title: 'Formal Letter / Email Writing' },
          { id: 'eng2_25', no: 25, title: 'Report Writing' },
          { id: 'eng2_26', no: 26, title: 'Graph / Chart Description' },
          { id: 'eng2_27', no: 27, title: 'CV Writing with Cover Letter' },
          { id: 'eng2_28', no: 28, title: 'Summary Writing' },
          { id: 'eng2_29', no: 29, title: 'Composition / Essay Writing' }
        ]
      }
    ]
  },

  // 7. তথ্য ও যোগাযোগ প্রযুক্তি (ICT) - paper: 0 (applies to all / common)
  {
    id: 'ict',
    name: 'তথ্য ও যোগাযোগ প্রযুক্তি',
    nameEn: 'ICT',
    icon: '💻',
    sections: [
      {
        id: 'ict-all',
        paper: 0,
        name: 'সকল অধ্যায়',
        nameEn: 'All Chapters (Common)',
        chapters: [
          { id: 'ict_1', no: 1, title: 'বিশ্ব ও বাংলাদেশ প্রেক্ষিত', titleEn: 'World & Bangladesh Perspective' },
          { id: 'ict_2', no: 2, title: 'কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং', titleEn: 'Communication Systems & Networking' },
          { id: 'ict_3', no: 3, title: 'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস', titleEn: 'Number Systems & Digital Devices' },
          { id: 'ict_4', no: 4, title: 'ওয়েব ডিজাইন পরিচিতি এবং এইচটিএমএল', titleEn: 'Web Design Intro & HTML' },
          { id: 'ict_5', no: 5, title: 'প্রোগ্রামিং ভাষা', titleEn: 'Programming Language (C)' },
          { id: 'ict_6', no: 6, title: 'ডেটাবেজ ম্যানেজমেন্ট সিস্টেম', titleEn: 'Database Management Systems (DBMS)' }
        ]
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    REVISION_STAGES,
    SYLLABUS_DATA
  };
}
