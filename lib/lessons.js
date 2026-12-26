const L = (id, lang, level, unit, title, keys, text) => ({ id, lang, level, unit, title, keys, text });

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', hint: 'Home row and first keys' },
  { id: 'intermediate', label: 'Intermediate', hint: 'Words, capitals and punctuation' },
  { id: 'advanced', label: 'Advanced', hint: 'Speed, numbers and long passages' },
];

// Every lesson uses proper, meaningful words and sentences in both languages.
export const LESSONS = [
  L('en-b1','en','beginner','Getting Started','J and F in Real Words','j f','Jeff and Fred jump fast, laugh often, and enjoy fresh fruit juice.'),
  L('en-b2','en','beginner','Getting Started','U, R and K in Real Words','u r k','Ruth runs up the rocky road to work under a bright blue sky.'),
  L('en-b3','en','beginner','Getting Started','D, E and I in Real Words','d e i','Dina rides a red bike beside the wide river every evening.'),
  L('en-b4','en','beginner','Reaching Out','C, G and N in Real Words','c g n','Grace can sing a nice song in the green garden near the canal.'),
  L('en-b5','en','beginner','Reaching Out','T, S and L in Real Words','t s l','Sara sits still, listens to a soft song, and smiles at the tall trees.'),
  L('en-b6','en','beginner','The Home Stretch','W, X, Q, Y, P and Z in Real Words','w x q y p z','Jack jumps over a lazy fox by the quiet pond on a sunny day.'),
  L('en-i1','en','intermediate','Word Building','Common Words in a Sentence','words','The quick brown fox jumps over the lazy dog and runs far away.'),
  L('en-i2','en','intermediate','Word Building','Capitals and Names','shift','Dhaka is the capital of Bangladesh and London is the capital of England.'),
  L('en-i3','en','intermediate','Punctuation','Period and Comma','.,','Practice every day, type with care, and your speed will grow. Keep going.'),
  L('en-i4','en','intermediate','Punctuation','Questions and Quotes','?','"Can you type this sentence?" she asked. "Yes, I can type it very well now."'),
  L('en-i5','en','intermediate','Fluency','Daily Sentences','sentences','Learning to type takes patience. Sit up straight, keep your fingers on the home row, and look at the screen.'),
  L('en-i6','en','intermediate','Fluency','Intermediate Review','review','Good typing is a useful skill for school, work and life. Small daily practice makes a big difference over time.'),
  L('en-a1','en','advanced','Speed','Numbers in a Real Message','1234567890','Please call 01712345678 at 9:30 or send 250 taka before 12:45 on 27/12/2026.'),
  L('en-a2','en','advanced','Speed','Symbols and Email','@ # %','Write to hello@example.com and save 25% today! Use the code #SHIKA2026 now.'),
  L('en-a3','en','advanced','Accuracy','Tricky Words in Sentences','accuracy','It is definitely necessary to keep a steady rhythm, even when a questionnaire feels embarrassing.'),
  L('en-a4','en','advanced','Passages','Technology Passage','passage','Technology changes how we learn, work and communicate. Fast and accurate typing helps people share ideas clearly with the whole world.'),
  L('en-a5','en','advanced','Passages','Workplace Passage','passage','Please review the attached report before the meeting on Monday morning and share your feedback with the team by the end of the day.'),
  L('en-a6','en','advanced','Assessment','Advanced Assessment','timed','The brave explorer crossed the wide river, climbed the green hills, and discovered a quiet village where people welcomed him warmly.'),
  L('bn-b1','bn','beginner','শুরু করা','ক ও ত দিয়ে সহজ বাক্য','ক ত','কত কথা, কত কাজ! তুমি কেমন আছো? আমি খুব ভালো আছি।'),
  L('bn-b2','bn','beginner','শুরু করা','ম, ন ও র দিয়ে সহজ বাক্য','ম ন র','মন ভালো থাকলে কাজ ভালো হয়। রনি মন দিয়ে বই পড়ে।'),
  L('bn-b3','bn','beginner','শুরু করা','া, ি ও ু কার দিয়ে বাক্য','া ি ু','মা বাড়িতে আছেন। কুসুম ফুল ফুটেছে, আর মিতা বই পড়ছে।'),
  L('bn-b4','bn','beginner','হাত বাড়ানো','ব, ল ও স দিয়ে বাক্য','ব ল স','সবাই মিলে খেললে মন ভালো থাকে। বল নিয়ে মাঠে চলো।'),
  L('bn-b5','bn','beginner','হাত বাড়ানো','প, দ ও গ দিয়ে বাক্য','প দ গ','পদ্ম ফুল পুকুরে ফোটে। বড় গাছ আমাদের ঠান্ডা ছায়া দেয়।'),
  L('bn-b6','bn','beginner','প্রথম ধাপ শেষ','সহজ বাংলা বাক্য','বাক্য','আমি কলম দিয়ে খাতায় নাম লিখি। রাতে বাড়িতে বসে গান শুনি।'),
  L('bn-i1','bn','intermediate','শব্দ গঠন','প্রতিদিনের বাক্য','বাক্য','আমি প্রতিদিন টাইপিং অনুশীলন করি এবং ধীরে ধীরে দ্রুত হই।'),
  L('bn-i2','bn','intermediate','শব্দ গঠন','বাংলাদেশ','বাক্য','বাংলাদেশ একটি সুন্দর দেশ। ঢাকা আমাদের রাজধানী।'),
  L('bn-i3','bn','intermediate','যতিচিহ্ন','দাঁড়ি ও কমা','। ,','মন দিয়ে অনুশীলন করো, ভুল কমবে, গতি বাড়বে। প্রতিদিন চেষ্টা করো।'),
  L('bn-i4','bn','intermediate','যতিচিহ্ন','প্রশ্নবোধক বাক্য','?','তুমি কি আজ অনুশীলন করেছ? হ্যাঁ, আমি আজ অনেক অনুশীলন করেছি।'),
  L('bn-i5','bn','intermediate','সাবলীলতা','ছোট অনুচ্ছেদ','অনুচ্ছেদ','সকালে ঘুম থেকে উঠে আমি বই পড়ি। তারপর কম্পিউটারে টাইপিং অনুশীলন করি।'),
  L('bn-i6','bn','intermediate','সাবলীলতা','মধ্যম পর্যায়ের পুনরাবৃত্তি','পুনরাবৃত্তি','ধৈর্য ধরে অনুশীলন করলে বাংলা টাইপিং সহজ হয়ে যায় এবং আত্মবিশ্বাস বাড়ে।'),
  L('bn-a1','bn','advanced','গতি','বাংলা সংখ্যাসহ বাক্য','১২৩৪৫৬৭৮৯০','আজ ২৭ ডিসেম্বর ২০২৬। সকাল ৯টা ৩০ মিনিটে আমাদের ক্লাস শুরু হবে।'),
  L('bn-a2','bn','advanced','গতি','যুক্তাক্ষরসহ বাক্য','যুক্তাক্ষর','শিক্ষা ও প্রযুক্তি বিশ্ববিদ্যালয়ের শিক্ষার্থীদের কর্মক্ষেত্রে এগিয়ে রাখে।'),
  L('bn-a3','bn','advanced','নির্ভুলতা','কঠিন শব্দসহ বাক্য','বাক্য','প্রতিযোগিতায় দায়িত্বশীলতা ও সচেতনতা আন্তর্জাতিক মানের সাফল্য আনে।'),
  L('bn-a4','bn','advanced','অনুচ্ছেদ','প্রযুক্তি অনুচ্ছেদ','অনুচ্ছেদ','প্রযুক্তি আমাদের শিক্ষা, কাজ ও যোগাযোগের ধরন বদলে দিয়েছে। দ্রুত ও নির্ভুল টাইপিং সবার জন্য গুরুত্বপূর্ণ দক্ষতা।'),
  L('bn-a5','bn','advanced','অনুচ্ছেদ','কর্মক্ষেত্রের অনুচ্ছেদ','অনুচ্ছেদ','অনুগ্রহ করে সোমবার সকালের সভার আগে প্রতিবেদনটি দেখে নিন এবং দিনের শেষে আপনার মতামত দলকে জানান।'),
  L('bn-a6','bn','advanced','মূল্যায়ন','উন্নত মূল্যায়ন','সময়ভিত্তিক','সবুজ পাহাড়ের পাশ দিয়ে বয়ে চলা নদীটি গ্রামের মানুষের জীবনে আনন্দ, পানি ও নতুন আশা নিয়ে আসে প্রতিদিন।'),
];

export const KEYBOARDS = {
  en: [['1','2','3','4','5','6','7','8','9','0'],['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l',';'],['z','x','c','v','b','n','m',',','.','/']],
  bn: [['১','২','৩','৪','৫','৬','৭','৮','৯','০'],['ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ'],['ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন'],['প','ফ','ব','ভ','ম','য','র','ল','শ','স'],['হ','ড়','ঢ়','য়','া','ি','ী','ু','ূ','ে']],
};
