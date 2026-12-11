export type Language = 'en' | 'bn';
export type Localized = { en: string; bn: string };
export const site = {
  name: 'Explore Bhola',
  heroImage: '/images/bhola-river.png',
  upazilas: [
    { en: 'Bhola Sadar', bn: 'ভোলা সদর', icon: 'landmark' },
    { en: 'Borhanuddin', bn: 'বোরহানউদ্দিন', icon: 'palm' },
    { en: 'Daulatkhan', bn: 'দৌলতখান', icon: 'waves' },
    { en: 'Tazumuddin', bn: 'তজুমদ্দিন', icon: 'sun' },
    { en: 'Lalmohan', bn: 'লালমোহন', icon: 'tree' },
    { en: 'Char Fasson', bn: 'চরফ্যাশন', icon: 'compass' },
    { en: 'Monpura', bn: 'মনপুরা', icon: 'ship' },
  ],
  places: [
    { title: { en: 'Char Kukri Mukri', bn: 'চর কুকরি মুকরি' }, category: { en: 'NATURE & WILDLIFE', bn: 'প্রকৃতি ও বন্যপ্রাণী' }, description: { en: 'A peaceful island landscape to discover at nature’s pace.', bn: 'প্রকৃতির ছন্দে ঘুরে দেখুন শান্ত দ্বীপের সৌন্দর্য।' }, image: '/images/coastal-nature.png' },
    { title: { en: 'Monpura Island', bn: 'মনপুরা দ্বীপ' }, category: { en: 'ISLAND ESCAPE', bn: 'দ্বীপ ভ্রমণ' }, description: { en: 'Find quiet moments and wide-open river views.', bn: 'নদীর বিস্তৃত দৃশ্যে খুঁজে নিন শান্ত কিছু মুহূর্ত।' }, image: '/images/island-life.png' },
    { title: { en: 'Jacob Tower, Char Fasson', bn: 'জ্যাকব টাওয়ার, চরফ্যাশন' }, category: { en: 'LANDMARK', bn: 'দর্শনীয় স্থাপনা' }, description: { en: 'Discover a well-known landmark in Char Fasson.', bn: 'চরফ্যাশনের পরিচিত একটি দর্শনীয় স্থাপনা।' }, image: '/images/island-life.png' },
    { title: { en: 'Bhola Launch Ghat', bn: 'ভোলা লঞ্চ ঘাট' }, category: { en: 'RIVERSIDE', bn: 'নদীপাড়' }, description: { en: 'Explore Bhola’s connection to its rivers.', bn: 'নদীর সঙ্গে ভোলার যোগাযোগের একটি পরিচিত স্থান।' }, image: '/images/bhola-river.png' },
    { title: { en: 'Rivers and chars of Bhola', bn: 'ভোলার নদী ও চর' }, category: { en: 'RIVER LANDSCAPES', bn: 'নদী ও প্রকৃতি' }, description: { en: 'Discover the waterways and island landscapes of Bhola.', bn: 'ভোলার নদী আর চরের প্রকৃতিকে নতুন করে জানুন।' }, image: '/images/coastal-nature.png' },
  ],
};
export const copy = {
 en: {
  top:'Discover the island district of Bangladesh', home:'Home', explore:'Explore Places', listings:'Listings', about:'About', contact:'Contact', business:'List your business',
  eyebrow:'WELCOME TO BHOLA', heroTitle:'Explore Bhola', tagline:'The beauty of Bhola, in the palm of your hand.', heroText:'Discover the beauty, stories and soul of Bhola — Bangladesh’s island district.', searchPlaceholder:'Where would you like to explore?', search:'Search', searchHint:'Try a place or upazila',
  introLabel:'EXPLORE BY AREA', introTitle:'Seven upazilas, endless stories', introText:'From riverside towns to peaceful islands, your next discovery starts here.', viewAll:'Explore all areas',
  mapLabel:'GET TO KNOW BHOLA', mapTitle:'A little island. A lot to discover.', mapText:'Surrounded by rivers and open skies, Bhola is a place to slow down, look closer and find something wonderful.', mapLink:'Open map', mapNote:'Explore Bhola on OpenStreetMap',
  placesLabel:'FIND YOUR INSPIRATION', placesTitle:'Places worth the journey', placesText:'A little inspiration for your next adventure in Bhola.', discover:'Discover place', imagesNote:'Images are AI-generated illustrations, not photographs of the named places.',
  whyLabel:'TRAVEL WITH CONFIDENCE', whyTitle:'A better way to discover local', whyText:'We’re building a thoughtful space for visitors and local communities to connect.',
  features:[['Here to help','Find useful information for your journey.'],['A trusted space','Thoughtful local discovery, made simple.'],['Online payments','A feature planned for the future.'],['Local businesses','A place for local businesses to be discovered.']],
  ctaTitle:'Have a local story to share?', ctaText:'Let’s help more people discover the best of Bhola, together.', cta:'Get in touch', footerText:'Discover the places, people and stories that make Bhola special.', quick:'Quick links', exploreFooter:'Explore', contactFooter:'Get in touch', footerNote:'Made with love for Bhola.', menu:'Open menu', close:'Close menu', noResults:'No matching area or place found. Try another search.', result:'Search results', all:'Show all', imageLabel:'Illustrative image', social:'Facebook page coming soon', scroll:'Scroll to discover', brandLine:'THE ISLAND IS CALLING', location:'Bhola, Bangladesh', rights:'All rights reserved.', together:'EXPLORE TOGETHER', categoriesLabel:'FIND WHAT YOU NEED', categoriesTitle:'Explore by category', categoriesText:'Discover more of Bhola, your way.', categoryNotice:'Listings are coming soon. No businesses have been added yet.', contactPending:'Contact details coming soon', creditTitle:'Developer & support', creditPending:'Credits coming soon', mapPlaceholder:'Verified map data and markers will be added here.', searchArea:'Search this area on OpenStreetMap', heroImageNote:'AI-generated illustrative image',
 },
 bn: {
  top:'বাংলাদেশের দ্বীপ জেলা আবিষ্কার করুন', home:'হোম', explore:'ঘুরে দেখুন', listings:'তালিকা', about:'আমাদের কথা', contact:'যোগাযোগ', business:'আপনার ব্যবসা যুক্ত করুন',
  eyebrow:'স্বাগতম ভোলায়', heroTitle:'এক্সপ্লোর ভোলা', tagline:'ভোলার সৌন্দর্য, এবার আপনার হাতের মুঠোয়।', heroText:'নদী, প্রকৃতি আর মানুষের গল্পে আবিষ্কার করুন বাংলাদেশের দ্বীপ জেলা ভোলাকে।', searchPlaceholder:'কোথায় ঘুরতে যেতে চান?', search:'খুঁজুন', searchHint:'স্থান বা উপজেলার নাম লিখুন',
  introLabel:'এলাকা ধরে ঘুরুন', introTitle:'সাত উপজেলা, অগণিত গল্প', introText:'নদীপাড়ের জনপদ থেকে শান্ত দ্বীপ—আপনার পরবর্তী ভ্রমণ শুরু হোক এখানেই।', viewAll:'সব উপজেলা দেখুন',
  mapLabel:'ভোলাকে জানুন', mapTitle:'একটি দ্বীপ, অনেক আবিষ্কার।', mapText:'নদী আর খোলা আকাশে ঘেরা ভোলায় একটু থামুন, চারপাশ দেখুন আর খুঁজে নিন নতুন সৌন্দর্য।', mapLink:'মানচিত্র খুলুন', mapNote:'OpenStreetMap-এ ভোলা দেখুন',
  placesLabel:'ভ্রমণের অনুপ্রেরণা', placesTitle:'যেসব জায়গায় যেতে মন চায়', placesText:'ভোলায় আপনার পরবর্তী ভ্রমণের জন্য কিছু অনুপ্রেরণা।', discover:'জায়গাটি দেখুন', imagesNote:'ছবিগুলো AI দিয়ে তৈরি প্রতীকী ছবি; নির্দিষ্ট স্থানগুলোর প্রকৃত ছবি নয়।',
  whyLabel:'নিশ্চিন্তে ভ্রমণ করুন', whyTitle:'স্থানীয় অভিজ্ঞতা খোঁজার নতুন উপায়', whyText:'ভ্রমণকারী ও স্থানীয় মানুষকে যুক্ত করতে আমরা একটি যত্নশীল প্ল্যাটফর্ম তৈরি করছি।',
  features:[['পাশে আছি','আপনার ভ্রমণের প্রয়োজনীয় তথ্য খুঁজুন।'],['বিশ্বস্ত প্ল্যাটফর্ম','সহজে স্থানীয় অভিজ্ঞতা আবিষ্কারের প্রয়াস।'],['অনলাইন পেমেন্ট','ভবিষ্যতে যুক্ত করার পরিকল্পনা রয়েছে।'],['স্থানীয় ব্যবসা','স্থানীয় ব্যবসা খুঁজে পাওয়ার একটি জায়গা।']],
  ctaTitle:'আপনার স্থানীয় গল্পটি জানাতে চান?', ctaText:'একসঙ্গে আরও মানুষের কাছে পৌঁছে দিই ভোলার সৌন্দর্য।', cta:'যোগাযোগ করুন', footerText:'ভোলার বিশেষ জায়গা, মানুষ আর গল্পগুলোকে নতুন করে জানুন।', quick:'প্রয়োজনীয় লিংক', exploreFooter:'ঘুরে দেখুন', contactFooter:'যোগাযোগ', footerNote:'ভোলার প্রতি ভালোবাসায় তৈরি।', menu:'মেনু খুলুন', close:'মেনু বন্ধ করুন', noResults:'কোনো এলাকা বা স্থান পাওয়া যায়নি। অন্য নাম দিয়ে খুঁজুন।', result:'অনুসন্ধানের ফলাফল', all:'সব দেখুন', imageLabel:'প্রতীকী ছবি', social:'ফেসবুক পেজের লিংক শীঘ্রই যুক্ত হবে', scroll:'নিচে দেখুন', brandLine:'দ্বীপের ডাকে সাড়া দিন', location:'ভোলা, বাংলাদেশ', rights:'সর্বস্বত্ব সংরক্ষিত।', together:'একসঙ্গে আবিষ্কার', categoriesLabel:'প্রয়োজন অনুযায়ী খুঁজুন', categoriesTitle:'বিভাগ ধরে ঘুরে দেখুন', categoriesText:'আপনার প্রয়োজন অনুযায়ী ভোলাকে জানুন।', categoryNotice:'তালিকা শীঘ্রই আসছে। এখনো কোনো ব্যবসা যুক্ত করা হয়নি।', contactPending:'যোগাযোগের তথ্য শীঘ্রই যুক্ত হবে', creditTitle:'ডেভেলপার ও সহায়তা', creditPending:'পরিচিতি শীঘ্রই যুক্ত হবে', mapPlaceholder:'যাচাইকৃত মানচিত্র ও স্থানের চিহ্ন এখানে যুক্ত করা হবে।', searchArea:'OpenStreetMap-এ এই এলাকা খুঁজুন', heroImageNote:'AI দিয়ে তৈরি প্রতীকী ছবি',
 }
};

export const categories = [
 { en:'Tourist Places', bn:'পর্যটন স্থান', icon:'landmark' },
 { en:'Hotels & Resorts', bn:'হোটেল ও রিসোর্ট', icon:'bed' },
 { en:'Restaurants', bn:'রেস্তোরাঁ', icon:'utensils' },
 { en:'Launch & Transport', bn:'লঞ্চ ও পরিবহন', icon:'ship' },
 { en:'Banks & ATMs', bn:'ব্যাংক ও এটিএম', icon:'bank' },
 { en:'Hospitals & Medical Services', bn:'হাসপাতাল ও চিকিৎসাসেবা', icon:'hospital' },
 { en:'Police & Emergency Services', bn:'পুলিশ ও জরুরি সেবা', icon:'shield' },
];
