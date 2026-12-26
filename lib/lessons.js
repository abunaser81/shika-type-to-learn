// 520 lessons generated programmatically: 65 per difficulty per language.
// Every lesson is built from proper, meaningful English or Bangla sentences.
export const LEVELS = [
  { id: 'easy', label: 'Easy', hint: 'Short simple sentences' },
  { id: 'medium', label: 'Medium', hint: 'Longer sentences and punctuation' },
  { id: 'hard', label: 'Hard', hint: 'Capitals, numbers and complex sentences' },
  { id: 'very-hard', label: 'Very Hard', hint: 'Long passages, symbols and speed' },
];

const EN = {
  names: ['Aisha','Rahim','Sara','Karim','Nusrat','Tanvir','Maya','Arif','Lena','Hasan','Priya','Omar','Farhana','Imran','Rupa','Shakil'],
  places: ['the green park','the quiet library','the busy market','the school garden','the river bank','the old town','the village school','the city centre','the football field','the train station'],
  cities: ['Dhaka','Chattogram','Khulna','Rajshahi','Sylhet','Barishal','London','Kolkata','Delhi','Singapore'],
  objects: ['a new book','a red bicycle','a warm cup of tea','a bright lamp','a small notebook','a wooden chair','a fresh mango','a blue umbrella','a silver key','a soft pillow'],
  subjects: ['typing','reading','mathematics','science','history','geography','music','drawing','English','Bangla'],
  foods: ['rice and fish','fresh fruit','hot soup','sweet mangoes','vegetable curry','warm bread','boiled eggs','green salad'],
  animals: ['cat','dog','bird','rabbit','goat','duck','horse','butterfly'],
  days: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
  jobs: ['teacher','doctor','farmer','engineer','writer','nurse','driver','shopkeeper'],
};
const BN = {
  names: ['রনি','মিতা','করিম','নুসরাত','তানভীর','মায়া','আরিফ','হাসান','প্রিয়া','ওমর','ফারহানা','ইমরান','রূপা','শাকিল','আয়েশা','রহিম'],
  places: ['সবুজ পার্কে','শান্ত লাইব্রেরিতে','ব্যস্ত বাজারে','স্কুলের বাগানে','নদীর পাড়ে','পুরোনো শহরে','গ্রামের স্কুলে','শহরের কেন্দ্রে','ফুটবল মাঠে','রেলস্টেশনে'],
  cities: ['ঢাকা','চট্টগ্রাম','খুলনা','রাজশাহী','সিলেট','বরিশাল','কলকাতা','দিল্লি'],
  objects: ['একটি নতুন বই','একটি লাল সাইকেল','এক কাপ গরম চা','একটি উজ্জ্বল বাতি','একটি ছোট খাতা','একটি কাঠের চেয়ার','একটি তাজা আম','একটি নীল ছাতা','একটি রুপালি চাবি','একটি নরম বালিশ'],
  subjects: ['টাইপিং','পড়াশোনা','গণিত','বিজ্ঞান','ইতিহাস','ভূগোল','সংগীত','ছবি আঁকা','ইংরেজি','বাংলা'],
  foods: ['ভাত ও মাছ','তাজা ফল','গরম স্যুপ','মিষ্টি আম','সবজির তরকারি','গরম রুটি','সেদ্ধ ডিম','সবুজ সালাদ'],
  animals: ['বিড়াল','কুকুর','পাখি','খরগোশ','ছাগল','হাঁস','ঘোড়া','প্রজাপতি'],
  days: ['সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার','রবিবার'],
  jobs: ['শিক্ষক','ডাক্তার','কৃষক','প্রকৌশলী','লেখক','নার্স','চালক','দোকানদার'],
};

// Deterministic pseudo-random picker so lessons are stable between visits.
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

const EN_TEMPLATES = {
  easy: [
    ['Reading at Home', (p) => `${p(EN.names)} reads a good book at home and learns new words every day.`],
    ['A Walk Outside', (p) => `${p(EN.names)} walks in ${p(EN.places)} and enjoys the fresh morning air.`],
    ['My Favourite Food', (p) => `${p(EN.names)} likes ${p(EN.foods)} and eats with the family at night.`],
    ['The Happy Animal', (p) => `The little ${p(EN.animals)} runs fast and plays near ${p(EN.places)}.`],
    ['A Useful Thing', (p) => `${p(EN.names)} has ${p(EN.objects)} and keeps it safe at home.`],
    ['School Days', (p) => `${p(EN.names)} goes to school on ${p(EN.days)} and studies ${p(EN.subjects)} with friends.`],
    ['A Kind Person', (p) => `The ${p(EN.jobs)} is kind and helps every person in the village.`],
    ['A Trip to the City', (p) => `${p(EN.names)} travels to ${p(EN.cities)} and sees many tall buildings there.`],
  ],
  medium: [
    ['Daily Practice', (p) => `${p(EN.names)} practises ${p(EN.subjects)} every morning because regular practice makes learning easier and more enjoyable.`],
    ['A Busy Day', (p) => `On ${p(EN.days)}, ${p(EN.names)} visited ${p(EN.places)}, bought ${p(EN.objects)}, and returned home before sunset.`],
    ['Healthy Habits', (p) => `Eating ${p(EN.foods)}, drinking clean water, and sleeping well help ${p(EN.names)} stay healthy and active.`],
    ['Helping Others', (p) => `When the ${p(EN.jobs)} needed help, ${p(EN.names)} smiled, offered a hand, and finished the work together.`],
    ['Weather and Plans', (p) => `Although the sky was cloudy over ${p(EN.cities)}, ${p(EN.names)} still went to ${p(EN.places)} with a friend.`],
    ['Learning Together', (p) => `${p(EN.names)} and friends study ${p(EN.subjects)} in a group, ask questions, and share their notes after class.`],
    ['A Small Journey', (p) => `The train left ${p(EN.cities)} early in the morning, crossed a wide river, and reached the village by noon.`],
    ['Good Manners', (p) => `Please speak politely, listen carefully, and thank people who help you, said the ${p(EN.jobs)} to the students.`],
  ],
  hard: [
    ['Numbers and Time', (p, i) => `${p(EN.names)} will arrive in ${p(EN.cities)} at ${8 + (i % 9)}:${i % 2 ? '30' : '45'} on ${p(EN.days)}, carrying ${3 + (i % 7)} books and ${p(EN.objects)}.`],
    ['A Formal Message', (p) => `Dear ${p(EN.names)}, please review the report about ${p(EN.subjects)} before the meeting, and share your comments by Friday afternoon.`],
    ['City Life', (p) => `Life in ${p(EN.cities)} is busy, yet ${p(EN.names)} finds time to walk in ${p(EN.places)}, read quietly, and meet old friends.`],
    ['Cause and Effect', (p) => `Because ${p(EN.names)} practised ${p(EN.subjects)} with patience and discipline, the results improved steadily throughout the whole year.`],
    ['A Question to Answer', (p) => `"Why do you enjoy ${p(EN.subjects)} so much?" asked the ${p(EN.jobs)}. "${p(EN.names)} answered, "It helps me think clearly."`],
    ['Comparing Choices', (p) => `Between ${p(EN.foods)} and a simple salad, ${p(EN.names)} chose the meal that was fresher, cheaper, and easier to prepare.`],
    ['Travel Notes', (p) => `From ${p(EN.cities)}, the road passed green fields, small markets, and a long bridge before reaching ${p(EN.places)}.`],
    ['Work and Responsibility', (p) => `A responsible ${p(EN.jobs)} plans carefully, keeps honest records, and treats every customer with respect and patience.`],
  ],
  'very-hard': [
    ['Symbols and Percentages', (p, i) => `Send the file to ${p(EN.names).toLowerCase()}@example.com before ${9 + (i % 8)}:00; the discount is ${10 + (i % 40)}% if you pay by ${p(EN.days)}!`],
    ['Technology and Society', (p) => `Technology, when used wisely, connects students in ${p(EN.cities)} with teachers everywhere; however, it cannot replace curiosity, discipline, or honest effort.`],
    ['A Detailed Report', (p, i) => `The committee reported that ${120 + i * 7} students joined the ${p(EN.subjects)} programme, an increase of ${5 + (i % 20)}% compared with last year.`],
    ['Complex Sentences', (p) => `Although ${p(EN.names)} had travelled through ${p(EN.cities)} many times, the quiet beauty of ${p(EN.places)} still surprised and delighted everyone.`],
    ['Professional Writing', (p) => `Please confirm, in writing, whether the ${p(EN.jobs)} can deliver the documents, equipment, and signed agreement before the deadline on ${p(EN.days)}.`],
    ['Tricky Vocabulary', (p) => `It is definitely necessary to maintain a steady rhythm, especially when a questionnaire contains unfamiliar or embarrassing questions.`],
    ['Environment', (p) => `Protecting rivers, planting trees near ${p(EN.places)}, and reducing plastic waste are responsibilities that every citizen of ${p(EN.cities)} should share.`],
    ['Speed Assessment', (p) => `The quick, careful typist checked every number, name, and punctuation mark before sending the final message to the whole team.`],
  ],
};

const BN_TEMPLATES = {
  easy: [
    ['বাড়িতে পড়া', (p) => `${p(BN.names)} বাড়িতে ভালো বই পড়ে এবং প্রতিদিন নতুন শব্দ শেখে।`],
    ['বাইরে হাঁটা', (p) => `${p(BN.names)} ${p(BN.places)} হাঁটে এবং সকালের তাজা বাতাস উপভোগ করে।`],
    ['প্রিয় খাবার', (p) => `${p(BN.names)} ${p(BN.foods)} পছন্দ করে এবং রাতে পরিবারের সঙ্গে খায়।`],
    ['খুশি প্রাণী', (p) => `ছোট ${p(BN.animals)}টি দ্রুত দৌড়ায় এবং ${p(BN.places)} খেলে।`],
    ['কাজের জিনিস', (p) => `${p(BN.names)}র কাছে ${p(BN.objects)} আছে এবং সে তা যত্নে রাখে।`],
    ['স্কুলের দিন', (p) => `${p(BN.names)} ${p(BN.days)} স্কুলে যায় এবং বন্ধুদের সঙ্গে ${p(BN.subjects)} শেখে।`],
    ['দয়ালু মানুষ', (p) => `${p(BN.jobs)} খুব দয়ালু এবং গ্রামের সব মানুষকে সাহায্য করেন।`],
    ['শহরে ভ্রমণ', (p) => `${p(BN.names)} ${p(BN.cities)} যায় এবং সেখানে অনেক উঁচু ভবন দেখে।`],
  ],
  medium: [
    ['প্রতিদিনের অনুশীলন', (p) => `${p(BN.names)} প্রতিদিন সকালে ${p(BN.subjects)} অনুশীলন করে, কারণ নিয়মিত অনুশীলনে শেখা সহজ ও আনন্দদায়ক হয়।`],
    ['ব্যস্ত দিন', (p) => `${p(BN.days)} ${p(BN.names)} ${p(BN.places)} গিয়েছিল, ${p(BN.objects)} কিনেছিল এবং সূর্য ডোবার আগেই বাড়ি ফিরেছিল।`],
    ['স্বাস্থ্যকর অভ্যাস', (p) => `${p(BN.foods)} খাওয়া, পরিষ্কার পানি পান করা এবং ভালো ঘুম ${p(BN.names)}কে সুস্থ ও সক্রিয় রাখে।`],
    ['অন্যকে সাহায্য', (p) => `${p(BN.jobs)}র সাহায্য দরকার হলে ${p(BN.names)} হাসিমুখে এগিয়ে আসে এবং একসঙ্গে কাজ শেষ করে।`],
    ['আবহাওয়া ও পরিকল্পনা', (p) => `${p(BN.cities)}র আকাশ মেঘলা থাকলেও ${p(BN.names)} বন্ধুর সঙ্গে ${p(BN.places)} গিয়েছিল।`],
    ['একসঙ্গে শেখা', (p) => `${p(BN.names)} ও তার বন্ধুরা দল বেঁধে ${p(BN.subjects)} পড়ে, প্রশ্ন করে এবং ক্লাসের পর নোট ভাগ করে নেয়।`],
    ['ছোট ভ্রমণ', (p) => `ট্রেনটি সকালে ${p(BN.cities)} থেকে ছেড়ে বড় নদী পেরিয়ে দুপুরে গ্রামে পৌঁছাল।`],
    ['ভালো আচরণ', (p) => `ভদ্রভাবে কথা বলো, মন দিয়ে শোনো এবং যারা সাহায্য করে তাদের ধন্যবাদ দাও, ${p(BN.jobs)} শিক্ষার্থীদের বললেন।`],
  ],
  hard: [
    ['সংখ্যা ও সময়', (p, i) => `${p(BN.names)} ${p(BN.days)} সকাল ${['৮','৯','১০','১১'][i % 4]}টা ${i % 2 ? '৩০' : '৪৫'} মিনিটে ${p(BN.cities)} পৌঁছাবে এবং সঙ্গে ${['৩','৪','৫','৬','৭'][i % 5]}টি বই ও ${p(BN.objects)} নেবে।`],
    ['আনুষ্ঠানিক বার্তা', (p) => `প্রিয় ${p(BN.names)}, সভার আগে ${p(BN.subjects)} বিষয়ের প্রতিবেদনটি দেখে নিন এবং শুক্রবার বিকেলের মধ্যে আপনার মতামত জানান।`],
    ['শহরের জীবন', (p) => `${p(BN.cities)}র জীবন ব্যস্ত হলেও ${p(BN.names)} ${p(BN.places)} হাঁটা, শান্তভাবে পড়া এবং পুরোনো বন্ধুদের সঙ্গে দেখা করার সময় বের করে।`],
    ['কারণ ও ফলাফল', (p) => `ধৈর্য ও শৃঙ্খলার সঙ্গে ${p(BN.subjects)} অনুশীলন করায় ${p(BN.names)}র ফলাফল সারা বছর ধীরে ধীরে ভালো হয়েছে।`],
    ['প্রশ্নের উত্তর', (p) => `"তুমি ${p(BN.subjects)} এত পছন্দ করো কেন?" ${p(BN.jobs)} জিজ্ঞাসা করলেন। ${p(BN.names)} উত্তর দিল, "এটি আমাকে স্পষ্টভাবে ভাবতে সাহায্য করে।"`],
    ['পছন্দের তুলনা', (p) => `${p(BN.foods)} ও সাধারণ সালাদের মধ্যে ${p(BN.names)} সেই খাবার বেছে নিল যা তাজা, সস্তা এবং সহজে তৈরি করা যায়।`],
    ['ভ্রমণের নোট', (p) => `${p(BN.cities)} থেকে রাস্তাটি সবুজ মাঠ, ছোট বাজার এবং লম্বা সেতু পেরিয়ে ${p(BN.places)} পৌঁছাল।`],
    ['কাজ ও দায়িত্ব', (p) => `দায়িত্বশীল ${p(BN.jobs)} যত্নে পরিকল্পনা করেন, সৎভাবে হিসাব রাখেন এবং প্রতিটি গ্রাহকের সঙ্গে সম্মান ও ধৈর্য নিয়ে আচরণ করেন।`],
  ],
  'very-hard': [
    ['চিহ্ন ও শতাংশ', (p, i) => `${p(BN.days)}র আগে ফাইলটি পাঠান; সময়মতো পরিশোধ করলে ${['১০','১৫','২০','২৫','৩০'][i % 5]}% ছাড় পাওয়া যাবে!`],
    ['প্রযুক্তি ও সমাজ', (p) => `প্রযুক্তি বুদ্ধিমত্তার সঙ্গে ব্যবহার করলে ${p(BN.cities)}র শিক্ষার্থীরা সব জায়গার শিক্ষকের সঙ্গে যুক্ত হতে পারে; তবে তা কৌতূহল, শৃঙ্খলা ও সৎ পরিশ্রমের বিকল্প নয়।`],
    ['বিস্তারিত প্রতিবেদন', (p, i) => `কমিটি জানিয়েছে, ${p(BN.subjects)} কর্মসূচিতে ${['১২০','১৫০','১৮০','২১০','২৪০'][i % 5]} জন শিক্ষার্থী যোগ দিয়েছে, যা গত বছরের তুলনায় ${['৫','৮','১০','১২','১৫'][i % 5]}% বেশি।`],
    ['জটিল বাক্য', (p) => `${p(BN.names)} বহুবার ${p(BN.cities)} ভ্রমণ করলেও ${p(BN.places)} শান্ত সৌন্দর্য এখনও সবাইকে অবাক ও আনন্দিত করে।`],
    ['পেশাদার লেখা', (p) => `অনুগ্রহ করে লিখিতভাবে নিশ্চিত করুন, ${p(BN.jobs)} ${p(BN.days)}র সময়সীমার আগে নথি, সরঞ্জাম ও স্বাক্ষরিত চুক্তি পৌঁছে দিতে পারবেন কি না।`],
    ['কঠিন শব্দ', (p) => `প্রশ্নপত্রে অপরিচিত বা বিব্রতকর প্রশ্ন থাকলেও স্থির ছন্দ বজায় রাখা অবশ্যই প্রয়োজন।`],
    ['পরিবেশ', (p) => `নদী রক্ষা করা, ${p(BN.places)} গাছ লাগানো এবং প্লাস্টিক বর্জ্য কমানো ${p(BN.cities)}র প্রতিটি নাগরিকের দায়িত্ব।`],
    ['গতির মূল্যায়ন', (p) => `দ্রুত ও যত্নশীল টাইপিস্ট পুরো দলকে চূড়ান্ত বার্তা পাঠানোর আগে প্রতিটি সংখ্যা, নাম ও যতিচিহ্ন পরীক্ষা করলেন।`],
  ],
};

const UNITS = {
  en: { easy: ['Getting Started','Everyday Words','Simple Sentences','Easy Review'], medium: ['Building Sentences','Daily Life','Punctuation Practice','Medium Review'], hard: ['Capitals and Numbers','Formal Writing','Complex Sentences','Hard Review'], 'very-hard': ['Symbols and Speed','Professional Passages','Accuracy Challenge','Final Assessment'] },
  bn: { easy: ['শুরু করা','প্রতিদিনের শব্দ','সহজ বাক্য','সহজ পুনরাবৃত্তি'], medium: ['বাক্য গঠন','দৈনন্দিন জীবন','যতিচিহ্ন অনুশীলন','মাঝারি পুনরাবৃত্তি'], hard: ['সংখ্যা ও আনুষ্ঠানিক লেখা','জটিল বাক্য','নির্ভুলতা','কঠিন পুনরাবৃত্তি'], 'very-hard': ['চিহ্ন ও গতি','পেশাদার অনুচ্ছেদ','নির্ভুলতার চ্যালেঞ্জ','চূড়ান্ত মূল্যায়ন'] },
};
const FOCUS = { easy: 'simple sentences', medium: 'punctuation', hard: 'capitals and numbers', 'very-hard': 'speed and accuracy' };
const PER_LEVEL = 65;

function build(lang, templates) {
  const out = [];
  LEVELS.forEach((level, li) => {
    const list = templates[level.id];
    const rand = rng(1000 + li * 977 + (lang === 'bn' ? 555 : 0));
    const pick = (arr) => arr[Math.floor(rand() * arr.length)];
    const seen = new Set();
    for (let i = 0; i < PER_LEVEL; i++) {
      let topic, text, guard = 0;
      do {
        const t = list[(i + Math.floor(rand() * list.length)) % list.length];
        topic = t[0];
        text = t[1](pick, i);
        if (level.id === 'hard' || level.id === 'very-hard') text += ' ' + list[Math.floor(rand() * list.length)][1](pick, i + 3);
        guard++;
      } while (seen.has(text) && guard < 60);
      seen.add(text);
      const unit = UNITS[lang][level.id][Math.min(3, Math.floor(i / (PER_LEVEL / 4)))];
      out.push({
        id: `${lang}-${level.id}-${i + 1}`, lang, level: level.id, unit,
        title: `${level.label} ${i + 1}: ${topic}`, keys: FOCUS[level.id], text,
      });
    }
  });
  return out;
}

export const LESSONS = [...build('en', EN_TEMPLATES), ...build('bn', BN_TEMPLATES)];

export const KEYBOARDS = {
  en: [['1','2','3','4','5','6','7','8','9','0'],['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l',';'],['z','x','c','v','b','n','m',',','.','/']],
  bn: [['১','২','৩','৪','৫','৬','৭','৮','৯','০'],['ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ'],['ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন'],['প','ফ','ব','ভ','ম','য','র','ল','শ','স'],['হ','ড়','ঢ়','য়','া','ি','ী','ু','ূ','ে']],
};


// --- Grammar system: 65 grammar lessons per language (650 lessons in total) ---
LEVELS.push({ id: 'grammar', label: 'Grammar', hint: 'Rules with example sentences' });
const GRAMMAR = {
  en: [
    ['Nouns', (p) => `A noun names a person, place or thing. ${p(EN.names)} lives in ${p(EN.cities)} and keeps ${p(EN.objects)} at home.`],
    ['Pronouns', (p) => `A pronoun replaces a noun, such as he, she, they or it. ${p(EN.names)} is my friend, and I study ${p(EN.subjects)} with them.`],
    ['Verbs', (p) => `A verb shows an action or a state. ${p(EN.names)} reads, writes and practises ${p(EN.subjects)} every day.`],
    ['Adjectives', (p) => `An adjective describes a noun. The kind ${p(EN.jobs)} gave ${p(EN.names)} a bright, useful book about ${p(EN.subjects)}.`],
    ['Adverbs', (p) => `An adverb tells us how, when or where something happens. ${p(EN.names)} typed carefully and finished the lesson quickly.`],
    ['Prepositions', (p) => `A preposition shows position or direction, such as in, on, under or beside. The cat slept under the chair near ${p(EN.places)}.`],
    ['Conjunctions', (p) => `A conjunction joins words or sentences, such as and, but, because or although. ${p(EN.names)} was tired, but the work was finished.`],
    ['Articles: A, An and The', (p) => `Use a before a consonant sound, an before a vowel sound, and the for a specific thing. ${p(EN.names)} ate an apple near the school.`],
    ['Present Simple Tense', (p) => `The present simple describes habits and facts. ${p(EN.names)} goes to ${p(EN.places)} every ${p(EN.days)} and studies ${p(EN.subjects)}.`],
    ['Past Simple Tense', (p) => `The past simple describes finished actions. Yesterday, ${p(EN.names)} visited ${p(EN.cities)}, bought ${p(EN.objects)}, and returned home late.`],
    ['Future Tense', (p) => `Use will plus the base verb for future plans. Tomorrow, ${p(EN.names)} will travel to ${p(EN.cities)} and will visit ${p(EN.places)}.`],
    ['Present Continuous', (p) => `Use am, is or are plus a verb ending in ing for actions happening now. ${p(EN.names)} is learning ${p(EN.subjects)} at this moment.`],
    ['Questions', (p) => `Questions often begin with who, what, where, when or why. Where does ${p(EN.names)} study ${p(EN.subjects)}, and when does the class start?`],
    ['Subject and Verb Agreement', (p) => `A singular subject takes a singular verb, and a plural subject takes a plural verb. The ${p(EN.jobs)} works hard, and the students listen carefully.`],
    ['Comparatives and Superlatives', (p) => `Use er for comparing two things and est for the highest degree. ${p(EN.cities)} is bigger than the village, but the capital is the biggest city.`],
    ['Punctuation', (p) => `A full stop ends a statement, a comma separates ideas, and a question mark ends a question. Are you ready, ${p(EN.names)}? Yes, I am ready.`],
    ['Passive Voice', (p) => `In the passive voice, the subject receives the action. The report was written by ${p(EN.names)} and was checked by the ${p(EN.jobs)}.`],
    ['Sentence Types', (p) => `Sentences can be statements, questions, commands or exclamations. Please open the book, ${p(EN.names)}, and read the first page carefully!`],
  ],
  bn: [
    ['বিশেষ্য', (p) => `বিশেষ্য হলো ব্যক্তি, স্থান বা বস্তুর নাম। ${p(BN.names)} ${p(BN.cities)} থাকে এবং বাড়িতে ${p(BN.objects)} রাখে।`],
    ['সর্বনাম', (p) => `সর্বনাম বিশেষ্যের পরিবর্তে ব্যবহৃত হয়, যেমন আমি, তুমি, সে ও তারা। ${p(BN.names)} আমার বন্ধু, আমি তার সঙ্গে ${p(BN.subjects)} পড়ি।`],
    ['ক্রিয়া', (p) => `ক্রিয়া কাজ বা অবস্থা প্রকাশ করে। ${p(BN.names)} প্রতিদিন পড়ে, লেখে এবং ${p(BN.subjects)} অনুশীলন করে।`],
    ['বিশেষণ', (p) => `বিশেষণ বিশেষ্যের গুণ প্রকাশ করে। দয়ালু ${p(BN.jobs)} ${p(BN.names)}কে ${p(BN.subjects)} বিষয়ে একটি সুন্দর ও কাজের বই দিলেন।`],
    ['ক্রিয়া-বিশেষণ', (p) => `ক্রিয়া-বিশেষণ কাজ কীভাবে, কখন বা কোথায় ঘটে তা জানায়। ${p(BN.names)} যত্নে টাইপ করল এবং দ্রুত পাঠ শেষ করল।`],
    ['অব্যয়', (p) => `অব্যয় শব্দের রূপ বদলায় না এবং বাক্যের অংশগুলো যুক্ত করে। ${p(BN.names)} ক্লান্ত ছিল, তবু কাজটি শেষ করেছিল।`],
    ['কারক', (p) => `কারক বাক্যে ক্রিয়ার সঙ্গে নামপদের সম্পর্ক প্রকাশ করে। ${p(BN.names)} কলম দিয়ে খাতায় ${p(BN.subjects)}র নোট লিখল।`],
    ['বচন', (p) => `বচন সংখ্যা প্রকাশ করে; একবচন একটি এবং বহুবচন অনেক বোঝায়। একজন ${p(BN.jobs)} এলেন, আর অনেক শিক্ষার্থী মন দিয়ে শুনল।`],
    ['লিঙ্গ', (p) => `লিঙ্গ পুরুষ, স্ত্রী বা উভয়কে প্রকাশ করে। রাজা ও রানী, বাবা ও মা এবং ছেলে ও মেয়ে এর উদাহরণ।`],
    ['বর্তমান কাল', (p) => `বর্তমান কাল অভ্যাস ও সাধারণ সত্য প্রকাশ করে। ${p(BN.names)} প্রতি ${p(BN.days)} ${p(BN.places)} যায় এবং ${p(BN.subjects)} পড়ে।`],
    ['অতীত কাল', (p) => `অতীত কাল শেষ হয়ে যাওয়া কাজ প্রকাশ করে। গতকাল ${p(BN.names)} ${p(BN.cities)} গিয়েছিল, ${p(BN.objects)} কিনেছিল এবং দেরিতে বাড়ি ফিরেছিল।`],
    ['ভবিষ্যৎ কাল', (p) => `ভবিষ্যৎ কাল আগামী কাজের পরিকল্পনা প্রকাশ করে। আগামীকাল ${p(BN.names)} ${p(BN.cities)} যাবে এবং ${p(BN.places)} ঘুরবে।`],
    ['প্রশ্নবোধক বাক্য', (p) => `প্রশ্নবোধক বাক্য কে, কী, কোথায়, কখন বা কেন দিয়ে শুরু হতে পারে। ${p(BN.names)} কোথায় ${p(BN.subjects)} পড়ে, আর ক্লাস কখন শুরু হয়?`],
    ['সন্ধি', (p) => `সন্ধি হলো পাশাপাশি দুটি ধ্বনির মিলন। বিদ্যা ও আলয় মিলে বিদ্যালয় হয়, আর মহা ও আত্মা মিলে মহাত্মা হয়।`],
    ['সমাস', (p) => `সমাসে একাধিক পদ মিলে একটি নতুন পদ গঠিত হয়। দেশের প্রেম থেকে দেশপ্রেম এবং বইয়ের মেলা থেকে বইমেলা হয়।`],
    ['উপসর্গ ও প্রত্যয়', (p) => `উপসর্গ শব্দের আগে এবং প্রত্যয় শব্দের পরে যুক্ত হয়ে নতুন অর্থ তৈরি করে। অজানা, সুন্দরতর ও পড়ুয়া এর উদাহরণ।`],
    ['বাক্যের প্রকার', (p) => `বাক্য বিবৃতি, প্রশ্ন, আদেশ বা বিস্ময় প্রকাশ করতে পারে। অনুগ্রহ করে বইটি খোলো, ${p(BN.names)}, এবং প্রথম পৃষ্ঠা মন দিয়ে পড়ো!`],
    ['যতিচিহ্ন', (p) => `দাঁড়ি বিবৃতি শেষ করে, কমা ধারণা আলাদা করে এবং প্রশ্নচিহ্ন প্রশ্ন শেষ করে। তুমি প্রস্তুত তো, ${p(BN.names)}? হ্যাঁ, আমি প্রস্তুত।`],
  ],
};
const GRAMMAR_UNITS = {
  en: ['Grammar Basics', 'Parts of Speech', 'Tenses and Sentences', 'Grammar Review'],
  bn: ['ব্যাকরণের ভিত্তি', 'পদ প্রকরণ', 'কাল ও বাক্য', 'ব্যাকরণ পুনরাবৃত্তি'],
};
['en', 'bn'].forEach((lang) => {
  const list = GRAMMAR[lang];
  const rand = rng(lang === 'bn' ? 4242 : 3131);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const seen = new Set();
  for (let i = 0; i < PER_LEVEL; i++) {
    let topic, text, guard = 0;
    do {
      const t = list[(i + Math.floor(rand() * list.length)) % list.length];
      topic = t[0];
      text = t[1](pick, i);
      guard++;
    } while (seen.has(text) && guard < 80);
    seen.add(text);
    LESSONS.push({
      id: `${lang}-grammar-${i + 1}`, lang, level: 'grammar',
      unit: GRAMMAR_UNITS[lang][Math.min(3, Math.floor(i / (PER_LEVEL / 4)))],
      title: `${lang === 'bn' ? 'ব্যাকরণ' : 'Grammar'} ${i + 1}: ${topic}`,
      keys: lang === 'bn' ? 'ব্যাকরণের নিয়ম' : 'grammar rules', text,
    });
  }
});
