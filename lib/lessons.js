const L = (id, lang, level, unit, title, keys, text) => ({ id, lang, level, unit, title, keys, text });

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', hint: 'Home row and first keys' },
  { id: 'intermediate', label: 'Intermediate', hint: 'Words, capitals and punctuation' },
  { id: 'advanced', label: 'Advanced', hint: 'Speed, numbers and long passages' },
];

export const LESSONS = [
  L('en-b1','en','beginner','Getting Started','J, F and Space','j f','jjj fff jfj fjf jj ff jjj fff jfj fjf'),
  L('en-b2','en','beginner','Getting Started','U, R and K Keys','u r k','juk ruf kur jur ruk fuk juk ruf kur jur'),
  L('en-b3','en','beginner','Getting Started','D, E and I Keys','d e i','die jed kid ride deer kied jide fred dike'),
  L('en-b4','en','beginner','Reaching Out','C, G and N Keys','c g n','can gin cup gun nice cage ring grin cane'),
  L('en-b5','en','beginner','Reaching Out','T, S and L Keys','t s l','last salt list tall tell sell lets silt slat'),
  L('en-b6','en','beginner','The Home Stretch','W, X, Q, Y, P and Z','w x q y p z','wax zip yap box quiz jump lazy puppy fox'),
  L('en-i1','en','intermediate','Word Building','Common Words','words','the quick brown fox jumps over the lazy dog and runs far away'),
  L('en-i2','en','intermediate','Word Building','Capitals and Names','shift','Dhaka is the capital of Bangladesh and London is the capital of England'),
  L('en-i3','en','intermediate','Punctuation','Period and Comma','.,','practice every day, type with care, and your speed will grow. keep going.'),
  L('en-i4','en','intermediate','Punctuation','Questions and Quotes','?','"can you type this?" she asked. "yes, I can type it very well now."'),
  L('en-i5','en','intermediate','Fluency','Daily Sentences','sentences','learning to type takes patience. sit up straight, keep your fingers on the home row, and look at the screen.'),
  L('en-i6','en','intermediate','Fluency','Intermediate Review','review','good typing is a skill for school, work and life. small daily practice makes a big difference over time.'),
  L('en-a1','en','advanced','Speed','Numbers Row','1234567890','call 01712345678 at 9:30 or send 250 taka before 12:45 on 27/12/2026'),
  L('en-a2','en','advanced','Speed','Symbols and Email','@ # %','write to hello@example.com and save 25% today! use code #SHIKA2026 now.'),
  L('en-a3','en','advanced','Accuracy','Tricky Words','accuracy','necessary rhythm occurrence embarrassment questionnaire bureaucracy definitely'),
  L('en-a4','en','advanced','Passages','Technology Passage','passage','technology changes how we learn, work and communicate. fast and accurate typing helps people share ideas clearly with the whole world.'),
  L('en-a5','en','advanced','Passages','Workplace Passage','passage','please review the attached report before the meeting on Monday morning and share your feedback with the team by the end of the day.'),
  L('en-a6','en','advanced','Assessment','Advanced Assessment','timed','the five boxing wizards jump quickly while the brave explorer crossed the wide river and discovered a quiet village beyond the green hills.'),
  L('bn-b1','bn','beginner','শুরু করা','ক, ত ও স্পেস','ক ত','ককক ততত কতক তকত কক তত ককক ততত কতক'),
  L('bn-b2','bn','beginner','শুরু করা','ম, ন ও র','ম ন র','মন রন মর নর মনন রমন নরম মরন রনম'),
  L('bn-b3','bn','beginner','শুরু করা','া, ি ও ু কার','া ি ু','কা কি কু তা তি তু মা মি মু না নি নু'),
  L('bn-b4','bn','beginner','হাত বাড়ানো','ব, ল ও স','ব ল স','বল সব লব সল বলব সবল লসল বসল'),
  L('bn-b5','bn','beginner','হাত বাড়ানো','প, দ ও গ','প দ গ','পদ গদ দপ গপ পদগ দগপ গপদ পগদ'),
  L('bn-b6','bn','beginner','প্রথম ধাপ শেষ','সহজ শব্দ','শব্দ','কলম বই মন রাত দিন গান পানি বাড়ি'),
  L('bn-i1','bn','intermediate','শব্দ গঠন','প্রতিদিনের শব্দ','শব্দ','আমি প্রতিদিন টাইপিং অনুশীলন করি এবং ধীরে ধীরে দ্রুত হই'),
  L('bn-i2','bn','intermediate','শব্দ গঠন','বাংলাদেশ','বাক্য','বাংলাদেশ একটি সুন্দর দেশ। ঢাকা আমাদের রাজধানী।'),
  L('bn-i3','bn','intermediate','যতিচিহ্ন','দাঁড়ি ও কমা','। ,','মন দিয়ে অনুশীলন করো, ভুল কমবে, গতি বাড়বে। প্রতিদিন চেষ্টা করো।'),
  L('bn-i4','bn','intermediate','যতিচিহ্ন','প্রশ্নবোধক বাক্য','?','তুমি কি আজ অনুশীলন করেছ? হ্যাঁ, আমি আজ অনেক অনুশীলন করেছি।'),
  L('bn-i5','bn','intermediate','সাবলীলতা','ছোট অনুচ্ছেদ','অনুচ্ছেদ','সকালে ঘুম থেকে উঠে আমি বই পড়ি। তারপর কম্পিউটারে টাইপিং অনুশীলন করি।'),
  L('bn-i6','bn','intermediate','সাবলীলতা','মধ্যম পর্যায়ের পুনরাবৃত্তি','পুনরাবৃত্তি','ধৈর্য ধরে অনুশীলন করলে বাংলা টাইপিং সহজ হয়ে যায় এবং আত্মবিশ্বাস বাড়ে।'),
  L('bn-a1','bn','advanced','গতি','বাংলা সংখ্যা','১২৩৪৫৬৭৮৯০','আজ ২৭ ডিসেম্বর ২০২৬। সকাল ৯টা ৩০ মিনিটে ক্লাস শুরু হবে।'),
  L('bn-a2','bn','advanced','গতি','যুক্তাক্ষর অনুশীলন','যুক্তাক্ষর','শিক্ষা, স্বাস্থ্য, প্রযুক্তি, বিশ্ববিদ্যালয়, কর্মক্ষেত্র, সৃজনশীলতা'),
  L('bn-a3','bn','advanced','নির্ভুলতা','কঠিন শব্দ','শব্দ','প্রতিযোগিতা, দায়িত্বশীলতা, আন্তর্জাতিক, পরিবেশবান্ধব, সচেতনতা'),
  L('bn-a4','bn','advanced','অনুচ্ছেদ','প্রযুক্তি অনুচ্ছেদ','অনুচ্ছেদ','প্রযুক্তি আমাদের শিক্ষা, কাজ ও যোগাযোগের ধরন বদলে দিয়েছে। দ্রুত ও নির্ভুল টাইপিং সবার জন্য গুরুত্বপূর্ণ দক্ষতা।'),
  L('bn-a5','bn','advanced','অনুচ্ছেদ','কর্মক্ষেত্রের অনুচ্ছেদ','অনুচ্ছেদ','অনুগ্রহ করে সোমবার সকালের সভার আগে প্রতিবেদনটি দেখে নিন এবং দিনের শেষে আপনার মতামত দলকে জানান।'),
  L('bn-a6','bn','advanced','মূল্যায়ন','উন্নত মূল্যায়ন','সময়ভিত্তিক','সবুজ পাহাড়ের পাশ দিয়ে বয়ে চলা নদীটি গ্রামের মানুষের জীবনে আনন্দ, পানি ও নতুন আশা নিয়ে আসে প্রতিদিন।'),
];

export const KEYBOARDS = {
  en: [['1','2','3','4','5','6','7','8','9','0'],['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l',';'],['z','x','c','v','b','n','m',',','.','/']],
  bn: [['১','২','৩','৪','৫','৬','৭','৮','৯','০'],['ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ'],['ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন'],['প','ফ','ব','ভ','ম','য','র','ল','শ','স'],['হ','ড়','ঢ়','য়','া','ি','ী','ু','ূ','ে']],
};
