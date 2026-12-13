    /* ============================================================================
       1. GLOBAL & INDIAN CITY DATABASE (62 CITIES) + BILINGUAL TABLES
       ============================================================================ */
    const CITIES_DB = [
      { name: 'Belagavi, Karnataka, India', lat: 15.8497, lon: 74.4977, tz: 5.5 },
      { name: 'New Delhi, India', lat: 28.6139, lon: 77.2090, tz: 5.5 },
      { name: 'Mumbai, Maharashtra, India', lat: 19.0760, lon: 72.8777, tz: 5.5 },
      { name: 'Pune, Maharashtra, India', lat: 18.5204, lon: 73.8567, tz: 5.5 },
      { name: 'Satara, Maharashtra, India', lat: 17.6805, lon: 74.0183, tz: 5.5 },
      { name: 'Kolhapur, Maharashtra, India', lat: 16.7050, lon: 74.2433, tz: 5.5 },
      { name: 'Sangli, Maharashtra, India', lat: 16.8524, lon: 74.5815, tz: 5.5 },
      { name: 'Nagpur, Maharashtra, India', lat: 21.1458, lon: 79.0882, tz: 5.5 },
      { name: 'Nashik, Maharashtra, India', lat: 19.9975, lon: 73.7898, tz: 5.5 },
      { name: 'Bengaluru, Karnataka, India', lat: 12.9716, lon: 77.5946, tz: 5.5 },
      { name: 'Hubballi-Dharwad, Karnataka, India', lat: 15.3647, lon: 75.1240, tz: 5.5 },
      { name: 'Mysuru, Karnataka, India', lat: 12.2958, lon: 76.6394, tz: 5.5 },
      { name: 'Mangaluru, Karnataka, India', lat: 12.9141, lon: 74.8560, tz: 5.5 },
      { name: 'Udupi, Karnataka, India', lat: 13.3409, lon: 74.7421, tz: 5.5 },
      { name: 'Kalaburagi, Karnataka, India', lat: 17.3297, lon: 76.8343, tz: 5.5 },
      { name: 'Shivamogga, Karnataka, India', lat: 13.9299, lon: 75.5681, tz: 5.5 },
      { name: 'Varanasi (Kashi), Uttar Pradesh, India', lat: 25.3176, lon: 82.9739, tz: 5.5 },
      { name: 'Ujjain (Jyotish Prime Meridian), MP, India', lat: 23.1765, lon: 75.7885, tz: 5.5 },
      { name: 'Ayodhya, Uttar Pradesh, India', lat: 26.7922, lon: 82.1998, tz: 5.5 },
      { name: 'Mathura, Uttar Pradesh, India', lat: 27.4924, lon: 77.6737, tz: 5.5 },
      { name: 'Prayagraj, Uttar Pradesh, India', lat: 25.4358, lon: 81.8463, tz: 5.5 },
      { name: 'Lucknow, Uttar Pradesh, India', lat: 26.8467, lon: 80.9462, tz: 5.5 },
      { name: 'Kanpur, Uttar Pradesh, India', lat: 26.4499, lon: 80.3319, tz: 5.5 },
      { name: 'Haridwar, Uttarakhand, India', lat: 29.9457, lon: 78.1642, tz: 5.5 },
      { name: 'Rishikesh, Uttarakhand, India', lat: 30.0869, lon: 78.2676, tz: 5.5 },
      { name: 'Jaipur, Rajasthan, India', lat: 26.9124, lon: 75.7873, tz: 5.5 },
      { name: 'Jodhpur, Rajasthan, India', lat: 26.2389, lon: 73.0243, tz: 5.5 },
      { name: 'Udaipur, Rajasthan, India', lat: 24.5854, lon: 73.7125, tz: 5.5 },
      { name: 'Ahmedabad, Gujarat, India', lat: 23.0225, lon: 72.5714, tz: 5.5 },
      { name: 'Surat, Gujarat, India', lat: 21.1702, lon: 72.8311, tz: 5.5 },
      { name: 'Vadodara, Gujarat, India', lat: 22.3072, lon: 73.1812, tz: 5.5 },
      { name: 'Dwarka, Gujarat, India', lat: 22.2442, lon: 68.9685, tz: 5.5 },
      { name: 'Kolkata, West Bengal, India', lat: 22.5726, lon: 88.3639, tz: 5.5 },
      { name: 'Chennai, Tamil Nadu, India', lat: 13.0827, lon: 80.2707, tz: 5.5 },
      { name: 'Madurai, Tamil Nadu, India', lat: 9.9252, lon: 78.1198, tz: 5.5 },
      { name: 'Kanchipuram, Tamil Nadu, India', lat: 12.8342, lon: 79.7036, tz: 5.5 },
      { name: 'Coimbatore, Tamil Nadu, India', lat: 11.0168, lon: 76.9558, tz: 5.5 },
      { name: 'Hyderabad, Telangana, India', lat: 17.3850, lon: 78.4867, tz: 5.5 },
      { name: 'Tirupati, Andhra Pradesh, India', lat: 13.6288, lon: 79.4192, tz: 5.5 },
      { name: 'Visakhapatnam, Andhra Pradesh, India', lat: 17.6868, lon: 83.2185, tz: 5.5 },
      { name: 'Thiruvananthapuram, Kerala, India', lat: 8.5241, lon: 76.9366, tz: 5.5 },
      { name: 'Kochi, Kerala, India', lat: 9.9312, lon: 76.2673, tz: 5.5 },
      { name: 'Bhopal, Madhya Pradesh, India', lat: 23.2599, lon: 77.4126, tz: 5.5 },
      { name: 'Indore, Madhya Pradesh, India', lat: 22.7196, lon: 75.8577, tz: 5.5 },
      { name: 'Patna, Bihar, India', lat: 25.5941, lon: 85.1376, tz: 5.5 },
      { name: 'Bhubaneswar, Odisha, India', lat: 20.2961, lon: 85.8245, tz: 5.5 },
      { name: 'Puri, Odisha, India', lat: 19.8135, lon: 85.8312, tz: 5.5 },
      { name: 'Guwahati, Assam, India', lat: 26.1445, lon: 91.7362, tz: 5.5 },
      { name: 'Chandigarh, India', lat: 30.7333, lon: 76.7794, tz: 5.5 },
      { name: 'Amritsar, Punjab, India', lat: 31.6340, lon: 74.8723, tz: 5.5 },
      { name: 'Jammu, J&K, India', lat: 32.7266, lon: 74.8570, tz: 5.5 },
      { name: 'Panaji, Goa, India', lat: 15.4909, lon: 73.8278, tz: 5.5 },
      { name: 'Kathmandu, Nepal', lat: 27.7172, lon: 85.3240, tz: 5.75 },
      { name: 'Colombo, Sri Lanka', lat: 6.9271, lon: 79.8612, tz: 5.5 },
      { name: 'Dubai, UAE', lat: 25.2048, lon: 55.2708, tz: 4.0 },
      { name: 'Singapore', lat: 1.3521, lon: 103.8198, tz: 8.0 },
      { name: 'Tokyo, Japan', lat: 35.6762, lon: 139.6503, tz: 9.0 },
      { name: 'Sydney, Australia', lat: -33.8688, lon: 151.2093, tz: 10.0 },
      { name: 'London, United Kingdom', lat: 51.5074, lon: -0.1278, tz: 0.0 },
      { name: 'New York, USA', lat: 40.7128, lon: -74.0060, tz: -5.0 },
      { name: 'San Francisco, USA', lat: 37.7749, lon: -122.4194, tz: -8.0 },
      { name: 'Toronto, Canada', lat: 43.6532, lon: -79.3832, tz: -5.0 }
    ];

    const RASHIS = [
      { id: 0, name: 'Aries', sanskrit: 'Mesha', hi: 'मेष', lord: 'Mars', symbol: '♈', element: 'Fire', varna: 1, vashya: 'Chatushpada', even: false },
      { id: 1, name: 'Taurus', sanskrit: 'Vrishabha', hi: 'वृषभ', lord: 'Venus', symbol: '♉', element: 'Earth', varna: 2, vashya: 'Chatushpada', even: true },
      { id: 2, name: 'Gemini', sanskrit: 'Mithuna', hi: 'मिथुन', lord: 'Mercury', symbol: '♊', element: 'Air', varna: 3, vashya: 'Dwipada', even: false },
      { id: 3, name: 'Cancer', sanskrit: 'Karka', hi: 'कर्क', lord: 'Moon', symbol: '♋', element: 'Water', varna: 4, vashya: 'Jalachara', even: true },
      { id: 4, name: 'Leo', sanskrit: 'Simha', hi: 'सिंह', lord: 'Sun', symbol: '♌', element: 'Fire', varna: 1, vashya: 'Vanachara', even: false },
      { id: 5, name: 'Virgo', sanskrit: 'Kanya', hi: 'कन्या', lord: 'Mercury', symbol: '♍', element: 'Earth', varna: 2, vashya: 'Dwipada', even: true },
      { id: 6, name: 'Libra', sanskrit: 'Tula', hi: 'तुला', lord: 'Venus', symbol: '♎', element: 'Air', varna: 3, vashya: 'Dwipada', even: false },
      { id: 7, name: 'Scorpio', sanskrit: 'Vrishchika', hi: 'वृश्चिक', lord: 'Mars', symbol: '♏', element: 'Water', varna: 4, vashya: 'Keeta', even: true },
      { id: 8, name: 'Sagittarius', sanskrit: 'Dhanu', hi: 'धनु', lord: 'Jupiter', symbol: '♐', element: 'Fire', varna: 1, vashya: 'Dwipada', even: false },
      { id: 9, name: 'Capricorn', sanskrit: 'Makara', hi: 'मकर', lord: 'Saturn', symbol: '♑', element: 'Earth', varna: 2, vashya: 'Jalachara', even: true },
      { id: 10, name: 'Aquarius', sanskrit: 'Kumbha', hi: 'कुम्भ', lord: 'Saturn', symbol: '♒', element: 'Air', varna: 3, vashya: 'Dwipada', even: false },
      { id: 11, name: 'Pisces', sanskrit: 'Meena', hi: 'मीन', lord: 'Jupiter', symbol: '♓', element: 'Water', varna: 4, vashya: 'Jalachara', even: true }
    ];

    const NAKSHATRAS = [
      { name: 'Ashwini', hi: 'अश्विनी', lord: 'Ketu', gana: 'Deva', nadi: 'Adi', yoni: 'Horse' },
      { name: 'Bharani', hi: 'भरणी', lord: 'Venus', gana: 'Manushya', nadi: 'Madhya', yoni: 'Elephant' },
      { name: 'Krittika', hi: 'कृत्तिका', lord: 'Sun', gana: 'Rakshasa', nadi: 'Antya', yoni: 'Sheep' },
      { name: 'Rohini', hi: 'रोहिणी', lord: 'Moon', gana: 'Manushya', nadi: 'Antya', yoni: 'Serpent' },
      { name: 'Mrigashira', hi: 'मृगशिरा', lord: 'Mars', gana: 'Deva', nadi: 'Madhya', yoni: 'Serpent' },
      { name: 'Ardra', hi: 'आर्द्रा', lord: 'Rahu', gana: 'Manushya', nadi: 'Adi', yoni: 'Dog' },
      { name: 'Punarvasu', hi: 'पुनर्वसु', lord: 'Jupiter', gana: 'Deva', nadi: 'Adi', yoni: 'Cat' },
      { name: 'Pushya', hi: 'पुष्य', lord: 'Saturn', gana: 'Deva', nadi: 'Madhya', yoni: 'Sheep' },
      { name: 'Ashlesha', hi: 'आश्लेषा', lord: 'Mercury', gana: 'Rakshasa', nadi: 'Antya', yoni: 'Cat' },
      { name: 'Magha', hi: 'मघा', lord: 'Ketu', gana: 'Rakshasa', nadi: 'Antya', yoni: 'Rat' },
      { name: 'Purva Phalguni', hi: 'पूर्वाफाल्गुनी', lord: 'Venus', gana: 'Manushya', nadi: 'Madhya', yoni: 'Rat' },
      { name: 'Uttara Phalguni', hi: 'उत्तराफाल्गुनी', lord: 'Sun', gana: 'Manushya', nadi: 'Adi', yoni: 'Cow' },
      { name: 'Hasta', hi: 'हस्त', lord: 'Moon', gana: 'Deva', nadi: 'Adi', yoni: 'Buffalo' },
      { name: 'Chitra', hi: 'चित्रा', lord: 'Mars', gana: 'Rakshasa', nadi: 'Madhya', yoni: 'Tiger' },
      { name: 'Swati', hi: 'स्वाती', lord: 'Rahu', gana: 'Deva', nadi: 'Antya', yoni: 'Buffalo' },
      { name: 'Vishakha', hi: 'विशाखा', lord: 'Jupiter', gana: 'Rakshasa', nadi: 'Antya', yoni: 'Tiger' },
      { name: 'Anuradha', hi: 'अनुराधा', lord: 'Saturn', gana: 'Deva', nadi: 'Madhya', yoni: 'Deer' },
      { name: 'Jyeshtha', hi: 'ज्येष्ठा', lord: 'Mercury', gana: 'Rakshasa', nadi: 'Adi', yoni: 'Deer' },
      { name: 'Mula', hi: 'मूल', lord: 'Ketu', gana: 'Rakshasa', nadi: 'Adi', yoni: 'Dog' },
      { name: 'Purva Ashadha', hi: 'पूर्वाषाढ़ा', lord: 'Venus', gana: 'Manushya', nadi: 'Madhya', yoni: 'Monkey' },
      { name: 'Uttara Ashadha', hi: 'उत्तराषाढ़ा', lord: 'Sun', gana: 'Manushya', nadi: 'Antya', yoni: 'Mongoose' },
      { name: 'Shravana', hi: 'श्रवण', lord: 'Moon', gana: 'Deva', nadi: 'Antya', yoni: 'Monkey' },
      { name: 'Dhanishta', hi: 'धनिष्ठा', lord: 'Mars', gana: 'Rakshasa', nadi: 'Madhya', yoni: 'Lion' },
      { name: 'Shatabhisha', hi: 'शतभिषा', lord: 'Rahu', gana: 'Rakshasa', nadi: 'Adi', yoni: 'Horse' },
      { name: 'Purva Bhadrapada', hi: 'पूर्वभाद्रपद', lord: 'Jupiter', gana: 'Manushya', nadi: 'Adi', yoni: 'Lion' },
      { name: 'Uttara Bhadrapada', hi: 'उत्तरभाद्रपद', lord: 'Saturn', gana: 'Manushya', nadi: 'Madhya', yoni: 'Cow' },
      { name: 'Revati', hi: 'रेवती', lord: 'Mercury', gana: 'Deva', nadi: 'Antya', yoni: 'Elephant' }
    ];

    const SHASHTIAMSA_DEITIES = [
      'Ghora (M)', 'Rakshasa (M)', 'Deva (B)', 'Kubera (B)', 'Yaksha (B)', 'Kinnara (B)',
      'Bhrashta (M)', 'Kulaghna (M)', 'Garala (M)', 'Vahni (M)', 'Maya (M)', 'Purishaka (M)',
      'Apampathi (B)', 'Marutwan (B)', 'Kaala (M)', 'Sarpa (M)', 'Amrita (B)', 'Indu (B)',
      'Mridu (B)', 'Komala (B)', 'Heramba (B)', 'Brahma (B)', 'Vishnu (B)', 'Maheshwara (B)',
      'Deva (B)', 'Ardra (B)', 'Kalinasha (B)', 'Kshitishwara (B)', 'Kamalakara (B)', 'Gulika (M)',
      'Mrityu (M)', 'Kaala (M)', 'Davagni (M)', 'Ghora (M)', 'Yama (M)', 'Kantaka (M)',
      'Sudha (B)', 'Amrita (B)', 'Purnachandra (B)', 'Vishadagdha (M)', 'Kulanasha (M)', 'Vamshakshaya (M)',
      'Utpata (M)', 'Kaala (M)', 'Saumya (B)', 'Komala (B)', 'Sheetala (B)', 'Karaladamshtra (M)',
      'Chandramukhi (B)', 'Praveena (B)', 'Kalapavaka (M)', 'Dandayudha (M)', 'Nirmala (B)', 'Saumya (B)',
      'Krura (M)', 'Atisheetala (B)', 'Amrita (B)', 'Payodhi (B)', 'Bhramana (M)', 'Chandrarekha (B)'
    ];

    const GRAHA_META = {
      Ascendant: { abbr: 'Asc', hi: 'लग्न', sanskrit: 'Lagna', symbol: '☊', color: '#c2410c', combustOrb: 0 },
      Sun:       { abbr: 'Su', hi: 'सूर्य', sanskrit: 'Surya', symbol: '☉', color: '#d97706', combustOrb: 0 },
      Moon:      { abbr: 'Mo', hi: 'चन्द्र', sanskrit: 'Chandra', symbol: '☽', color: '#475569', combustOrb: 12 },
      Mars:      { abbr: 'Ma', hi: 'मंगल', sanskrit: 'Mangala', symbol: '♂', color: '#dc2626', combustOrb: 17 },
      Mercury:   { abbr: 'Me', hi: 'बुध', sanskrit: 'Budha', symbol: '☿', color: '#059669', combustOrb: 14 },
      Jupiter:   { abbr: 'Ju', hi: 'गुरु', sanskrit: 'Guru', symbol: '♃', color: '#b45309', combustOrb: 11 },
      Venus:     { abbr: 'Ve', hi: 'शुक्र', sanskrit: 'Shukra', symbol: '♀', color: '#db2777', combustOrb: 10 },
      Saturn:    { abbr: 'Sa', hi: 'शनि', sanskrit: 'Shani', symbol: '♄', color: '#2563eb', combustOrb: 15 },
      Rahu:      { abbr: 'Ra', hi: 'राहु', sanskrit: 'Rahu', symbol: '☊', color: '#7c3aed', combustOrb: 0 },
      Ketu:      { abbr: 'Ke', hi: 'केतु', sanskrit: 'Ketu', symbol: '☋', color: '#64748b', combustOrb: 0 }
    };

    const DASHA_SEQUENCE = [
      { planet: 'Ketu', years: 7, color: '#64748b', insight: 'Spiritual introspection, detachment from materialism, research & karmic resolution.' },
      { planet: 'Venus', years: 20, color: '#db2777', insight: 'Artistic expression, relationships, prosperity, vehicles, beauty & harmonious pleasures.' },
      { planet: 'Sun', years: 6, color: '#d97706', insight: 'Leadership, authority, government favor, soul vitality, self-realization & recognition.' },
      { planet: 'Moon', years: 10, color: '#475569', insight: 'Emotional sensitivity, domestic happiness, public support, intuition & nurturing.' },
      { planet: 'Mars', years: 7, color: '#dc2626', insight: 'Courage, decisive execution, real estate, technical mastery & competitive triumph.' },
      { planet: 'Rahu', years: 18, color: '#6366f1', insight: 'Worldly ambition, foreign connections, unconventional innovation & rapid elevation.' },
      { planet: 'Jupiter', years: 16, color: '#b45309', insight: 'Wisdom, higher education, progeny, spiritual grace, wealth expansion & dharma.' },
      { planet: 'Saturn', years: 19, color: '#2563eb', insight: 'Disciplined effort, karmic accountability, enduring structures, patience & service.' },
      { planet: 'Mercury', years: 17, color: '#059669', insight: 'Analytical intellect, commerce, writing, communication, diplomacy & skill acquisition.' }
    ];

    const YOGINI_SEQUENCE = [
      { name: 'Mangala', lord: 'Moon', years: 1, effect: 'Auspicious beginnings, domestic peace & mental clarity.' },
      { name: 'Pingala', lord: 'Sun', years: 2, effect: 'Fiery energy, leadership challenges & health vigilance.' },
      { name: 'Dhanya', lord: 'Jupiter', years: 3, effect: 'Abundance, prosperity, wisdom & religious merit.' },
      { name: 'Bhramari', lord: 'Mars', years: 4, effect: 'Travel, restlessness, relocation & dynamic shifts.' },
      { name: 'Bhadrika', lord: 'Mercury', years: 5, effect: 'Career success, learning, networking & intellectual gains.' },
      { name: 'Ulka', lord: 'Saturn', years: 6, effect: 'Hard work, tests of endurance, delays & spiritual maturity.' },
      { name: 'Siddha', lord: 'Venus', years: 7, effect: 'Accomplishment of desires, marriage, arts & fortune.' },
      { name: 'Sankata', lord: 'Rahu', years: 8, effect: 'Sudden transformations, karmic crossroads & hidden breakthroughs.' }
    ];

    const DIGNITY_TABLE = {
      Sun:     { exalt: 0, debil: 6, moola: 4, own: [4], friends: [1, 3, 7, 8, 11], enemies: [6, 9, 10], natFriends: ['Moon', 'Mars', 'Jupiter'], natEnemies: ['Venus', 'Saturn'] },
      Moon:    { exalt: 1, debil: 7, moola: 1, own: [3], friends: [2, 4, 5], enemies: [], natFriends: ['Sun', 'Mercury'], natEnemies: [] },
      Mars:    { exalt: 9, debil: 3, moola: 0, own: [0, 7], friends: [3, 4, 8, 11], enemies: [2, 5], natFriends: ['Sun', 'Moon', 'Jupiter'], natEnemies: ['Mercury'] },
      Mercury: { exalt: 5, debil: 11, moola: 5, own: [2, 5], friends: [1, 4, 6], enemies: [3], natFriends: ['Sun', 'Venus'], natEnemies: ['Moon'] },
      Jupiter: { exalt: 3, debil: 9, moola: 8, own: [8, 11], friends: [0, 3, 4, 7], enemies: [1, 2, 5, 6], natFriends: ['Sun', 'Moon', 'Mars'], natEnemies: ['Mercury', 'Venus'] },
      Venus:   { exalt: 11, debil: 5, moola: 6, own: [1, 6], friends: [2, 5, 9, 10], enemies: [3, 4], natFriends: ['Mercury', 'Saturn'], natEnemies: ['Sun', 'Moon'] },
      Saturn:  { exalt: 6, debil: 0, moola: 10, own: [9, 10], friends: [1, 2, 5, 6], enemies: [0, 3, 4, 7], natFriends: ['Mercury', 'Venus'], natEnemies: ['Sun', 'Moon', 'Mars'] },
      Rahu:    { exalt: 1, debil: 7, moola: 10, own: [10], friends: [2, 5, 6, 9], enemies: [3, 4], natFriends: ['Mercury', 'Venus', 'Saturn'], natEnemies: ['Sun', 'Moon', 'Mars'] },
      Ketu:    { exalt: 7, debil: 1, moola: 8, own: [7], friends: [0, 4, 8, 11], enemies: [1, 6], natFriends: ['Mars', 'Venus', 'Saturn'], natEnemies: ['Sun', 'Moon'] }
    };

    const BHAVA_SIGNIFICATIONS = [
      '1st Bhava (Tanu): Self, Vitality, Constitution, Appearance, Life Path',
      '2nd Bhava (Dhana): Accumulated Wealth, Family Lineage, Speech, Values',
      '3rd Bhava (Sahaja): Courage, Younger Siblings, Writing, Short Journeys',
      '4th Bhava (Sukha): Mother, Home, Landed Property, Vehicles, Inner Peace',
      '5th Bhava (Putra): Intellect, Children, Creativity, Mantra Siddhi, Purva Punya',
      '6th Bhava (Ripu): Health, Daily Service, Competitive Victory, Debts & Enemies',
      '7th Bhava (Kalatra): Marriage, Business Partnerships, Public Dealings, Spouse',
      '8th Bhava (Ayush): Longevity, Occult Research, Transformation, Inheritance',
      '9th Bhava (Dharma): Fortune, Guru, Father, Higher Philosophy, Pilgrimage',
      '10th Bhava (Karma): Career, Public Authority, Social Status, Achievements',
      '11th Bhava (Labha): Financial Gains, Elder Siblings, Aspirations, Networks',
      '12th Bhava (Vyaya): Moksha (Liberation), Foreign Lands, Meditation, Expenditure'
    ];

    const BHAVA_CLASSIFICATION = [
      { type: 'Kendra & Trikona (Supreme Pillar)', nature: 'Highly Auspicious • Governs overall vitality, dharma, personality & life direction.' },
      { type: 'Dhana & Maraka Bhava (Wealth & Family)', nature: 'Neutral-Auspicious • Governs accumulated wealth, speech, food & family lineage.' },
      { type: 'Upachaya & Trishadaya (Growth via Effort)', nature: 'Improving with Time • Malefics often thrive here, giving courage & self-made success.' },
      { type: 'Kendra Bhava (Domestic Happiness)', nature: 'Auspicious • Governs mother, home, real estate, vehicles & emotional peace.' },
      { type: 'Trikona Bhava (Purva Punya & Intellect)', nature: 'Highly Auspicious • Governs children, creativity, wisdom, romance & past-life merit.' },
      { type: 'Dusthana & Upachaya (Service & Victory)', nature: 'Challenging yet Growth-Oriented • Governs health, daily work, debts & defeating rivals.' },
      { type: 'Kendra & Maraka Bhava (Partnerships)', nature: 'Auspicious • Governs spouse, marriage, business alliances & public reputation.' },
      { type: 'Dusthana Bhava (Transformation & Longevity)', nature: 'Challenging / Occult • Governs longevity, sudden changes, research & inheritance.' },
      { type: 'Trikona Bhava (Bhagya & Dharma)', nature: 'Most Auspicious • Governs luck, father, guru, higher learning & spiritual grace.' },
      { type: 'Kendra & Upachaya (Karma & Career)', nature: 'Highly Auspicious • Governs profession, authority, fame & worldly accomplishments.' },
      { type: 'Upachaya Bhava (Labha & Gains)', nature: 'Auspicious • All planets generally give strong material gains, networks & fulfillment.' },
      { type: 'Dusthana Bhava (Vyaya & Moksha)', nature: 'Challenging / Spiritual • Governs foreign residence, expenses, sleep & spiritual liberation.' }
    ];

    /* ============================================================================
       2. GLOBAL APPLICATION STATE & 3D CARD TILT HANDLERS
       ============================================================================ */
    let appState = {
      currentModule: 'kundali',
      chartStyle: 'north',
      bilingual: false,
      indianLang: 'en',
      aspect16x9: true,
      motionLevel: 1,
      chartData: null,
      selectedMahadashaIdx: 0,
      selectedAntardashaIdx: 0,
      horaSchedule: null,
      japaCounts: { life: 0, luck: 0, benefic: 0 }
    };

    /* ============================================================================
       ALL INDIAN LANGUAGES & REAL-TIME CHART TRANSLATION ENGINE
       ============================================================================ */
    const INDIAN_LANGUAGES = {
      en: {
        nativeName: 'English', lagnaWord: 'Lagna', housePrefix: 'H', chartWord: 'Chart',
        vargas: {
          D1: 'D1 — Rashi (Lagna Kundali)', CHALIT: 'Bhava Chalit (Sripati Cusps)',
          CHANDRA: 'Chandra Kundali (Moon Lagna)', SURYA: 'Surya Kundali (Sun Lagna)',
          D2: 'D2 — Hora (Wealth)', D3: 'D3 — Drekkana (Siblings)', D4: 'D4 — Chaturthamsa (Home)',
          D7: 'D7 — Saptamsa (Progeny)', D9: 'D9 — Navamsa (Spouse/Dharma)', D10: 'D10 — Dasamsa (Career)',
          D12: 'D12 — Dwadasamsa (Parents)', D16: 'D16 — Shodasamsa (Vehicles)', D20: 'D20 — Vimsamsa (Spiritual)',
          D24: 'D24 — Chaturvimsamsa (Vidya)', D27: 'D27 — Saptavimsamsa (Strength)', D30: 'D30 — Trimsamsa (Arishta)',
          D40: 'D40 — Khavedamsa', D45: 'D45 — Akshavedamsa', D60: 'D60 — Shashtiamsa (Karma)'
        },
        rashis: ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'],
        grahas: { Ascendant: 'Asc', Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke' }
      },
      hi: {
        nativeName: 'हिन्दी', lagnaWord: 'लग्न', housePrefix: 'भा', chartWord: 'कुण्डली',
        vargas: {
          D1: 'D1 — लग्न कुण्डली (राशि)', CHALIT: 'भाव चलित कुण्डली',
          CHANDRA: 'चन्द्र कुण्डली', SURYA: 'सूर्य कुण्डली',
          D2: 'D2 — होरा (धन)', D3: 'D3 — द्रेष्काण (भाई-बहन)', D4: 'D4 — चतुर्थांश (सुख/संपत्ति)',
          D7: 'D7 — सप्तांश (संतान)', D9: 'D9 — नवमांश (धर्म/जीवनसाथी)', D10: 'D10 — दशमांश (कर्म/करियर)',
          D12: 'D12 — द्वादशांश (माता-पिता)', D16: 'D16 — षोडशांश (वाहन)', D20: 'D20 — विंशांश (उपासना)',
          D24: 'D24 — चतुर्विंशांश (विद्या)', D27: 'D27 — सप्तविंशांश (बल)', D30: 'D30 — त्रिंशांश (अरिष्ट)',
          D40: 'D40 — खवेदांश', D45: 'D45 — अक्षवेदांश', D60: 'D60 — षष्ट्यांश (कर्मफल)'
        },
        rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'],
        grahas: { Ascendant: 'लग्न', Sun: 'सूर्य', Moon: 'चन्द्र', Mars: 'मंगल', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' }
      },
      mr: {
        nativeName: 'मराठी', lagnaWord: 'लग्न', housePrefix: 'स्था', chartWord: 'कुंडली',
        vargas: {
          D1: 'D1 — लग्न कुंडली (राशी)', CHALIT: 'भाव चलित कुंडली',
          CHANDRA: 'चंद्र कुंडली', SURYA: 'सूर्य कुंडली',
          D2: 'D2 — होरा (संपत्ती)', D3: 'D3 — द्रेष्काण (भावंडे)', D4: 'D4 — चतुर्थांश (वास्तू/सुख)',
          D7: 'D7 — सप्तांश (संतती)', D9: 'D9 — नवमांश (विवाह/धर्म)', D10: 'D10 — दशमांश (कारकीर्द)',
          D12: 'D12 — द्वादशांश (आई-वडील)', D16: 'D16 — षोडशांश (वाहने)', D20: 'D20 — विंशांश (साधना)',
          D24: 'D24 — चतुर्विंशांश (विद्या)', D27: 'D27 — सप्तविंशांश (बळ)', D30: 'D30 — त्रिंशांश (रिष्ट)',
          D40: 'D40 — खवेदांश', D45: 'D45 — अक्षवेदांश', D60: 'D60 — षष्ट्यांश (कर्म)'
        },
        rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तूळ', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
        grahas: { Ascendant: 'लग्न', Sun: 'रवि', Moon: 'चंद्र', Mars: 'मंगळ', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनी', Rahu: 'राहू', Ketu: 'केतू' }
      },
      kn: {
        nativeName: 'ಕನ್ನಡ', lagnaWord: 'ಲಗ್ನ', housePrefix: 'ಭಾ', chartWord: 'ಕುಂಡಲಿ',
        vargas: {
          D1: 'D1 — ಲಗ್ನ ಕುಂಡಲಿ (ರಾಶಿ)', CHALIT: 'ಭಾವ ಚಲಿತ ಕುಂಡಲಿ',
          CHANDRA: 'ಚಂದ್ರ ಕುಂಡಲಿ', SURYA: 'ಸೂರ್ಯ ಕುಂಡಲಿ',
          D2: 'D2 — ಹೋರಾ (ಸಂಪತ್ತು)', D3: 'D3 — ದ್ರೇಕ್ಕಾಣ (ಸಹೋದರರು)', D4: 'D4 — ಚತುರ್ಥಾಂಶ (ಆಸ್ತಿ/ಸುಖ)',
          D7: 'D7 — ಸಪ್ತಾಂಶ (ಸಂತಾನ)', D9: 'D9 — ನವಾಂಶ (ಧರ್ಮ/ದಾಂಪತ್ಯ)', D10: 'D10 — ದಶಮಾಂಶ (ವೃತ್ತಿ)',
          D12: 'D12 — ದ್ವಾದಶಾಂಶ (ಮಾತಾಪಿತೃ)', D16: 'D16 — ಷೋಡಶಾಂಶ (ವಾಹನ)', D20: 'D20 — ವಿಂಶಾಂಶ (ಆಧ್ಯಾತ್ಮ)',
          D24: 'D24 — ಚತುರ್ವಿಂಶಾಂಶ (ವಿದ್ಯಾ)', D27: 'D27 — ಸಪ್ತವಿಂಶಾಂಶ (ಬಲ)', D30: 'D30 — ತ್ರಿಂಶಾಂಶ',
          D40: 'D40 — ಖವೇದಾಂಶ', D45: 'D45 — ಅಕ್ಷವೇದಾಂಶ', D60: 'D60 — ಷಷ್ಟ್ಯಂಶ (ಕರ್ಮ)'
        },
        rashis: ['ಮೇಷ', 'ವೃಷಭ', 'ಮಿಥುನ', 'ಕರ್ಕಾಟಕ', 'ಸಿಂಹ', 'ಕನ್ಯಾ', 'ತುಲಾ', 'ವೃಶ್ಚಿಕ', 'ಧನುಸ್ಸು', 'ಮಕರ', 'ಕುಂಭ', 'ಮೀನ'],
        grahas: { Ascendant: 'ಲಗ್ನ', Sun: 'ರವಿ', Moon: 'ಚಂದ್ರ', Mars: 'ಕುಜ', Mercury: 'ಬುಧ', Jupiter: 'ಗುರು', Venus: 'ಶುಕ್ರ', Saturn: 'ಶನಿ', Rahu: 'ರಾಹು', Ketu: 'ಕೇತು' }
      },
      te: {
        nativeName: 'తెలుగు', lagnaWord: 'లగ్నం', housePrefix: 'భా', chartWord: 'కుండలి',
        vargas: {
          D1: 'D1 — లగ్న కుండలి (రాశి)', CHALIT: 'భావ చలిత కుండలి',
          CHANDRA: 'చంద్ర కుండలి', SURYA: 'సూర్య కుండలి',
          D2: 'D2 — హోరా (సంపద)', D3: 'D3 — ద్రేక్కాణ (సోదరులు)', D4: 'D4 — చతుర్థాంశ (ఆస్తి/సుఖం)',
          D7: 'D7 — సప్తాంశ (సంతానం)', D9: 'D9 — నవాంశ (ధర్మం/దాంపత్యం)', D10: 'D10 — దశమాంశ (వృత్తి)',
          D12: 'D12 — ద్వాదశాంశ (తల్లిదండ్రులు)', D16: 'D16 — షోడశాంశ (వాహనాలు)', D20: 'D20 — వింశాంశ (ఆధ్యాత్మికం)',
          D24: 'D24 — చతుర్వింశాంశ (విద్య)', D27: 'D27 — సప్తవింశాంశ (బలం)', D30: 'D30 — త్రింశాంశ',
          D40: 'D40 — ఖవేదాంశ', D45: 'D45 — అక్షవేదాంశ', D60: 'D60 — షష్ట్యంశ (కర్మ)'
        },
        rashis: ['మేషం', 'వృషభం', 'మిథునం', 'కర్కాటకం', 'సింహం', 'కన్య', 'తుల', 'వృశ్చికం', 'ధనుస్సు', 'మకరం', 'కుంభం', 'మీనం'],
        grahas: { Ascendant: 'లగ్నం', Sun: 'రవి', Moon: 'చంద్ర', Mars: 'కుజ', Mercury: 'బుధ', Jupiter: 'గురు', Venus: 'శుక్ర', Saturn: 'శని', Rahu: 'రాహు', Ketu: 'కేతు' }
      },
      ta: {
        nativeName: 'தமிழ்', lagnaWord: 'லக்னம்', housePrefix: 'பா', chartWord: 'ஜாதகம்',
        vargas: {
          D1: 'D1 — லக்ன ஜாதகம் (ராசி)', CHALIT: 'பாவ சலித ஜாதகம்',
          CHANDRA: 'சந்திர ஜாதகம்', SURYA: 'சூரிய ஜாதகம்',
          D2: 'D2 — ஹோரை (செல்வம்)', D3: 'D3 — திரேகாணா', D4: 'D4 — சதுர்த்தாம்சம்',
          D7: 'D7 — சப்தாம்சம்', D9: 'D9 — நவாம்சம் (திருமணம்/தர்மம்)', D10: 'D10 — தசாம்சம் (தொழில்)',
          D12: 'D12 — துவாதசாம்சம்', D16: 'D16 — சோடசாம்சம்', D20: 'D20 — விம்சாம்சம்',
          D24: 'D24 — சதுர்விம்சாம்சம்', D27: 'D27 — சப்தவிம்சாம்சம்', D30: 'D30 — திரிம்சாம்சம்',
          D40: 'D40 — கவேதாம்சம்', D45: 'D45 — அக்ஷவேதாம்சம்', D60: 'D60 — சஷ்டியாம்சம்'
        },
        rashis: ['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'],
        grahas: { Ascendant: 'லக்னம்', Sun: 'சூரியன்', Moon: 'சந்திரன்', Mars: 'செவ்வாய்', Mercury: 'புதன்', Jupiter: 'குரு', Venus: 'சுக்கிரன்', Saturn: 'சனி', Rahu: 'ராகு', Ketu: 'கேது' }
      },
      ml: {
        nativeName: 'മലയാളം', lagnaWord: 'ലഗ്നം', housePrefix: 'ഭാ', chartWord: 'ജാതകം',
        vargas: {
          D1: 'D1 — ലഗ്ന ജാതകം (രാശി)', CHALIT: 'ഭാവ ചലിത ജാതകം',
          CHANDRA: 'ചന്ദ്ര ജാതകം', SURYA: 'സൂര്യ ജാതകം',
          D2: 'D2 — ഹോറ (സമ്പത്ത്)', D3: 'D3 — ദ്രേക്കാണം', D4: 'D4 — ചതുർത്ഥാംശം',
          D7: 'D7 — സപ്താംശം', D9: 'D9 — നവാംശം (ദാമ്പത്യം)', D10: 'D10 — ദശാംശം (തൊഴിൽ)',
          D12: 'D12 — ദ്വാദശാംശം', D16: 'D16 — ഷോഡശാംശം', D20: 'D20 — വിംശാംശം',
          D24: 'D24 — ചതുർവിംശാംശം', D27: 'D27 — സപ്തവിംശാംശം', D30: 'D30 — ത്രിംശാംശം',
          D40: 'D40 — ഖവേദാംശം', D45: 'D45 — അക്ഷവേദാംശം', D60: 'D60 — ഷഷ്ട്യാംശം'
        },
        rashis: ['മേടം', 'ഇടവം', 'മിഥുനം', 'കർക്കടകം', 'ചിങ്ങം', 'കന്നി', 'തുലാം', 'വൃശ്ചികം', 'ധനു', 'മകരം', 'കുംഭം', 'മീനം'],
        grahas: { Ascendant: 'ലഗ്നം', Sun: 'സൂര്യൻ', Moon: 'ചന്ദ്രൻ', Mars: 'ചൊവ്വ', Mercury: 'ബുധൻ', Jupiter: 'വ്യാഴം', Venus: 'ശുക്രൻ', Saturn: 'ശനി', Rahu: 'രാഹു', Ketu: 'കേതു' }
      },
      gu: {
        nativeName: 'ગુજરાતી', lagnaWord: 'લગ્ન', housePrefix: 'ભા', chartWord: 'કુંડળી',
        vargas: {
          D1: 'D1 — લગ્ન કુંડળી (રાશિ)', CHALIT: 'ભાવ ચલિત કુંડળી',
          CHANDRA: 'ચંદ્ર કુંડળી', SURYA: 'સૂર્ય કુંડળી',
          D2: 'D2 — હોરા (ધન)', D3: 'D3 — દ્રેષ્કાણ', D4: 'D4 — ચતુર્થાંશ',
          D7: 'D7 — સપ્તાંશ', D9: 'D9 — નવાંશ (વિવાહ/ધર્મ)', D10: 'D10 — દશમાંશ (કારકિર્દી)',
          D12: 'D12 — દ્વાદશાંશ', D16: 'D16 — ષોડશાંશ', D20: 'D20 — વિંશાંશ',
          D24: 'D24 — ચતુર્વિંશાંશ', D27: 'D27 — સપ્તવિંશાંશ', D30: 'D30 — ત્રિંશાંશ',
          D40: 'D40 — ખવેદાંશ', D45: 'D45 — અક્ષવેદાંશ', D60: 'D60 — ષષ્ટ્યાંશ'
        },
        rashis: ['મેષ', 'વૃષભ', 'મિથુન', 'કર્ક', 'સિંહ', 'કન્યા', 'તુલા', 'વૃશ્ચિક', 'ધનુ', 'મકર', 'કુંભ', 'મીન'],
        grahas: { Ascendant: 'લગ્ન', Sun: 'સૂર્ય', Moon: 'ચંદ્ર', Mars: 'મંગળ', Mercury: 'બુધ', Jupiter: 'ગુરુ', Venus: 'શુક્ર', Saturn: 'શનિ', Rahu: 'રાહુ', Ketu: 'કેતુ' }
      },
      bn: {
        nativeName: 'বাংলা', lagnaWord: 'লগ্ন', housePrefix: 'ভা', chartWord: 'কুষ্ঠী',
        vargas: {
          D1: 'D1 — লগ্ন কুষ্ঠী (রাশি)', CHALIT: 'ভাব চলিত কুষ্ঠী',
          CHANDRA: 'চন্দ্র কুষ্ঠী', SURYA: 'সূর্য কুষ্ঠী',
          D2: 'D2 — হোরা (সম্পদ)', D3: 'D3 — দ্রেষ্কান', D4: 'D4 — চতুর্থাংশ',
          D7: 'D7 — সপ্তাংশ', D9: 'D9 — নবাংশ (বিবাহ/ধর্ম)', D10: 'D10 — দশমাংশ (কর্ম)',
          D12: 'D12 — দ্বাদশাংশ', D16: 'D16 — ষোড়শাংশ', D20: 'D20 — বিংশাংশ',
          D24: 'D24 — চতুর্বিংশাংশ', D27: 'D27 — সপ্তবিংশাংশ', D30: 'D30 — ত্রিংশাংশ',
          D40: 'D40 — খবেদাংশ', D45: 'D45 — অক্ষবেদাংশ', D60: 'D60 — ষষ্ট্যাংশ'
        },
        rashis: ['মেষ', 'বৃষভ', 'মিথুন', 'কর্কট', 'সিংহ', 'কন্যা', 'তুলা', 'বৃশ্চিক', 'ধনু', 'মকর', 'কুম্ভ', 'মীন'],
        grahas: { Ascendant: 'লগ্ন', Sun: 'সূর্য', Moon: 'চন্দ্র', Mars: 'মঙ্গল', Mercury: 'বুধ', Jupiter: 'বৃহস্পতি', Venus: 'শুক্র', Saturn: 'শনি', Rahu: 'রাহু', Ketu: 'কেতু' }
      },
      pa: {
        nativeName: 'ਪੰਜਾਬੀ', lagnaWord: 'ਲਗਨ', housePrefix: 'ਭਾ', chartWord: 'ਕੁੰਡਲੀ',
        vargas: {
          D1: 'D1 — ਲਗਨ ਕੁੰਡਲੀ (ਰਾਸ਼ੀ)', CHALIT: 'ਭਾਵ ਚਲਿਤ ਕੁੰਡਲੀ',
          CHANDRA: 'ਚੰਦਰ ਕੁੰਡਲੀ', SURYA: 'ਸੂਰਜ ਕੁੰਡਲੀ',
          D2: 'D2 — ਹੋਰਾ (ਧਨ)', D3: 'D3 — ਦਰੇਕਾਨ', D4: 'D4 — ਚਤੁਰਥਾਂਸ਼',
          D7: 'D7 — ਸਪਤਾਨਸ਼', D9: 'D9 — ਨਵਾਂਸ਼ (ਵਿਆਹ/ਧਰਮ)', D10: 'D10 — ਦਸਮਾਂਸ਼ (ਕਰਮ)',
          D12: 'D12 — ਦਵਾਦਸਾਂਸ਼', D16: 'D16 — ਸੋੜਸਾਂਸ਼', D20: 'D20 — ਵਿੰਸਾਂਸ਼',
          D24: 'D24 — ਚਤੁਰਵਿੰਸਾਂਸ਼', D27: 'D27 — ਸਪਤਵਿੰਸਾਂਸ਼', D30: 'D30 — ਤ੍ਰਿੰਸਾਂਸ਼',
          D40: 'D40 — ਖਵੇਦਾਂਸ਼', D45: 'D45 — ਅਕਸਵੇਦਾਂਸ਼', D60: 'D60 — ਸਸਟੀਆਂਸ਼'
        },
        rashis: ['ਮੇਖ', 'ਬ੍ਰਿਖ', 'ਮਿਥੁਨ', 'ਕਰਕ', 'ਸਿੰਘ', 'ਕੰਨਿਆ', 'ਤੁਲਾ', 'ਬ੍ਰਿਸ਼ਚਕ', 'ਧਨੁ', 'ਮਕਰ', 'ਕੁੰਭ', 'ਮੀਨ'],
        grahas: { Ascendant: 'ਲਗਨ', Sun: 'ਸੂਰਜ', Moon: 'ਚੰਦਰਮਾ', Mars: 'ਮੰਗਲ', Mercury: 'ਬੁੱਧ', Jupiter: 'ਗੁਰੂ', Venus: 'ਸ਼ੁੱਕਰ', Saturn: 'ਸ਼ਨੀ', Rahu: 'ਰਾਹੂ', Ketu: 'ਕੇਤੂ' }
      },
      or: {
        nativeName: 'ଓଡ଼ିଆ', lagnaWord: 'ଲଗ୍ନ', housePrefix: 'ଭା', chartWord: 'କୁଣ୍ଡଳୀ',
        vargas: {
          D1: 'D1 — ଲଗ୍ନ କୁଣ୍ଡଳୀ (ରାଶି)', CHALIT: 'ଭାଵ ଚଳିତ କୁଣ୍ଡଳୀ',
          CHANDRA: 'ଚନ୍ଦ୍ର କୁଣ୍ଡଳୀ', SURYA: 'ସୂର୍ଯ୍ୟ କୁଣ୍ଡଳୀ',
          D2: 'D2 — ହୋରା (ସମ୍ପତ୍ତି)', D3: 'D3 — ଦ୍ରେଷ୍କାଣ', D4: 'D4 — ଚତୁର୍ଥାଂଶ',
          D7: 'D7 — ସପ୍ତାଂଶ', D9: 'D9 — ନଵାଂଶ (ବିବାହ/ଧର୍ମ)', D10: 'D10 — ଦଶମାଂଶ (କର୍ମ)',
          D12: 'D12 — ଦ୍ଵାଦଶାଂଶ', D16: 'D16 — ଷୋଡ଼ଶାଂଶ', D20: 'D20 — ଵିଂଶାଂଶ',
          D24: 'D24 — ଚତୁର୍ଵିଂଶାଂଶ', D27: 'D27 — ସପ୍ତଵିଂଶାଂଶ', D30: 'D30 — ତ୍ରିଂଶାଂଶ',
          D40: 'D40 — ଖଵେଦାଂଶ', D45: 'D45 — ଅକ୍ଷଵେଦାଂଶ', D60: 'D60 — ଷଷ୍ଠ୍ୟାଂଶ'
        },
        rashis: ['ମେଷ', 'ବୃଷଭ', 'ମିଥୁନ', 'କର୍କଟ', 'ସିଂହ', 'କନ୍ୟା', 'ତୁଳା', 'ବିଛା', 'ଧନୁ', 'ମକର', 'କୁମ୍ଭ', 'ମୀନ'],
        grahas: { Ascendant: 'ଲଗ୍ନ', Sun: 'ସୂର୍ଯ୍ୟ', Moon: 'ଚନ୍ଦ୍ର', Mars: 'ମଙ୍ଗଳ', Mercury: 'ବୁଧ', Jupiter: 'ଗୁରୁ', Venus: 'ଶୁକ୍ର', Saturn: 'ଶନି', Rahu: 'ରାହୁ', Ketu: 'କେତୁ' }
      },
      as: {
        nativeName: 'অসমীয়া', lagnaWord: 'লগ্ন', housePrefix: 'ভা', chartWord: 'কুষ্ঠী',
        vargas: {
          D1: 'D1 — লগ্ন কুষ্ঠী (ৰাশি)', CHALIT: 'ভাব চলিত কুষ্ঠী',
          CHANDRA: 'চন্দ্ৰ কুষ্ঠী', SURYA: 'সূৰ্য কুষ্ঠী',
          D2: 'D2 — হোৰা (সম্পদ)', D3: 'D3 — দ্ৰেষ্কাণ', D4: 'D4 — চতুৰ্থাংশ',
          D7: 'D7 — সপ্তাংশ', D9: 'D9 — নৱাংশ (বিবাহ/ধৰ্ম)', D10: 'D10 — দশমাংশ (কৰ্ম)',
          D12: 'D12 — দ্বাদশাংশ', D16: 'D16 — ষোড়শাংশ', D20: 'D20 — বিংশাংশ',
          D24: 'D24 — চতুৰ্বিংশাংশ', D27: 'D27 — সপ্তবিংশাংশ', D30: 'D30 — ত্ৰিংশাংশ',
          D40: 'D40 — খবেদাংশ', D45: 'D45 — অক্ষবেদাংশ', D60: 'D60 — ষষ্ঠ্যাংশ'
        },
        rashis: ['মেষ', 'বৃষ', 'মিথুন', 'কৰ্কট', 'সিংহ', 'কন্যা', 'তুলা', 'বৃশ্চিক', 'ধনু', 'মকৰ', 'কুম্ভ', 'মীন'],
        grahas: { Ascendant: 'লগ্ন', Sun: 'সূৰ্য', Moon: 'চন্দ্ৰ', Mars: 'মঙ্গল', Mercury: 'বুধ', Jupiter: 'বৃহস্পতি', Venus: 'শুক্ৰ', Saturn: 'শনি', Rahu: 'ৰাহু', Ketu: 'কেতু' }
      },
      sa: {
        nativeName: 'संस्कृतम्', lagnaWord: 'लग्नम्', housePrefix: 'भा', chartWord: 'कुण्डली',
        vargas: {
          D1: 'D1 — लग्न कुण्डली (राशिः)', CHALIT: 'भाव चलित कुण्डली',
          CHANDRA: 'चन्द्र कुण्डली', SURYA: 'सूर्य कुण्डली',
          D2: 'D2 — होरा (धनम्)', D3: 'D3 — द्रेष्काणः', D4: 'D4 — चतुर्थांशः',
          D7: 'D7 — सप्तांशः', D9: 'D9 — नवांशः (धर्मः/विवाहः)', D10: 'D10 — दशमांशः (कर्म)',
          D12: 'D12 — द्वादशांशः', D16: 'D16 — षोडशांशः', D20: 'D20 — विंशांशः',
          D24: 'D24 — चतुर्विंशांशः', D27: 'D27 — सप्तविंशांशः', D30: 'D30 — त्रिंशांशः',
          D40: 'D40 — खवेदांशः', D45: 'D45 — अक्षवेदांशः', D60: 'D60 — षष्ट्यांशः'
        },
        rashis: ['मेषः', 'वृषभः', 'मिथुनम्', 'कर्कटः', 'सिंहः', 'कन्या', 'तुला', 'वृश्चिकः', 'धनुः', 'मकरः', 'कुम्भः', 'मीनः'],
        grahas: { Ascendant: 'लग्नम्', Sun: 'सूर्यः', Moon: 'चन्द्रः', Mars: 'मङ्गलः', Mercury: 'बुधः', Jupiter: 'गुरुः', Venus: 'शुक्रः', Saturn: 'शनिः', Rahu: 'राहुः', Ketu: 'केतुः' }
      },
      mai: {
        nativeName: 'मैथिली', lagnaWord: 'लग्न', housePrefix: 'भा', chartWord: 'कुंडली',
        vargas: {
          D1: 'D1 — लग्न कुंडली (राशि)', CHALIT: 'भाव चलित कुंडली',
          CHANDRA: 'चंद्र कुंडली', SURYA: 'सूर्य कुंडली',
          D2: 'D2 — होरा (धन)', D3: 'D3 — द्रेष्काण', D4: 'D4 — चतुर्थांश',
          D7: 'D7 — सप्तांश', D9: 'D9 — नवांश (विवाह/धर्म)', D10: 'D10 — दशमांश (कर्म)',
          D12: 'D12 — द्वादशांश', D16: 'D16 — षोडशांश', D20: 'D20 — विंशांश',
          D24: 'D24 — चतुर्विंशांश', D27: 'D27 — सप्तविंशांश', D30: 'D30 — त्रिंशांश',
          D40: 'D40 — खवेदांश', D45: 'D45 — अक्षवेदांश', D60: 'D60 — षष्ट्यांश'
        },
        rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्कट', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
        grahas: { Ascendant: 'लग्न', Sun: 'सूर्य', Moon: 'चंद्र', Mars: 'मंगल', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' }
      },
      kok: {
        nativeName: 'कोंकणी', lagnaWord: 'लग्न', housePrefix: 'भा', chartWord: 'कुंडली',
        vargas: {
          D1: 'D1 — लग्न कुंडली (रास)', CHALIT: 'भाव चलित कुंडली',
          CHANDRA: 'चंद्र कुंडली', SURYA: 'सूर्य कुंडली',
          D2: 'D2 — होरा (धन)', D3: 'D3 — द्रेष्काण', D4: 'D4 — चतुर्थांश',
          D7: 'D7 — सप्तांश', D9: 'D9 — नवांश (लग्न/धर्म)', D10: 'D10 — दशमांश (कर्म)',
          D12: 'D12 — द्वादशांश', D16: 'D16 — ষोडशांश', D20: 'D20 — विंशांश',
          D24: 'D24 — चतुर्विंशांश', D27: 'D27 — सप्तविंशांश', D30: 'D30 — त्रिंशांश',
          D40: 'D40 — खवेदांश', D45: 'D45 — अक्षवेदांश', D60: 'D60 — षष्ट्याংশ'
        },
        rashis: ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुळ', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
        grahas: { Ascendant: 'लग्न', Sun: 'सूर्य', Moon: 'चंद्र', Mars: 'मंगळ', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहू', Ketu: 'केतू' }
      }
    };


    /*
     * Interface translation layer:
     * - Keeps the original English text so changing languages never translates
     *   already-translated text.
     * - Translates dynamically-created panels/tables as they enter the DOM.
     * - Uses the selected language code and a public Google Translate endpoint.
     * - Keeps the existing native Jyotish dictionaries as the offline fallback
     *   for Rashi, Graha and Varga labels.
     */
    const interfaceOriginalText = new WeakMap();
    const interfaceTranslationCache = new Map();
    let interfaceTranslationRun = 0;
    let interfaceTranslationObserver = null;
    let interfaceTranslationQueued = false;

    let isApplyingTranslations = false;
    const TRANSLATION_LANG_FALLBACKS = { kok: 'mr', mai: 'hi' };

    const LOCAL_UI_PHRASES = {
      hi: {
        'Print PDF': 'प्रिंट PDF',
        'Drik Verify': 'दृक सत्यापन',
        'Cast Kundali': 'कुंडली बनाएं',
        'Save Chart': '+ सहेजें',
        'Live Now': 'अभी देखें',
        'Shuffle 78 Cards': '✦ 78 कार्ड शफल करें',
        'Reveal All': 'सभी खोलें',
        'Compute 36-Guna Match': '36-गुण मिलान देखें',
        'Use Active Chart': 'सक्रिय कुंडली लें',
        'Active Jataka Chart': 'सक्रिय जातक कुंडली',
        'Saved Charts': 'सहेजी गई कुंडलियाँ',
        'Janma Kundali & Shodashavarga Calculator': 'जन्म कुंडली व षोडशवर्ग कैलकुलेटर',
        'Graha Spashta, Shashtiamsa (D60) & Avastha Table': 'ग्रह स्पष्ट, षष्ट्यांश (D60) व अवस्था तालिका',
        'Ashta Koota Kundali Milan (36-Guna Matchmaking)': 'अष्टकूट कुंडली मिलान (36-गुण मिलान)',
        'Live Planetary Hora, Choghadiya & Drik Panchang': 'लाइव ग्रह होरा, चौघड़िया व दृक पंचांग'
      },
      mr: {
        'Print PDF': 'प्रिंट PDF',
        'Drik Verify': 'दृक पडताळणी',
        'Cast Kundali': 'कुंडली तयार करा',
        'Save Chart': '+ जतन करा',
        'Live Now': 'सध्या थेट',
        'Shuffle 78 Cards': '✦ ७८ कार्डे शफल करा',
        'Reveal All': 'सर्व उघडा',
        'Compute 36-Guna Match': '३६-गुण मेळ पहा',
        'Use Active Chart': 'सक्रिय कुंडली वापरा',
        'Active Jataka Chart': 'सक्रिय जातक कुंडली',
        'Saved Charts': 'जतन केलेल्या कुंडल्या',
        'Janma Kundali & Shodashavarga Calculator': 'जन्म कुंडली व षोडशवर्ग कॅल्क्युलेटर',
        'Graha Spashta, Shashtiamsa (D60) & Avastha Table': 'ग्रह स्पष्ट, षष्ट्यांश (D60) व अवस्था तक्ता',
        'Ashta Koota Kundali Milan (36-Guna Matchmaking)': 'अष्टकूट कुंडली मिलान (३६-गुण मिलान)',
        'Live Planetary Hora, Choghadiya & Drik Panchang': 'थेट ग्रह होरा, चौघडिया व दृक पंचांग'
      },
      kn: {
        'Print PDF': 'PDF ಮುದ್ರಿಸಿ',
        'Drik Verify': 'ದೃಕ್ ಪರಿಶೀಲನೆ',
        'Cast Kundali': 'ಕುಂಡಲಿ ರಚಿಸಿ',
        'Save Chart': '+ ಉಳಿಸಿ',
        'Live Now': 'ಈಗ ಲೈವ್',
        'Active Jataka Chart': 'ಸಕ್ರಿಯ ಜಾತಕ ಕುಂಡಲಿ',
        'Saved Charts': 'ಉಳಿಸಿದ ಕುಂಡಲಿಗಳು',
        'Janma Kundali & Shodashavarga Calculator': 'ಜನ್ಮ ಕುಂಡಲಿ ಮತ್ತು ಷೋಡಶವರ್ಗ ಕ್ಯಾಲ್ಕುಲೇಟರ್'
      },
      te: {
        'Print PDF': 'PDF ముద్రించండి',
        'Drik Verify': 'దృక్ ధృవీకరణ',
        'Cast Kundali': 'కుండలి రూపొందించండి',
        'Save Chart': '+ సేవ్ చేయండి',
        'Live Now': 'ఇప్పుడు ప్రత్యక్షం',
        'Active Jataka Chart': 'క్రియాశీల జాతక కుండలి',
        'Saved Charts': 'సేవ్ చేసిన కుండలులు',
        'Janma Kundali & Shodashavarga Calculator': 'జన్మ కుండలి & షోడశవర్గ కాలిక్యులేటర్'
      },
      ta: {
        'Print PDF': 'PDF அச்சிடுக',
        'Drik Verify': 'திருக்கணித சரிபார்ப்பு',
        'Cast Kundali': 'ஜாதகம் கணிக்கவும்',
        'Save Chart': '+ சேமிக்கவும்',
        'Live Now': 'இப்போது நேரலை',
        'Active Jataka Chart': 'செயலில் உள்ள ஜாதகம்',
        'Saved Charts': 'சேமித்த ஜாதகங்கள்',
        'Janma Kundali & Shodashavarga Calculator': 'ஜன்ம ஜாதகம் & ஷோடஷவர்க்க கணிப்பான்'
      }
    };

    function lookupLocalPhrase(text, lang) {
      const clean = String(text || '').trim();
      if (!clean) return null;
      const direct = LOCAL_UI_PHRASES[lang]?.[clean];
      if (direct) return direct;
      if (lang === 'kok') {
        return LOCAL_UI_PHRASES.mr?.[clean] || LOCAL_UI_PHRASES.hi?.[clean] || null;
      }
      if (lang === 'mai') {
        return LOCAL_UI_PHRASES.hi?.[clean] || null;
      }
      return null;
    }

    function getTranslatableTextNodes(root) {
      const nodes = [];
      if (!root || !document.createTreeWalker) return nodes;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || !node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (parent.closest('script,style,noscript,svg,canvas,textarea,input,select,option,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
          if (parent.isContentEditable) return NodeFilter.FILTER_REJECT;
          const original = interfaceOriginalText.get(node) || node.nodeValue;
          if (!original.trim() || original.trim().length < 2) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      while (walker.nextNode()) nodes.push(walker.currentNode);
      return nodes;
    }

    function translatePlaceholders(root, lang) {
      if (!root || !root.querySelectorAll) return;
      const fields = root.querySelectorAll('input[placeholder], textarea[placeholder]');
      fields.forEach(el => {
        if (!el.dataset.origPlaceholder) el.dataset.origPlaceholder = el.placeholder;
        if (lang === 'en') {
          el.placeholder = el.dataset.origPlaceholder;
          return;
        }
        const local = lookupLocalPhrase(el.dataset.origPlaceholder, lang);
        const cached = interfaceTranslationCache.get(`${lang}::${el.dataset.origPlaceholder}`);
        if (cached) el.placeholder = cached;
        else if (local) el.placeholder = local;
      });
    }

    async function requestInterfaceTranslation(text, lang) {
      const cacheKey = `${lang}::${text}`;
      if (interfaceTranslationCache.has(cacheKey)) return interfaceTranslationCache.get(cacheKey);
      const localMatch = lookupLocalPhrase(text, lang);
      const queryLang = TRANSLATION_LANG_FALLBACKS[lang] || lang;

      if (window.location && window.location.protocol === 'file:') {
        if (localMatch) {
          interfaceTranslationCache.set(cacheKey, localMatch);
          return localMatch;
        }
        throw new Error('Offline / file:// mode without cached translation');
      }

      try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(queryLang)}&dt=t&q=${encodeURIComponent(text)}`;
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 4500) : null;
        const response = await fetch(url, {
          method: 'GET',
          mode: 'cors',
          signal: controller ? controller.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (!response.ok) throw new Error(`Translation service returned ${response.status}`);
        const data = await response.json();
        const translated = Array.isArray(data?.[0])
          ? data[0].map(part => part?.[0] || '').join('')
          : '';
        if (!translated) throw new Error('Empty translation response');
        interfaceTranslationCache.set(cacheKey, translated);
        return translated;
      } catch (err) {
        if (localMatch) {
          interfaceTranslationCache.set(cacheKey, localMatch);
          return localMatch;
        }
        throw err;
      }
    }

    async function applyInterfaceTranslations(root = document.body) {
      const lang = appState.indianLang || 'en';
      const runId = ++interfaceTranslationRun;
      isApplyingTranslations = true;
      try {
        if (lang === 'en') {
          const nodes = getTranslatableTextNodes(root);
          nodes.forEach(node => {
            const original = interfaceOriginalText.get(node);
            if (original !== undefined && node.nodeValue !== original) node.nodeValue = original;
          });
          translatePlaceholders(root, 'en');
          document.documentElement.lang = 'en';
          return true;
        }

        const nodes = getTranslatableTextNodes(root);
        const jobs = [];
        for (const node of nodes) {
          if (!interfaceOriginalText.has(node)) interfaceOriginalText.set(node, node.nodeValue);
          const original = interfaceOriginalText.get(node);
          if (!original || !original.trim()) continue;
          const cached = interfaceTranslationCache.get(`${lang}::${original}`);
          const localMatch = lookupLocalPhrase(original, lang);
          if (cached) {
            if (node.nodeValue !== cached) node.nodeValue = cached;
          } else if (localMatch) {
            interfaceTranslationCache.set(`${lang}::${original}`, localMatch);
            if (node.nodeValue !== localMatch) node.nodeValue = localMatch;
          } else {
            jobs.push({ node, original });
          }
        }
        translatePlaceholders(root, lang);

        const unique = [...new Set(jobs.map(job => job.original))];
        let failed = false;
        let successCount = 0;
        for (let i = 0; i < unique.length; i += 10) {
          if (runId !== interfaceTranslationRun) return false;
          const batch = unique.slice(i, i + 10);
          await Promise.all(batch.map(async original => {
            try {
              await requestInterfaceTranslation(original, lang);
              successCount++;
            } catch (error) {
              failed = true;
            }
          }));
          if (runId !== interfaceTranslationRun) return false;
          jobs.forEach(job => {
            const translated = interfaceTranslationCache.get(`${lang}::${job.original}`);
            if (translated && job.node.isConnected && job.node.nodeValue !== translated) job.node.nodeValue = translated;
          });
          translatePlaceholders(root, lang);
        }

        document.documentElement.lang = lang;
        if (failed && typeof showToast === 'function') {
          const isFileProto = window.location && window.location.protocol === 'file:';
          showToast(isFileProto
            ? 'Opened via file:// — run on a local server for full online translation. Chart & phrase labels applied.'
            : (successCount > 0
                ? 'Partial translation applied. Some phrases could not be reached.'
                : 'Online translation unavailable. Native chart labels & built-in phrases applied.'));
        }
        return !failed;
      } finally {
        if (runId === interfaceTranslationRun) {
          isApplyingTranslations = false;
        }
      }
    }

    function queueDynamicInterfaceTranslation() {
      if (isApplyingTranslations || interfaceTranslationQueued || appState.indianLang === 'en') return;
      interfaceTranslationQueued = true;
      requestAnimationFrame(() => {
        interfaceTranslationQueued = false;
        const mainArea = document.querySelector('main') || document.body;
        applyInterfaceTranslations(mainArea);
      });
    }

    function installInterfaceTranslationObserver() {
      if (interfaceTranslationObserver || !document.body || !window.MutationObserver) return;
      const targetRoot = document.querySelector('main') || document.body;
      interfaceTranslationObserver = new MutationObserver(records => {
        if (isApplyingTranslations) return;
        const hasRelevantChange = records.some(record => {
          if (record.type === 'characterData') {
            const p = record.target?.parentElement;
            return p && !p.closest('script,style,noscript,svg,canvas,textarea,input,select,option,[data-no-translate]');
          }
          if (record.type === 'childList') {
            return Array.from(record.addedNodes || []).some(n => {
              const el = n.nodeType === 1 ? n : n.parentElement;
              return el && !el.closest('script,style,noscript,svg,canvas,textarea,input,select,option,[data-no-translate]');
            });
          }
          return false;
        });
        if (hasRelevantChange) queueDynamicInterfaceTranslation();
      });
      interfaceTranslationObserver.observe(targetRoot, {
        subtree: true, childList: true, characterData: true
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installInterfaceTranslationObserver, { once: true });
    } else {
      installInterfaceTranslationObserver();
    }

    function getActiveLangPack() {
      return INDIAN_LANGUAGES[appState.indianLang] || INDIAN_LANGUAGES.en;
    }

    function translateVargaLabel(varga, fallbackText = '') {
      const pack = getActiveLangPack();
      if (pack.vargas && pack.vargas[varga]) return pack.vargas[varga];
      const enVargas = INDIAN_LANGUAGES.en.vargas || {};
      const baseTitle = enVargas[varga] || fallbackText || varga;
      return appState.indianLang === 'en' ? baseTitle : `${baseTitle} • ${pack.nativeName}`;
    }

    function translateRashiName(rashiIdx) {
      const pack = getActiveLangPack();
      const base = RASHIS[rashiIdx];
      if (!base) return '';
      if (appState.indianLang === 'en') {
        return appState.bilingual ? `${base.name} (${base.hi})` : base.name;
      }
      return pack.rashis[rashiIdx] || base.name;
    }

    function translateGrahaShort(planet) {
      const pack = getActiveLangPack();
      const meta = GRAHA_META[planet];
      if (!meta) return planet;
      if (appState.indianLang === 'en') {
        return appState.bilingual ? meta.hi : meta.abbr;
      }
      return pack.grahas[planet] || meta.abbr;
    }

    function translateGrahaFull(planet) {
      const pack = getActiveLangPack();
      const meta = GRAHA_META[planet];
      if (!meta) return planet;
      if (appState.indianLang === 'en') {
        return appState.bilingual ? `${planet} (${meta.hi})` : planet;
      }
      const tr = pack.grahas[planet] || planet;
      return `${tr} (${planet})`;
    }

    function syncVargaSelectLabels() {
      const enVargas = INDIAN_LANGUAGES.en.vargas || {};
      const pack = getActiveLangPack();
      ['varga-left-select', 'varga-right-select'].forEach(selId => {
        const sel = document.getElementById(selId);
        if (!sel) return;
        Array.from(sel.options).forEach(opt => {
          const code = opt.value;
          const base = enVargas[code] || opt.text;
          opt.text = translateVargaLabel(code, base);
        });
      });
      const selInd = document.getElementById('indian-lang-select');
      if (selInd && selInd.value !== appState.indianLang) {
        selInd.value = appState.indianLang;
      }
      if (pack) {
        document.documentElement.lang = appState.indianLang;
      }
    }

    function setIndianLanguage(langCode) {
      const supported = Object.prototype.hasOwnProperty.call(INDIAN_LANGUAGES, langCode);
      appState.indianLang = supported ? langCode : 'en';
      const pack = getActiveLangPack();
      const selector = document.getElementById('indian-lang-select');
      if (selector && selector.value !== appState.indianLang) selector.value = appState.indianLang;

      syncVargaSelectLabels();

      // Re-render all chart-driven content using the selected native language.
      if (typeof calculateKundali === 'function' && !appState.chartData) {
        calculateKundali();
      if (typeof syncNumerologyFromActiveChart === 'function') syncNumerologyFromActiveChart();
      } else if (appState.chartData) {
        if (typeof updateSidebarSummary === 'function') updateSidebarSummary();
        if (typeof renderGrahaTable === 'function') renderGrahaTable();
        if (typeof renderCharts === 'function') renderCharts();
        const detailsBox = document.getElementById('house-inspector-details');
        if (detailsBox && !detailsBox.classList.contains('hidden') && appState.lastInspectedHouse && typeof inspectHouse === 'function') {
          inspectHouse(appState.lastInspectedHouse.houseNum, appState.lastInspectedHouse.rashiIdx, appState.lastInspectedSvgId);
        }
      }

      // Translate the rest of the interface as well as the charts.
      applyInterfaceTranslations(document.body);
      installInterfaceTranslationObserver();

      if (typeof showToast === 'function') {
        showToast(appState.indianLang === 'en'
          ? 'Language changed to English'
          : `Language changed to ${pack.nativeName}`);
      }
    }

    function flipTarotCard(idx) {
      if (!appState.tarotDrawn || !appState.tarotDrawn[idx]) return;
      appState.tarotDrawn[idx].flipped = !appState.tarotDrawn[idx].flipped;
      const el = document.getElementById(`tarot-card-inner-${idx}`);
      if (el) el.classList.toggle('is-flipped', appState.tarotDrawn[idx].flipped);
      updateTarotSynthesis();
    }

    function revealAllTarotCards() {
      if (!appState.tarotDrawn) return;
      appState.tarotDrawn.forEach((item, idx) => {
        item.flipped = true;
        const el = document.getElementById(`tarot-card-inner-${idx}`);
        if (el) el.classList.add('is-flipped');
      });
      updateTarotSynthesis();
      playSacredOmTone(432);
    }

    function updateTarotSynthesis() {
      const boxText = document.getElementById('tarot-synthesis-text');
      const lagnaTag = document.getElementById('tarot-active-lagna-tag');
      if (!boxText || !appState.tarotDrawn) return;

      if (appState.chartData) {
        const asc = appState.chartData.grahas.find(g => g.planet === 'Ascendant');
        const moon = appState.chartData.grahas.find(g => g.planet === 'Moon');
        if (lagnaTag) lagnaTag.textContent = `Aligned with ${appState.chartData.name} • ${asc.rashi.name} Lagna & ${moon.nakshatra.name} Moon`;
      }

      const revealed = appState.tarotDrawn.filter(x => x.flipped);
      if (!revealed.length) {
        boxText.textContent = 'Click any face-down mystical card above to flip it open and decode its planetary archetype, Zodiacal Decan (Drekkana), Kabbalistic Path, and actionable guidance.';
        return;
      }

      const q = document.getElementById('tarot-question-input')?.value.trim();
      const summaryParts = revealed.map(r =>
        `<strong>${r.position}:</strong> <em>${r.card.name}</em> (${r.card.graha}, ${r.card.hebrew}, ${r.reversed ? 'Reversed' : 'Upright'}) — ${r.reversed ? r.card.reversed : r.card.upright}`
      );
      boxText.innerHTML = `${q ? `<div class="mb-2 font-bold accent-text">Question: "${q}"</div>` : ''}<div class="space-y-1.5">${summaryParts.join('<br/>')}</div>`;
    }

    // Online Rider-Waite-Smith (1910) Wikimedia Commons URL builder with multi-source & SVG fallback
    const ONLINE_TAROT_PLATE_HOSTS = [
      (fileName) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=480`,
      (fileName) => `https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/RWS_Tarot_00_Fool.jpg/480px-RWS_Tarot_00_Fool.jpg`
    ];

    function getCardSuitArtworkSvg(card, reversed = false) {
      const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const parts = esc(card.name).split('•');
      const topCode = esc((parts[0] || card.code || '').trim());
      const mainTitle = esc((parts.length > 1 ? parts.slice(1).join('•') : card.name).trim().toUpperCase());

      const majorArtMap = {
        '0':     { sky1: '#7dd3fc', sky2: '#fef08a', hill: '#4ade80', emblem: '☀', subArt: '<path d="M60 350 L110 250 L160 350 Z" fill="#a855f7" opacity="0.55"/><circle cx="245" cy="95" r="34" fill="#facc15"/>' },
        'I':     { sky1: '#fde68a', sky2: '#fef9c3', hill: '#86efac', emblem: '∞', subArt: '<rect x="115" y="235" width="90" height="12" rx="4" fill="#b45309"/><circle cx="105" cy="241" r="8" fill="#ef4444"/><circle cx="215" cy="241" r="8" fill="#3b82f6"/>' },
        'II':    { sky1: '#1e293b', sky2: '#3b82f6', hill: '#0f172a', emblem: '☽', subArt: '<rect x="65" y="110" width="22" height="230" fill="#e2e8f0"/><rect x="233" y="110" width="22" height="230" fill="#1e1b4b"/><circle cx="160" cy="200" r="46" fill="#38bdf8" opacity="0.22"/>' },
        'III':   { sky1: '#fbcfe8', sky2: '#fef3c7', hill: '#4ade80', emblem: '♀', subArt: '<circle cx="160" cy="195" r="54" fill="#f472b6" opacity="0.22"/><path d="M50 350 Q160 285 270 350 L270 430 L50 430 Z" fill="#16a34a" opacity="0.35"/>' },
        'IV':    { sky1: '#fca5a5', sky2: '#fef08a', hill: '#78350f', emblem: '♈', subArt: '<polygon points="160,115 225,180 160,265 95,180" fill="#dc2626" opacity="0.22"/><rect x="92" y="275" width="136" height="65" rx="8" fill="#991b1b" opacity="0.25"/>' },
        'V':     { sky1: '#fde68a', sky2: '#e0e7ff', hill: '#ca8a04', emblem: '♃', subArt: '<line x1="160" y1="110" x2="160" y2="335" stroke="#b45309" stroke-width="5"/><circle cx="160" cy="195" r="48" fill="none" stroke="#d97706" stroke-width="2.5"/>' },
        'VI':    { sky1: '#bae6fd', sky2: '#fce7f3', hill: '#a7f3d0', emblem: '♊', subArt: '<circle cx="122" cy="198" r="38" fill="#fb7185" opacity="0.22"/><circle cx="198" cy="198" r="38" fill="#38bdf8" opacity="0.22"/>' },
        'VII':   { sky1: '#93c5fd', sky2: '#e0f2fe', hill: '#1d4ed8', emblem: '♋', subArt: '<rect x="95" y="135" width="130" height="125" rx="14" fill="#2563eb" opacity="0.2"/><path d="M70 340 Q160 295 250 340" stroke="#0284c7" stroke-width="3" fill="none"/>' },
        'VIII':  { sky1: '#fdba74', sky2: '#fef08a', hill: '#ea580c', emblem: '♌', subArt: '<circle cx="160" cy="198" r="56" fill="#f97316" opacity="0.2"/><path d="M105 198 Q160 120 215 198 Q160 276 105 198 Z" fill="none" stroke="#ea580c" stroke-width="2.5"/>' },
        'IX':    { sky1: '#312e81', sky2: '#6366f1', hill: '#1e1b4b', emblem: '✦', subArt: '<circle cx="160" cy="195" r="42" fill="#fde047" opacity="0.32"/><polygon points="160,152 172,185 205,197 172,209 160,242 148,209 115,197 148,185" fill="#fde047"/>' },
        'X':     { sky1: '#c4b5fd', sky2: '#fef3c7', hill: '#6d28d9', emblem: '☸', subArt: '<circle cx="160" cy="198" r="62" fill="none" stroke="#7c3aed" stroke-width="3"/><circle cx="160" cy="198" r="36" fill="none" stroke="#d97706" stroke-width="2"/>' },
        'XI':    { sky1: '#e0e7ff', sky2: '#f1f5f9', hill: '#4338ca', emblem: '⚖', subArt: '<line x1="160" y1="118" x2="160" y2="315" stroke="#1e293b" stroke-width="3"/><line x1="85" y1="165" x2="235" y2="165" stroke="#0284c7" stroke-width="3.5"/>' },
        'XII':   { sky1: '#a5f3fc', sky2: '#ddd6fe', hill: '#0e7490', emblem: '▽', subArt: '<line x1="70" y1="115" x2="250" y2="115" stroke="#0f172a" stroke-width="4"/><polygon points="160,275 110,145 210,145" fill="#06b6d4" opacity="0.22"/>' },
        'XIII':  { sky1: '#334155', sky2: '#64748b', hill: '#0f172a', emblem: '🌹', subArt: '<circle cx="160" cy="195" r="52" fill="#e11d48" opacity="0.22"/><path d="M100 325 L220 125" stroke="#cbd5e1" stroke-width="4"/>' },
        'XIV':   { sky1: '#a7f3d0', sky2: '#fef9c3', hill: '#059669', emblem: '❖', subArt: '<path d="M110 155 L210 245 M210 155 L110 245" stroke="#0d9488" stroke-width="2.5"/><circle cx="160" cy="200" r="46" fill="none" stroke="#10b981" stroke-width="2"/>' },
        'XV':    { sky1: '#18181b', sky2: '#7f1d1d', hill: '#09090b', emblem: '♄', subArt: '<polygon points="160,118 228,200 160,282 92,200" fill="#ef4444" opacity="0.2"/><circle cx="160" cy="200" r="38" fill="none" stroke="#f87171" stroke-width="2.5"/>' },
        'XVI':   { sky1: '#451a03', sky2: '#ea580c', hill: '#1c1917', emblem: '⚡', subArt: '<rect x="132" y="155" width="56" height="175" fill="#78716c" opacity="0.45"/><polyline points="195,90 155,165 188,165 142,245" fill="none" stroke="#fde047" stroke-width="4"/>' },
        'XVII':  { sky1: '#0f172a', sky2: '#1d4ed8', hill: '#0284c7', emblem: '★', subArt: '<circle cx="160" cy="185" r="34" fill="#38bdf8" opacity="0.25"/><path d="M160 125 L173 168 L218 168 L182 194 L196 238 L160 212 L124 238 L138 194 L102 168 L147 168 Z" fill="#fef08a"/>' },
        'XVIII': { sky1: '#1e1b4b', sky2: '#4338ca', hill: '#1e293b', emblem: '☾', subArt: '<circle cx="195" cy="150" r="34" fill="#fef08a" opacity="0.85"/><circle cx="208" cy="142" r="30" fill="#1e1b4b"/><path d="M60 340 Q160 295 260 340" stroke="#818cf8" stroke-width="3" fill="none"/>' },
        'XIX':   { sky1: '#fef08a', sky2: '#fb923c', hill: '#f59e0b', emblem: '☀', subArt: '<circle cx="160" cy="195" r="46" fill="#facc15"/><g stroke="#f97316" stroke-width="3"><line x1="160" y1="115" x2="160" y2="138"/><line x1="160" y1="252" x2="160" y2="275"/><line x1="80" y1="195" x2="103" y2="195"/><line x1="217" y1="195" x2="240" y2="195"/></g>' },
        'XX':    { sky1: '#fde68a', sky2: '#fca5a5', hill: '#9f1239', emblem: '📯', subArt: '<circle cx="160" cy="145" r="32" fill="#fbbf24" opacity="0.35"/><path d="M85 265 L235 165" stroke="#e11d48" stroke-width="3.5"/>' },
        'XXI':   { sky1: '#a5f3fc', sky2: '#fbcfe8', hill: '#059669', emblem: '❂', subArt: '<ellipse cx="160" cy="198" rx="54" ry="74" fill="none" stroke="#10b981" stroke-width="4"/><circle cx="160" cy="198" r="28" fill="#38bdf8" opacity="0.25"/>' }
      };

      const suitConfig = {
        Wands:     { sky1: '#fef3c7', sky2: '#fed7aa', hill: '#ea580c', stroke: '#c2410c', glyph: '🪄', subLabel: 'AGNI • FIRE' },
        Cups:      { sky1: '#e0f2fe', sky2: '#bae6fd', hill: '#0284c7', stroke: '#0369a1', glyph: '🏆', subLabel: 'JALA • WATER' },
        Swords:    { sky1: '#f1f5f9', sky2: '#e2e8f0', hill: '#475569', stroke: '#334155', glyph: '⚔️', subLabel: 'VAYU • AIR' },
        Pentacles: { sky1: '#ecfdf5', sky2: '#fef9c3', hill: '#15803d', stroke: '#166534', glyph: '🪙', subLabel: 'PRITHVI • EARTH' }
      };

      let artInner = '';
      let themeSky1 = '#fef3c7', themeSky2 = '#fde68a', themeHill = '#d97706', themeStroke = '#92400e', badgeText = 'MAJOR ARCANA';

      if (card.arcana === 'Major' && majorArtMap[card.code]) {
        const m = majorArtMap[card.code];
        themeSky1 = m.sky1; themeSky2 = m.sky2; themeHill = m.hill; themeStroke = '#78350f'; badgeText = 'MAJOR ARCANA';
        artInner = `
          ${m.subArt}
          <text x="160" y="216" text-anchor="middle" fill="#1e1b18" font-size="62">${m.emblem}</text>
        `;
      } else {
        const sc = suitConfig[card.arcana] || suitConfig.Wands;
        themeSky1 = sc.sky1; themeSky2 = sc.sky2; themeHill = sc.hill; themeStroke = sc.stroke; badgeText = sc.subLabel;
        const pipCount = Math.min(10, Math.max(1, parseInt(card.code.slice(1), 10) || 1));
        const coords = [
          [160, 198], [160, 145], [160, 250], [115, 165], [205, 165],
          [160, 200], [115, 240], [205, 240], [115, 132], [205, 132]
        ].slice(0, pipCount);
        artInner = coords.map(([px, py]) => `
          <circle cx="${px}" cy="${py}" r="18" fill="#ffffff" fill-opacity="0.72" stroke="${themeStroke}" stroke-width="1.6"/>
          <text x="${px}" y="${py + 6}" text-anchor="middle" font-size="20">${sc.glyph}</text>
        `).join('');
      }

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 520" width="320" height="520">
        <defs>
          <linearGradient id="skyGrad-${esc(card.code)}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${themeSky1}"/>
            <stop offset="100%" stop-color="${themeSky2}"/>
          </linearGradient>
        </defs>
        <rect width="320" height="520" rx="18" fill="#fbf6e9"/>
        <rect x="9" y="9" width="302" height="502" rx="14" fill="none" stroke="#1f1a17" stroke-width="2.5"/>
        <rect x="17" y="17" width="286" height="424" fill="url(#skyGrad-${esc(card.code)})" stroke="#1f1a17" stroke-width="1.6"/>
        <path d="M17 348 Q90 315 160 342 T303 332 L303 441 L17 441 Z" fill="${themeHill}" opacity="0.28"/>
        <text x="160" y="42" text-anchor="middle" fill="#1f1a17" font-family="Georgia, serif" font-size="15" font-weight="700">${topCode}</text>
        ${artInner}
        <text x="160" y="388" text-anchor="middle" fill="#1f1a17" font-family="monospace" font-size="11" font-weight="700">${esc(card.graha)}</text>
        <text x="160" y="408" text-anchor="middle" fill="#334155" font-family="monospace" font-size="10">${esc(card.decan)}</text>
        <rect x="17" y="447" width="286" height="56" rx="6" fill="#fffdf8" stroke="#1f1a17" stroke-width="1.6"/>
        <text x="160" y="473" text-anchor="middle" fill="#1f1a17" font-family="Georgia, serif" font-size="14.5" font-weight="700">${mainTitle}</text>
        <text x="160" y="492" text-anchor="middle" fill="${themeStroke}" font-family="monospace" font-size="10" font-weight="700">${reversed ? 'REVERSED • ' : ''}${badgeText}</text>
      </svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    function getRws1909FallbackName(fileName) {
      if (fileName.startsWith('RWS Tarot ')) {
        return fileName.replace(/^RWS Tarot /, 'RWS1909 - ').replace(/\.jpg$/i, '.jpeg');
      }
      const suitMap = { Wands: 'Wands', Cups: 'Cups', Swords: 'Swords', Pents: 'Pentacles' };
      const m = fileName.match(/^(Wands|Cups|Swords|Pents)(\d{2})\.jpg$/i);
      if (m) {
        const s = suitMap[m[1][0].toUpperCase() + m[1].slice(1).toLowerCase()];
        return `RWS1909 - ${s} ${m[2]}.jpeg`;
      }
      return null;
    }

    function getTarotOnlineCandidates(fileName) {
      const dp = TAROT_DIRECT_PATHS[fileName];
      const directList = dp ? [
        `https://upload.wikimedia.org/wikipedia/commons/thumb/${dp}/500px-${dp.split('/').pop()}`,
        `https://upload.wikimedia.org/wikipedia/commons/${dp}`
      ] : [];
      const underscoreName = fileName.replace(/ /g, '_');
      const rws1909 = getRws1909FallbackName(fileName);
      const list = [
        ...directList,
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=480`,
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(underscoreName)}?width=480`,
        ...(rws1909 ? [
          `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(rws1909)}?width=480`,
          `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(rws1909.replace(/ /g, '_'))}?width=480`
        ] : []),
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}`
      ];
      return [...new Set(list)];
    }

    function createInlineTarotPlateDataUrl(card, reversed = false) {
      return getCardSuitArtworkSvg(card, reversed);
    }

    // Tarot card images load online (Wikimedia Commons); drawn artwork is the offline/error fallback.
    const TAROT_EMBEDDED = {"RWS Tarot 00 Fool.jpg": "assets2/tarot/RWS_Tarot_00_Fool.jpg", "RWS Tarot 01 Magician.jpg": "assets2/tarot/RWS_Tarot_01_Magician.jpg", "RWS Tarot 02 High Priestess.jpg": "assets2/tarot/RWS_Tarot_02_High_Priestess.jpg", "RWS Tarot 03 Empress.jpg": "assets2/tarot/RWS_Tarot_03_Empress.jpg", "RWS Tarot 04 Emperor.jpg": "assets2/tarot/RWS_Tarot_04_Emperor.jpg", "RWS Tarot 05 Hierophant.jpg": "assets2/tarot/RWS_Tarot_05_Hierophant.jpg", "RWS Tarot 06 Lovers.jpg": "assets2/tarot/RWS_Tarot_06_Lovers.jpg", "RWS Tarot 07 Chariot.jpg": "assets2/tarot/RWS_Tarot_07_Chariot.jpg", "RWS Tarot 08 Strength.jpg": "assets2/tarot/RWS_Tarot_08_Strength.jpg", "RWS Tarot 09 Hermit.jpg": "assets2/tarot/RWS_Tarot_09_Hermit.jpg", "RWS Tarot 10 Wheel of Fortune.jpg": "assets2/tarot/RWS_Tarot_10_Wheel_of_Fortune.jpg", "RWS Tarot 11 Justice.jpg": "assets2/tarot/RWS_Tarot_11_Justice.jpg", "RWS Tarot 12 Hanged Man.jpg": "assets2/tarot/RWS_Tarot_12_Hanged_Man.jpg", "RWS Tarot 13 Death.jpg": "assets2/tarot/RWS_Tarot_13_Death.jpg", "RWS Tarot 14 Temperance.jpg": "assets2/tarot/RWS_Tarot_14_Temperance.jpg", "RWS Tarot 15 Devil.jpg": "assets2/tarot/RWS_Tarot_15_Devil.jpg", "RWS Tarot 16 Tower.jpg": "assets2/tarot/RWS_Tarot_16_Tower.jpg", "RWS Tarot 17 Star.jpg": "assets2/tarot/RWS_Tarot_17_Star.jpg", "RWS Tarot 18 Moon.jpg": "assets2/tarot/RWS_Tarot_18_Moon.jpg", "RWS Tarot 19 Sun.jpg": "assets2/tarot/RWS_Tarot_19_Sun.jpg", "RWS Tarot 20 Judgement.jpg": "assets2/tarot/RWS_Tarot_20_Judgement.jpg", "RWS Tarot 21 World.jpg": "assets2/tarot/RWS_Tarot_21_World.jpg", "Wands01.jpg": "assets2/tarot/Wands01.jpg", "Wands02.jpg": "assets2/tarot/Wands02.jpg", "Wands03.jpg": "assets2/tarot/Wands03.jpg", "Wands04.jpg": "assets2/tarot/Wands04.jpg", "Wands05.jpg": "assets2/tarot/Wands05.jpg", "Wands06.jpg": "assets2/tarot/Wands06.jpg", "Wands07.jpg": "assets2/tarot/Wands07.jpg", "Wands08.jpg": "assets2/tarot/Wands08.jpg", "Wands09.jpg": "assets2/tarot/Wands09.jpg", "Wands10.jpg": "assets2/tarot/Wands10.jpg", "Wands11.jpg": "assets2/tarot/Wands11.jpg", "Wands12.jpg": "assets2/tarot/Wands12.jpg", "Wands13.jpg": "assets2/tarot/Wands13.jpg", "Wands14.jpg": "assets2/tarot/Wands14.jpg", "Cups01.jpg": "assets2/tarot/Cups01.jpg", "Cups02.jpg": "assets2/tarot/Cups02.jpg", "Cups03.jpg": "assets2/tarot/Cups03.jpg", "Cups04.jpg": "assets2/tarot/Cups04.jpg", "Cups05.jpg": "assets2/tarot/Cups05.jpg", "Cups06.jpg": "assets2/tarot/Cups06.jpg", "Cups07.jpg": "assets2/tarot/Cups07.jpg", "Cups08.jpg": "assets2/tarot/Cups08.jpg", "Cups09.jpg": "assets2/tarot/Cups09.jpg", "Cups10.jpg": "assets2/tarot/Cups10.jpg", "Cups11.jpg": "assets2/tarot/Cups11.jpg", "Cups12.jpg": "assets2/tarot/Cups12.jpg", "Cups13.jpg": "assets2/tarot/Cups13.jpg", "Cups14.jpg": "assets2/tarot/Cups14.jpg", "Swords01.jpg": "assets2/tarot/Swords01.jpg", "Swords02.jpg": "assets2/tarot/Swords02.jpg", "Swords03.jpg": "assets2/tarot/Swords03.jpg", "Swords04.jpg": "assets2/tarot/Swords04.jpg", "Swords05.jpg": "assets2/tarot/Swords05.jpg", "Swords06.jpg": "assets2/tarot/Swords06.jpg", "Swords07.jpg": "assets2/tarot/Swords07.jpg", "Swords08.jpg": "assets2/tarot/Swords08.jpg", "Swords09.jpg": "assets2/tarot/Swords09.jpg", "Swords10.jpg": "assets2/tarot/Swords10.jpg", "Swords11.jpg": "assets2/tarot/Swords11.jpg", "Swords12.jpg": "assets2/tarot/Swords12.jpg", "Swords13.jpg": "assets2/tarot/Swords13.jpg", "Swords14.jpg": "assets2/tarot/Swords14.jpg", "Pents01.jpg": "assets2/tarot/Pents01.jpg", "Pents02.jpg": "assets2/tarot/Pents02.jpg", "Pents03.jpg": "assets2/tarot/Pents03.jpg", "Pents04.jpg": "assets2/tarot/Pents04.jpg", "Pents05.jpg": "assets2/tarot/Pents05.jpg", "Pents06.jpg": "assets2/tarot/Pents06.jpg", "Pents07.jpg": "assets2/tarot/Pents07.jpg", "Pents08.jpg": "assets2/tarot/Pents08.jpg", "Pents09.jpg": "assets2/tarot/Pents09.jpg", "Pents10.jpg": "assets2/tarot/Pents10.jpg", "Pents11.jpg": "assets2/tarot/Pents11.jpg", "Pents12.jpg": "assets2/tarot/Pents12.jpg", "Pents13.jpg": "assets2/tarot/Pents13.jpg", "Pents14.jpg": "assets2/tarot/Pents14.jpg"};
    const TAROT_DIRECT_PATHS = {"RWS Tarot 00 Fool.jpg": "9/90/RWS_Tarot_00_Fool.jpg", "RWS Tarot 01 Magician.jpg": "d/de/RWS_Tarot_01_Magician.jpg", "RWS Tarot 02 High Priestess.jpg": "8/88/RWS_Tarot_02_High_Priestess.jpg", "RWS Tarot 03 Empress.jpg": "d/d2/RWS_Tarot_03_Empress.jpg", "RWS Tarot 04 Emperor.jpg": "c/c3/RWS_Tarot_04_Emperor.jpg", "RWS Tarot 05 Hierophant.jpg": "8/8d/RWS_Tarot_05_Hierophant.jpg", "RWS Tarot 06 Lovers.jpg": "d/db/RWS_Tarot_06_Lovers.jpg", "RWS Tarot 07 Chariot.jpg": "9/9b/RWS_Tarot_07_Chariot.jpg", "RWS Tarot 08 Strength.jpg": "f/f5/RWS_Tarot_08_Strength.jpg", "RWS Tarot 09 Hermit.jpg": "4/4d/RWS_Tarot_09_Hermit.jpg", "RWS Tarot 10 Wheel of Fortune.jpg": "3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg", "RWS Tarot 11 Justice.jpg": "e/e0/RWS_Tarot_11_Justice.jpg", "RWS Tarot 12 Hanged Man.jpg": "2/2b/RWS_Tarot_12_Hanged_Man.jpg", "RWS Tarot 13 Death.jpg": "d/d7/RWS_Tarot_13_Death.jpg", "RWS Tarot 14 Temperance.jpg": "f/f8/RWS_Tarot_14_Temperance.jpg", "RWS Tarot 15 Devil.jpg": "5/55/RWS_Tarot_15_Devil.jpg", "RWS Tarot 16 Tower.jpg": "5/53/RWS_Tarot_16_Tower.jpg", "RWS Tarot 17 Star.jpg": "d/db/RWS_Tarot_17_Star.jpg", "RWS Tarot 18 Moon.jpg": "7/7f/RWS_Tarot_18_Moon.jpg", "RWS Tarot 19 Sun.jpg": "1/17/RWS_Tarot_19_Sun.jpg", "RWS Tarot 20 Judgement.jpg": "d/dd/RWS_Tarot_20_Judgement.jpg", "RWS Tarot 21 World.jpg": "f/ff/RWS_Tarot_21_World.jpg", "Wands01.jpg": "1/11/Wands01.jpg", "Wands02.jpg": "0/0f/Wands02.jpg", "Wands03.jpg": "f/ff/Wands03.jpg", "Wands04.jpg": "a/a4/Wands04.jpg", "Wands05.jpg": "9/9d/Wands05.jpg", "Wands06.jpg": "3/3b/Wands06.jpg", "Wands07.jpg": "e/e4/Wands07.jpg", "Wands08.jpg": "6/6b/Wands08.jpg", "Wands09.jpg": "e/e7/Wands09.jpg", "Wands10.jpg": "0/0b/Wands10.jpg", "Wands11.jpg": "6/6a/Wands11.jpg", "Wands12.jpg": "1/16/Wands12.jpg", "Wands13.jpg": "0/0d/Wands13.jpg", "Wands14.jpg": "c/ce/Wands14.jpg", "Cups01.jpg": "3/36/Cups01.jpg", "Cups02.jpg": "f/f8/Cups02.jpg", "Cups03.jpg": "7/7a/Cups03.jpg", "Cups04.jpg": "3/35/Cups04.jpg", "Cups05.jpg": "d/d7/Cups05.jpg", "Cups06.jpg": "1/17/Cups06.jpg", "Cups07.jpg": "a/ae/Cups07.jpg", "Cups08.jpg": "6/60/Cups08.jpg", "Cups09.jpg": "2/24/Cups09.jpg", "Cups10.jpg": "8/84/Cups10.jpg", "Cups11.jpg": "a/ad/Cups11.jpg", "Cups12.jpg": "f/fa/Cups12.jpg", "Cups13.jpg": "6/62/Cups13.jpg", "Cups14.jpg": "0/04/Cups14.jpg", "Swords01.jpg": "1/1a/Swords01.jpg", "Swords02.jpg": "9/9e/Swords02.jpg", "Swords03.jpg": "0/02/Swords03.jpg", "Swords04.jpg": "b/bf/Swords04.jpg", "Swords05.jpg": "2/23/Swords05.jpg", "Swords06.jpg": "2/29/Swords06.jpg", "Swords07.jpg": "3/34/Swords07.jpg", "Swords08.jpg": "a/a7/Swords08.jpg", "Swords09.jpg": "2/2f/Swords09.jpg", "Swords10.jpg": "d/d4/Swords10.jpg", "Swords11.jpg": "4/4c/Swords11.jpg", "Swords12.jpg": "b/b0/Swords12.jpg", "Swords13.jpg": "d/d4/Swords13.jpg", "Swords14.jpg": "3/33/Swords14.jpg", "Pents01.jpg": "f/fd/Pents01.jpg", "Pents02.jpg": "9/9f/Pents02.jpg", "Pents03.jpg": "4/42/Pents03.jpg", "Pents04.jpg": "3/35/Pents04.jpg", "Pents05.jpg": "9/96/Pents05.jpg", "Pents06.jpg": "a/a6/Pents06.jpg", "Pents07.jpg": "6/6a/Pents07.jpg", "Pents08.jpg": "4/49/Pents08.jpg", "Pents09.jpg": "f/f0/Pents09.jpg", "Pents10.jpg": "4/42/Pents10.jpg", "Pents11.jpg": "e/ec/Pents11.jpg", "Pents12.jpg": "d/d5/Pents12.jpg", "Pents13.jpg": "8/88/Pents13.jpg", "Pents14.jpg": "1/1c/Pents14.jpg"};
    // Real Rider-Waite-Smith (1909, public domain) scans from Wikimedia Commons.
    // Exact thumbnail URLs are resolved through the Commons API (batched) and cached.
    const TAROT_REAL_URLS = (() => {
      try { return JSON.parse(localStorage.getItem('tarot-rws-urls-v1') || '{}'); } catch (_) { return {}; }
    })();

    async function resolveTarotRealImages() {
      const files = [...new Set(FULL_78_TAROT_DECK.map(c => c.img))].filter(f => !TAROT_REAL_URLS[f]);
      if (!files.length || navigator.onLine === false) return;
      for (let i = 0; i < files.length; i += 40) {
        const chunk = files.slice(i, i + 40);
        try {
          const params = new URLSearchParams({
            action: 'query', titles: chunk.map(f => 'File:' + f).join('|'),
            prop: 'imageinfo', iiprop: 'url', iiurlwidth: '520', format: 'json', origin: '*'
          });
          const res = await fetch('https://commons.wikimedia.org/w/api.php?' + params.toString());
          if (!res.ok) continue;
          const data = await res.json();
          const norm = {};
          (data.query?.normalized || []).forEach(n => { norm[n.to] = n.from; });
          Object.values(data.query?.pages || {}).forEach(pg => {
            const info = pg.imageinfo?.[0];
            if (!info) return;
            const url = info.thumburl || info.url;
            const title = pg.title.replace(/^File:/, '');
            TAROT_REAL_URLS[title] = url;
            const orig = (norm[pg.title] || pg.title).replace(/^File:/, '');
            TAROT_REAL_URLS[orig] = url;
          });
        } catch (_) { /* fall back to Special:FilePath candidates */ }
      }
      try { localStorage.setItem('tarot-rws-urls-v1', JSON.stringify(TAROT_REAL_URLS)); } catch (_) {}
      // Upgrade any images already on screen
      document.querySelectorAll('img[data-tarot-file]').forEach(img => {
        const u = TAROT_REAL_URLS[img.dataset.tarotFile];
        if (u && !TAROT_EMBEDDED[img.dataset.tarotFile] && img.src !== u && !img.dataset.tarotOk) img.src = u;
      });
    }

    function handleTarotImgError(imgEl, fileName, fallbackDataUrl) {
      const candidates = [...new Set([TAROT_EMBEDDED[fileName], TAROT_REAL_URLS[fileName], ...getTarotOnlineCandidates(fileName)].filter(Boolean))];
      const tried = (imgEl.dataset.tried || '').split('|').filter(Boolean);
      tried.push(imgEl.getAttribute('src'));
      imgEl.dataset.tried = tried.join('|');
      const next = candidates.find(u => !tried.includes(u));
      if (next) { imgEl.src = next; return; }
      imgEl.onerror = null;
      imgEl.src = decodeURIComponent(fallbackDataUrl);
    }

    function getTarotPlateUrl(fileName, card = null, reversed = false) {
      if (TAROT_EMBEDDED[fileName]) return TAROT_EMBEDDED[fileName];
      // Always prefer the real card scan (works from file:// too); the drawn SVG is only an offline fallback.
      if (TAROT_REAL_URLS[fileName]) return TAROT_REAL_URLS[fileName];
      if (navigator.onLine === false && card) return createInlineTarotPlateDataUrl(card, reversed);
      return getTarotOnlineCandidates(fileName)[0];
    }

    const TAROT_SPREAD_LABELS = {
      1: ['Daily Prashna Focus'],
      3: ['Past Foundation', 'Present Reality', 'Emerging Future'],
      5: ['Agni (Will & Action)', 'Jala (Emotion & Intuition)', 'Vayu (Mind & Clarity)', 'Prithvi (Material Ground)', 'Akasha (Higher Synthesis)'],
      7: ['Surya (Core Self)', 'Chandra (Inner Mind)', 'Mangala (Drive)', 'Budha (Intellect)', 'Guru (Wisdom)', 'Shukra (Harmony)', 'Shani (Karmic Lesson)'],
      10: [
        '1. Present Significator', '2. Crossing / Challenge', '3. Root / Subconscious', '4. Recent Past',
        '5. Crown / Conscious Aim', '6. Near Future', '7. Self & Attitude', '8. Environment & Others',
        '9. Hopes & Fears', '10. Culmination / Outcome'
      ]
    };

    const FULL_78_TAROT_DECK = (() => {
      const majorCards = [
        { code: '0', name: '0 • The Fool', arcana: 'Major', graha: 'Vayu / Uranus', rashi: 'Air • Aether', hebrew: 'Aleph (Path 11)', decan: '0° Akasha Spark', img: 'RWS Tarot 00 Fool.jpg', upright: 'Fresh beginnings, fearless leap of faith, open curiosity & spontaneous grace.', reversed: 'Heedlessness, impulsive risk, hesitation or ignoring grounded boundaries.' },
        { code: 'I', name: 'I • The Magician', arcana: 'Major', graha: 'Mercury (Budha)', rashi: 'Gemini (Mithuna)', hebrew: 'Beth (Path 12)', decan: 'Budha Will & Craft', img: 'RWS Tarot 01 Magician.jpg', upright: 'Focused mastery, conscious creation, clear voice & skilled execution.', reversed: 'Scattered focus, self-doubt, cleverness without sincerity.' },
        { code: 'II', name: 'II • The High Priestess', arcana: 'Major', graha: 'Moon (Chandra)', rashi: 'Cancer (Karka)', hebrew: 'Gimel (Path 13)', decan: 'Chandra Inner Tide', img: 'RWS Tarot 02 High Priestess.jpg', upright: 'Quiet intuition, dream insight, sacred stillness & hidden patterns emerging.', reversed: 'Ignored intuition, guardedness, mental fog or over-analysis.' },
        { code: 'III', name: 'III • The Empress', arcana: 'Major', graha: 'Venus (Shukra)', rashi: 'Taurus (Vrishabha)', hebrew: 'Daleth (Path 14)', decan: 'Shukra Abundance', img: 'RWS Tarot 03 Empress.jpg', upright: 'Nurturing growth, fertile creativity, sensory beauty & steady prosperity.', reversed: 'Creative fatigue, over-giving, indulgence or neglecting self-care.' },
        { code: 'IV', name: 'IV • The Emperor', arcana: 'Major', graha: 'Mars (Mangala)', rashi: 'Aries (Mesha)', hebrew: 'Heh (Path 15)', decan: 'Mangala Sovereignty', img: 'RWS Tarot 04 Emperor.jpg', upright: 'Clear structure, steady leadership, firm boundaries & decisive authority.', reversed: 'Rigidity, control struggles, impatience or lack of order.' },
        { code: 'V', name: 'V • The Hierophant', arcana: 'Major', graha: 'Jupiter (Guru)', rashi: 'Taurus / Dharma', hebrew: 'Vav (Path 16)', decan: 'Guru Parampara', img: 'RWS Tarot 05 Hierophant.jpg', upright: 'Wise mentorship, ethical principles, sacred study & shared tradition.', reversed: 'Rigid dogma, outgrown rules, seeking personal truth over convention.' },
        { code: 'VI', name: 'VI • The Lovers', arcana: 'Major', graha: 'Mercury (Budha)', rashi: 'Gemini (Mithuna)', hebrew: 'Zayin (Path 17)', decan: 'Mithuna Harmony', img: 'RWS Tarot 06 Lovers.jpg', upright: 'Heartfelt alignment, meaningful partnership, clear values & wholehearted choice.', reversed: 'Inner conflict, miscommunication, divided loyalties or rushed choice.' },
        { code: 'VII', name: 'VII • The Chariot', arcana: 'Major', graha: 'Moon (Chandra)', rashi: 'Cancer (Karka)', hebrew: 'Cheth (Path 18)', decan: 'Karka Momentum', img: 'RWS Tarot 07 Chariot.jpg', upright: 'Focused drive, victory through self-command, purposeful movement & breakthrough.', reversed: 'Off-course energy, forcing outcomes, friction or emotional restlessness.' },
        { code: 'VIII', name: 'VIII • Strength', arcana: 'Major', graha: 'Sun (Surya)', rashi: 'Leo (Simha)', hebrew: 'Teth (Path 19)', decan: 'Simha Inner Courage', img: 'RWS Tarot 08 Strength.jpg', upright: 'Calm inner strength, gentle courage, patience & compassionate resilience.', reversed: 'Waning confidence, sharp temper, strain or self-pressure.' },
        { code: 'IX', name: 'IX • The Hermit', arcana: 'Major', graha: 'Mercury / Saturn', rashi: 'Virgo (Kanya)', hebrew: 'Yod (Path 20)', decan: 'Kanya Inner Lamp', img: 'RWS Tarot 09 Hermit.jpg', upright: 'Thoughtful solitude, inner clarity, discernment & quiet self-reliance.', reversed: 'Excessive withdrawal, loneliness, over-isolation or closing off advice.' },
        { code: 'X', name: 'X • Wheel of Fortune', arcana: 'Major', graha: 'Jupiter (Guru)', rashi: 'Guru Karma Cycle', hebrew: 'Kaph (Path 21)', decan: 'Ritu / Chakra Turn', img: 'RWS Tarot 10 Wheel of Fortune.jpg', upright: 'Turning tide, timely opening, changing cycles & karmic momentum.', reversed: 'Resisting transition, temporary stall, feeling swept by events.' },
        { code: 'XI', name: 'XI • Justice', arcana: 'Major', graha: 'Venus (Shukra)', rashi: 'Libra (Tula)', hebrew: 'Lamed (Path 22)', decan: 'Tula Equilibrium', img: 'RWS Tarot 11 Justice.jpg', upright: 'Truth, fairness, clear accountability, balanced judgment & integrity.', reversed: 'One-sidedness, delayed verdict, blame or avoiding accountability.' },
        { code: 'XII', name: 'XII • The Hanged Man', arcana: 'Major', graha: 'Jala / Surrender', rashi: 'Pisces (Meena)', hebrew: 'Mem (Path 23)', decan: 'Meena Stillness', img: 'RWS Tarot 12 Hanged Man.jpg', upright: 'Fresh viewpoint, conscious pause, letting go & deeper insight.', reversed: 'Stalling, feeling martyred, resisting a needed shift in angle.' },
        { code: 'XIII', name: 'XIII • Death', arcana: 'Major', graha: 'Mars (Mangala)', rashi: 'Scorpio (Vrishchika)', hebrew: 'Nun (Path 24)', decan: 'Vrishchika Renewal', img: 'RWS Tarot 13 Death.jpg', upright: 'Clean closure, releasing what is complete, deep renewal & rebirth.', reversed: 'Holding onto the past, fear of change or slow letting go.' },
        { code: 'XIV', name: 'XIV • Temperance', arcana: 'Major', graha: 'Jupiter (Guru)', rashi: 'Sagittarius (Dhanu)', hebrew: 'Samekh (Path 25)', decan: 'Dhanu Alchemy', img: 'RWS Tarot 14 Temperance.jpg', upright: 'Steady balance, thoughtful blending, patience, healing & right measure.', reversed: 'Imbalance, excess, haste or losing center under stress.' },
        { code: 'XV', name: 'XV • The Devil', arcana: 'Major', graha: 'Saturn (Shani)', rashi: 'Capricorn (Makara)', hebrew: 'Ayin (Path 26)', decan: 'Makara Shadow', img: 'RWS Tarot 15 Devil.jpg', upright: 'Strong attachment, desire, shadow patterns & reclaiming personal power.', reversed: 'Breaking free, releasing a habit, waking up to reality.' },
        { code: 'XVI', name: 'XVI • The Tower', arcana: 'Major', graha: 'Mars (Mangala)', rashi: 'Agni Disruption', hebrew: 'Peh (Path 27)', decan: 'Sudden Clearing', img: 'RWS Tarot 16 Tower.jpg', upright: 'Abrupt shake-up, clearing fragile illusions & sudden liberation.', reversed: 'Bracing for impact, gradual release, softening a storm.' },
        { code: 'XVII', name: 'XVII • The Star', arcana: 'Major', graha: 'Saturn (Shani)', rashi: 'Aquarius (Kumbha)', hebrew: 'Tzaddi (Path 28)', decan: 'Kumbha Hope', img: 'RWS Tarot 17 Star.jpg', upright: 'Renewed hope, quiet inspiration, healing calm & guiding vision.', reversed: 'Doubt, feeling drained, losing sight of long-term hope.' },
        { code: 'XVIII', name: 'XVIII • The Moon', arcana: 'Major', graha: 'Moon (Chandra)', rashi: 'Pisces (Meena)', hebrew: 'Qoph (Path 29)', decan: 'Meena Twilight', img: 'RWS Tarot 18 Moon.jpg', upright: 'Subtle feelings, dreams, intuition & navigating unclear waters.', reversed: 'Mists clearing, hidden fears coming to light, steadier footing.' },
        { code: 'XIX', name: 'XIX • The Sun', arcana: 'Major', graha: 'Sun (Surya)', rashi: 'Leo (Simha)', hebrew: 'Resh (Path 30)', decan: 'Surya Radiance', img: 'RWS Tarot 19 Sun.jpg', upright: 'Clarity, vitality, warmth, recognition & joyful progress.', reversed: 'Temporary clouding, over-effort, pride or delayed spotlight.' },
        { code: 'XX', name: 'XX • Judgement', arcana: 'Major', graha: 'Agni / Awakening', rashi: 'Scorpio / Rebirth', hebrew: 'Shin (Path 31)', decan: 'Inner Reckoning', img: 'RWS Tarot 20 Judgement.jpg', upright: 'Inner awakening, clear calling, honest review & fresh resolve.', reversed: 'Self-judgment, ignoring a call to grow, second-guessing.' },
        { code: 'XXI', name: 'XXI • The World', arcana: 'Major', graha: 'Saturn (Shani)', rashi: 'Saturn • Completion', hebrew: 'Tav (Path 32)', decan: 'Samapti • Wholeness', img: 'RWS Tarot 21 World.jpg', upright: 'Completion, wholeness, earned mastery & opening horizons.', reversed: 'Unfinished loose ends, near-completion pause or closure delay.' }
      ];

      const decanOrder = [
        { rashi: 'Aries (Mesha)', lord: 'Mars' }, { rashi: 'Aries (Mesha)', lord: 'Sun' }, { rashi: 'Aries (Mesha)', lord: 'Jupiter' },
        { rashi: 'Taurus (Vrishabha)', lord: 'Mercury' }, { rashi: 'Taurus (Vrishabha)', lord: 'Moon' }, { rashi: 'Taurus (Vrishabha)', lord: 'Saturn' },
        { rashi: 'Gemini (Mithuna)', lord: 'Jupiter' }, { rashi: 'Gemini (Mithuna)', lord: 'Mars' }, { rashi: 'Gemini (Mithuna)', lord: 'Sun' },
        { rashi: 'Cancer (Karka)', lord: 'Venus' }, { rashi: 'Cancer (Karka)', lord: 'Mercury' }, { rashi: 'Cancer (Karka)', lord: 'Moon' },
        { rashi: 'Leo (Simha)', lord: 'Saturn' }, { rashi: 'Leo (Simha)', lord: 'Jupiter' }, { rashi: 'Leo (Simha)', lord: 'Mars' },
        { rashi: 'Virgo (Kanya)', lord: 'Sun' }, { rashi: 'Virgo (Kanya)', lord: 'Venus' }, { rashi: 'Virgo (Kanya)', lord: 'Mercury' },
        { rashi: 'Libra (Tula)', lord: 'Moon' }, { rashi: 'Libra (Tula)', lord: 'Saturn' }, { rashi: 'Libra (Tula)', lord: 'Jupiter' },
        { rashi: 'Scorpio (Vrishchika)', lord: 'Mars' }, { rashi: 'Scorpio (Vrishchika)', lord: 'Sun' }, { rashi: 'Scorpio (Vrishchika)', lord: 'Venus' },
        { rashi: 'Sagittarius (Dhanu)', lord: 'Mercury' }, { rashi: 'Sagittarius (Dhanu)', lord: 'Moon' }, { rashi: 'Sagittarius (Dhanu)', lord: 'Saturn' },
        { rashi: 'Capricorn (Makara)', lord: 'Jupiter' }, { rashi: 'Capricorn (Makara)', lord: 'Mars' }, { rashi: 'Capricorn (Makara)', lord: 'Sun' },
        { rashi: 'Aquarius (Kumbha)', lord: 'Venus' }, { rashi: 'Aquarius (Kumbha)', lord: 'Mercury' }, { rashi: 'Aquarius (Kumbha)', lord: 'Moon' },
        { rashi: 'Pisces (Meena)', lord: 'Saturn' }, { rashi: 'Pisces (Meena)', lord: 'Jupiter' }, { rashi: 'Pisces (Meena)', lord: 'Mars' }
      ];

      const suits = [
        { suit: 'Wands', rwsPrefix: 'Wands', element: 'Agni • Fire', baseGraha: 'Mars (Mangala)', decanStart: 0,
          ranks: [
            { code: '01', label: 'Ace', up: 'Spark of initiative, bold enterprise & raw creative fire.', rev: 'False start, scattered spark, low drive or hesitation.' },
            { code: '02', label: 'Two', up: 'Planning ahead, mapping territory & choosing direction.', rev: 'Indecision, fear of stepping out, narrow horizon.' },
            { code: '03', label: 'Three', up: 'Expanding reach, foresight, early traction & momentum.', rev: 'Shipping/plan delay, over-reaching or impatience.' },
            { code: '04', label: 'Four', up: 'Celebration, milestone stability, home & shared joy.', rev: 'Unsettled base, postponed gathering or domestic tension.' },
            { code: '05', label: 'Five', up: 'Lively debate, healthy rivalry & testing mettle.', rev: 'Friction easing, avoiding needed debate or inner clash.' },
            { code: '06', label: 'Six', up: 'Recognition, steady win, public encouragement & progress.', rev: 'Ego dip, delayed credit or seeking outside approval.' },
            { code: '07', label: 'Seven', up: 'Standing firm, defending standards & resilient grit.', rev: 'Feeling outnumbered, defensiveness or burnout.' },
            { code: '08', label: 'Eight', up: 'Swift movement, direct messages & rapid progress.', rev: 'Rushing, crossed wires, sudden slowdown or abrupt shift.' },
            { code: '09', label: 'Nine', up: 'Last-mile endurance, guarded wisdom & hard-won strength.', rev: 'Exhaustion, hyper-vigilance or stubbornness.' },
            { code: '10', label: 'Ten', up: 'Heavy responsibility, carrying a full load to completion.', rev: 'Overburdened, refusing help or time to set weight down.' },
            { code: '11', label: 'Page', up: 'Eager curiosity, bold idea & playful experimentation.', rev: 'Restless impulse, hasty words or unfinished spark.' },
            { code: '12', label: 'Knight', up: 'Charged action, adventurous pursuit & brisk pace.', rev: 'Recklessness, hot temper or erratic direction.' },
            { code: '13', label: 'Queen', up: 'Warm confidence, charisma, independence & generosity.', rev: 'Demanding spotlight, impatience or sharp pride.' },
            { code: '14', label: 'King', up: 'Visionary leadership, decisive command & bold mastery.', rev: 'Autocratic push, impatience or over-assertiveness.' }
          ]
        },
        { suit: 'Cups', rwsPrefix: 'Cups', element: 'Jala • Water', baseGraha: 'Moon / Venus', decanStart: 9,
          ranks: [
            { code: '01', label: 'Ace', up: 'Open heart, emotional renewal, compassion & intuition.', rev: 'Emotional block, guarded heart or quiet sadness.' },
            { code: '02', label: 'Two', up: 'Mutual respect, rapport, bond & heartfelt exchange.', rev: 'Misattunement, imbalance in giving/receiving or distance.' },
            { code: '03', label: 'Three', up: 'Friendship, community, celebration & shared warmth.', rev: 'Over-socializing, group tension or feeling left out.' },
            { code: '04', label: 'Four', up: 'Contemplation, apathy toward routine & looking inward.', rev: 'Restlessness lifting, noticing an overlooked offer.' },
            { code: '05', label: 'Five', up: 'Grief or regret over what spilled, while support remains.', rev: 'Acceptance, turning toward healing & moving forward.' },
            { code: '06', label: 'Six', up: 'Fond memories, nostalgia, innocence & simple kindness.', rev: 'Clinging to the past or idealizing old days.' },
            { code: '07', label: 'Seven', up: 'Many choices, imagination & sorting dream from reality.', rev: 'Illusion fading, grounded choice or decision clarity.' },
            { code: '08', label: 'Eight', up: 'Stepping away for deeper meaning & emotional truth.', rev: 'Drifting, fear of leaving or returning to test waters.' },
            { code: '09', label: 'Nine', up: 'Contentment, satisfaction, wish fulfilled & ease.', rev: 'Complacency, wanting more or surface comfort.' },
            { code: '10', label: 'Ten', up: 'Lasting harmony, family peace & shared fulfillment.', rev: 'Strained harmony, unmet ideal or household friction.' },
            { code: '11', label: 'Page', up: 'Tender intuition, poetic note & gentle openness.', rev: 'Moodiness, escapism or overly sensitive reaction.' },
            { code: '12', label: 'Knight', up: 'Idealism, romantic/creative pursuit & emotional grace.', rev: 'Unrealistic mood swings, over-promising or drift.' },
            { code: '13', label: 'Queen', up: 'Deep empathy, calm intuition & nurturing presence.', rev: 'Emotional overwhelm, porous boundaries or self-neglect.' },
            { code: '14', label: 'King', up: 'Emotional composure, wise counsel & steady kindness.', rev: 'Withdrawn feelings, hidden mood or emotional control.' }
          ]
        },
        { suit: 'Swords', rwsPrefix: 'Swords', element: 'Vayu • Air', baseGraha: 'Mercury / Saturn', decanStart: 18,
          ranks: [
            { code: '01', label: 'Ace', up: 'Sharp insight, breakthrough clarity, truth & decisive thought.', rev: 'Confusion, blunt words, clouded logic or mixed signals.' },
            { code: '02', label: 'Two', up: 'Standoff, deliberate pause & weighing two sides.', rev: 'Decision forced, truth surfacing or ending a stalemate.' },
            { code: '03', label: 'Three', up: 'Heartbreak, candid pain, sorrow & necessary release.', rev: 'Healing ache, forgiveness or processing lingering hurt.' },
            { code: '04', label: 'Four', up: 'Quiet recovery, mental rest, retreat & stillness.', rev: 'Restless mind, returning to activity or recovering pace.' },
            { code: '05', label: 'Five', up: 'Hollow contest, sharp friction & winning at a cost.', rev: 'Making peace, de-escalating or letting go of a dispute.' },
            { code: '06', label: 'Six', up: 'Moving from rough waters toward calmer shores & transition.', rev: 'Unresolved baggage slowing transition or reluctant move.' },
            { code: '07', label: 'Seven', up: 'Strategy, discretion, cleverness or guarded move.', rev: 'Coming clean, rethinking a shortcut or exposure.' },
            { code: '08', label: 'Eight', up: 'Feeling boxed in by thought loops or self-imposed limits.', rev: 'Stepping free from mental traps & seeing options.' },
            { code: '09', label: 'Nine', up: 'Worry, late-night overthinking & anxious strain.', rev: 'Easing worry, perspective returning & seeking support.' },
            { code: '10', label: 'Ten', up: 'Sharp ending, rock bottom before dawn & complete reset.', rev: 'Recovery beginning, surviving a tough chapter & renewal.' },
            { code: '11', label: 'Page', up: 'Alert mind, sharp questions, research & plain talk.', rev: 'Hasty critique, gossip, scattered notes or bluntness.' },
            { code: '12', label: 'Knight', up: 'Swift intellect, direct action & fast-moving focus.', rev: 'Impulsive speech, sharp haste or pushing too fast.' },
            { code: '13', label: 'Queen', up: 'Clear perception, candid boundaries & sharp discernment.', rev: 'Cold detachment, harsh critique or over-severity.' },
            { code: '14', label: 'King', up: 'Fair strategy, clear intellect, law & principled command.', rev: 'Severe judgment, coldness or rigid authority.' }
          ]
        },
        { suit: 'Pentacles', rwsPrefix: 'Pents', element: 'Prithvi • Earth', baseGraha: 'Saturn / Venus', decanStart: 27,
          ranks: [
            { code: '01', label: 'Ace', up: 'Tangible opportunity, seed of wealth, skill or health.', rev: 'Missed practical opening, slow start or budget caution.' },
            { code: '02', label: 'Two', up: 'Juggling priorities, adaptability & flexible balance.', rev: 'Over-stretched schedule, financial wobble or disarray.' },
            { code: '03', label: 'Three', up: 'Craftsmanship, teamwork, skill-building & quality work.', rev: 'Uncoordinated effort, cutting corners or uneven standards.' },
            { code: '04', label: 'Four', up: 'Saving, holding steady, security & conservation.', rev: 'Hoarding, gripping too tightly or fear of spending.' },
            { code: '05', label: 'Five', up: 'Financial or physical pinch, coldness & needing help.', rev: 'Recovery turning, finding support or easing hardship.' },
            { code: '06', label: 'Six', up: 'Generosity, fair share, support & balanced exchange.', rev: 'Unequal terms, strings attached or debt/charity tension.' },
            { code: '07', label: 'Seven', up: 'Patient cultivation, reviewing return & long-term view.', rev: 'Impatience with slow yield, re-evaluating effort.' },
            { code: '08', label: 'Eight', up: 'Diligent practice, honing craft, focus & steady output.', rev: 'Tedium, perfectionism or working without clear aim.' },
            { code: '09', label: 'Nine', up: 'Self-reliance, earned comfort, refined independence & grace.', rev: 'Over-dependence or spending beyond steady means.' },
            { code: '10', label: 'Ten', up: 'Lasting legacy, family wealth, stability & long-term roots.', rev: 'Legacy friction, family money dispute or shaky base.' },
            { code: '11', label: 'Page', up: 'Practical study, earnest apprentice & concrete first step.', rev: 'Lack of follow-through, daydreaming or loose details.' },
            { code: '12', label: 'Knight', up: 'Methodical drive, reliability & steady daily work.', rev: 'Slow slog, stubbornness or routine rut.' },
            { code: '13', label: 'Queen', up: 'Grounded warmth, practical care, home & resourcefulness.', rev: 'Self-neglect, worry over resources or over-caretaking.' },
            { code: '14', label: 'King', up: 'Stewardship, enduring wealth, mastery & sound judgment.', rev: 'Materialism, stubbornness or rigid control of assets.' }
          ]
        }
      ];

      const minorCards = [];
      suits.forEach(s => {
        s.ranks.forEach((rk, i) => {
          const dInfo = decanOrder[(s.decanStart + (i % 9)) % 36];
          minorCards.push({
            code: `${s.suit[0]}${rk.code}`,
            name: `${rk.label} of ${s.suit}`,
            arcana: s.suit,
            graha: `${s.baseGraha} • ${dInfo.lord}`,
            rashi: dInfo.rashi,
            hebrew: `${s.element} • Sephirah ${Math.min(10, (i % 10) + 1)}`,
            decan: `${dInfo.rashi} Decan (${dInfo.lord})`,
            img: `${s.rwsPrefix}${rk.code}.jpg`,
            upright: rk.up,
            reversed: rk.rev
          });
        });
      });

      return [...majorCards, ...minorCards];
    })();

    let activeTarotCodexFilter = 'ALL';

    /* ============================================================================
       ORIGINAL ORACLE DECKS (Angel Guidance & Energy Flow) + "MY DECKS" (user-built)
       All card titles, messages and artwork here are original to this app.
       ============================================================================ */
    const ORACLE_DECKS = {"angel": {"name": "Angel Guidance Oracle (Original Deck)", "tagline": "An original deck of 36 gentle angel-themed messages created for this app. Draw a card, reflect, and take the small suggested step.", "cards": [["Gentle Guidance", "Guidance", "You are not walking alone; small nudges are already pointing the way.", "Follow the next gentle nudge today."], ["Open Door", "Opportunity", "A way forward is opening; step toward it without needing every answer first.", "Say yes to one new opening."], ["Quiet Courage", "Courage", "Bravery can be soft. You are stronger than this moment feels.", "Take one small brave action."], ["Healing Light", "Healing", "Rest, kindness and patience are doing deep work in you right now.", "Give yourself a gentle hour of care."], ["Divine Timing", "Patience", "What is meant for you is arranging itself; the timing is wiser than the worry.", "Release the deadline you set in fear."], ["Trust the Pause", "Stillness", "A pause is not a stop. Clarity grows in the quiet.", "Wait a day before deciding."], ["Protection Near", "Safety", "You are held and sheltered; breathe and let your shoulders drop.", "Breathe slowly for one minute."], ["New Dawn", "Renewal", "A fresh chapter is starting, and you may begin again at any hour.", "Write down one fresh start."], ["Joyful Heart", "Joy", "Delight is a valid compass. Follow what lights you up.", "Do one thing purely for joy."], ["Forgiveness Flows", "Forgiveness", "Letting go of old hurt makes room for lightness, for them and for you.", "Forgive one small thing today."], ["Clear Message", "Communication", "Speak kindly and plainly; the right words are available to you.", "Send the honest, kind message."], ["Safe Passage", "Transition", "Whatever you are crossing, steady support walks beside you.", "Plan just the first step of the change."], ["Gratitude Wings", "Gratitude", "Noticing what is good lifts everything else with it.", "List three things you are thankful for."], ["Rest Now", "Rest", "You are allowed to stop. Renewal comes through rest, not only effort.", "Cancel one non-essential task."], ["Inner Voice", "Intuition", "The quiet knowing inside you is trustworthy; listen beneath the noise.", "Ask yourself and wait for the first answer."], ["Blessed Beginnings", "Beginnings", "Seeds planted now with care will grow in their own season.", "Start the thing, even imperfectly."], ["Release the Weight", "Release", "You can set down what is not yours to carry.", "Hand one worry over in writing."], ["Hope Returns", "Hope", "Light is returning to this situation; keep a window open.", "Reach out to someone encouraging."], ["Kind Words", "Kindness", "A gentle word, to yourself or another, changes the whole day.", "Offer a sincere compliment."], ["Steady Ground", "Stability", "Slow, steady steps are building something that lasts.", "Keep your routine today."], ["Bright Idea", "Inspiration", "A spark of insight is arriving; capture it before it fades.", "Jot down every idea without judging."], ["Heart Bridge", "Connection", "Love can reconnect what distance or silence has separated.", "Call or message someone you miss."], ["Calm Waters", "Peace", "Peace is available now, even while things are unfinished.", "Sit by water or imagine it for five minutes."], ["Small Miracle", "Wonder", "Look closely: small good surprises are already happening around you.", "Notice one unexpected good thing."], ["Walk Forward", "Movement", "Momentum builds as you move; you do not need the whole map.", "Take one physical step toward the goal."], ["Abundant Path", "Abundance", "Enough is already here, and more is on its way through steady effort.", "Share something you have plenty of."], ["Loving Boundaries", "Boundaries", "Saying no kindly protects your energy and your relationships.", "Decline one thing without over-explaining."], ["Gentle Humor", "Lightness", "Laughter loosens heavy thoughts and reminds you to breathe.", "Watch or read something funny."], ["Sacred Silence", "Silence", "Answers settle in stillness; let the noise fall away.", "Spend ten minutes without screens."], ["Family Peace", "Harmony", "Patience and listening soften tension at home.", "Listen fully to one family member."], ["Creative Spark", "Creativity", "Make something simply for the pleasure of making it.", "Spend twenty minutes creating."], ["Letting Go", "Surrender", "Holding on tightly blocks what wants to arrive; open your hands.", "Release one outcome you cannot control."], ["Faithful Friend", "Support", "Support is nearer than you think; allow yourself to receive it.", "Ask a friend for help."], ["Higher View", "Perspective", "Step back; from higher up, this challenge is smaller and workable.", "Write how this looks a year from now."], ["Daily Blessing", "Blessing", "Today holds a quiet gift. Meet it with an open heart.", "Begin the day with one kind intention."], ["Homecoming", "Belonging", "You belong here, exactly as you are.", "Do something that feels like home."]]}, "energy": {"name": "Energy Flow Oracle (Original Deck)", "tagline": "An original deck of 36 energy-themed messages created for this app, about momentum, balance, clearing and focus.", "cards": [["Rising Tide", "Momentum", "Your energy is building; ride it rather than push against it.", "Use today's surge on your top priority."], ["Grounded Roots", "Grounding", "Steady energy begins in your body and your base.", "Stand barefoot or walk outside."], ["Spark of Change", "Change", "A small shift can redirect the whole current.", "Change one habit for a week."], ["Still Point", "Stillness", "At the centre of activity there is a calm place; return to it.", "Breathe in and out ten times."], ["Flowing Current", "Flow", "Things move easily when you stop forcing the shape.", "Let one task unfold without a plan."], ["Clear Space", "Clearing", "Tidy surroundings make room for fresh energy.", "Clear one drawer or desktop."], ["Magnet of Attraction", "Attraction", "You draw in what matches your steady focus and feeling.", "Name what you want in one sentence."], ["Inner Fire", "Drive", "Passion is ready; give it a clear direction.", "Commit time to what excites you."], ["Soft Reset", "Reset", "Gentle restarts beat harsh pushes. Begin again kindly.", "Reset your day with a short walk."], ["Expanding Circle", "Growth", "Your reach is widening; welcome new people and ideas.", "Meet or learn from someone new."], ["Balanced Scales", "Balance", "Give and receive, work and rest in fair measure.", "Rebalance one overweighted area."], ["Quiet Power", "Strength", "You do not have to be loud to be influential.", "Act calmly and consistently."], ["Open Channel", "Receptivity", "Ideas and help can arrive once you stop blocking them.", "Ask a question, then listen."], ["Harvest Moment", "Reward", "Earlier effort is ready to be enjoyed; acknowledge it.", "Celebrate one completed effort."], ["Shifting Wind", "Transition", "Conditions are changing; adjust your sails rather than resist.", "Adapt a plan to the new reality."], ["Deep Well", "Depth", "Your reserves are greater than they seem; go inward to draw on them.", "Journal for ten minutes."], ["Bright Focus", "Focus", "Gathered attention is a powerful tool; aim it at one thing.", "Single-task for one hour."], ["Gentle Momentum", "Consistency", "Small repeated actions create steady forward movement.", "Do the small daily thing again."], ["Cleansing Rain", "Release", "Let tears, talk or movement wash away what is stale.", "Move your body to release tension."], ["Anchor Breath", "Calm", "Your breath is an anchor in any storm.", "Take three slow deep breaths."], ["Heart Resonance", "Compassion", "Warm, sincere feeling lifts both you and those near you.", "Do one caring act for someone."], ["Bold Signal", "Visibility", "Let your true message be seen; hiding dims your energy.", "Share your work or opinion."], ["Pause and Tune", "Awareness", "Check in with your body and mood before moving on.", "Scan from head to toe for one minute."], ["Sunrise Energy", "Optimism", "Fresh light favours new starts and hopeful plans.", "Plan tomorrow's first win tonight."], ["Shield of Calm", "Protection", "Calm is a boundary; you can stay steady around turbulence.", "Step away from one draining conversation."], ["Weaving Threads", "Connection", "Separate efforts are joining into a bigger pattern.", "Link two tasks or people together."], ["Release Valve", "Relief", "Pressure eases when you let some out; do not bottle it up.", "Talk or write out what is building."], ["Seed Intention", "Intention", "Clear intentions set the direction of your energy.", "Write one clear intention for the week."], ["Fuel Up", "Nourishment", "Body and mind need real fuel to sustain your pace.", "Eat, drink and sleep well today."], ["Spiral Growth", "Evolution", "Revisiting old themes now lets you handle them at a higher level.", "Revisit an old goal with fresh eyes."], ["Clear Signal", "Clarity", "Cut the noise; the true signal is simple.", "Remove one distraction."], ["Wild Joy", "Play", "Spontaneous play recharges you fast.", "Do something playful and unplanned."], ["Steady Pulse", "Rhythm", "A reliable rhythm sustains energy better than bursts.", "Set a regular schedule for one task."], ["Turning Point", "Decision", "You stand at a hinge; choose and let the energy follow.", "Make the pending decision today."], ["Radiant Boundary", "Self-respect", "Protecting your energy lets it shine more brightly.", "Protect one hour for yourself."], ["Full Circle", "Completion", "A cycle is closing; honour it and prepare for the next.", "Finish and let go of one open loop."]]}};

    function oracleEsc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function oracleRng(seed) {
      let a = seed | 0;
      return function () {
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function oracleCardArt(kind, idx, title) {
      const r = oracleRng(idx * 7919 + (kind === 'angel' ? 11 : kind === 'energy' ? 29 : 53));
      const base = kind === 'angel' ? 195 : kind === 'energy' ? 15 : 280;
      const h1 = (base + idx * 37) % 360, h2 = (h1 + 55) % 360;
      const c1 = `hsl(${h1},70%,22%)`, c2 = `hsl(${h2},75%,42%)`, glow = `hsl(${(h1 + 30) % 360},95%,78%)`;
      let art = '';
      for (let i = 0; i < 26; i++) {
        art += `<circle cx="${(r() * 300).toFixed(1)}" cy="${(r() * 330).toFixed(1)}" r="${(r() * 1.8 + 0.4).toFixed(1)}" fill="#fff" fill-opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`;
      }
      if (kind === 'angel') {
        const f = 4 + Math.floor(r() * 3);
        for (let i = 0; i < f; i++) {
          const dx = 50 + i * 22, top = 150 - i * 24, bot = 215 + i * 16;
          art += `<path d="M150 190 Q${150 - dx} ${top} ${150 - dx - 30} ${bot}" fill="none" stroke="${glow}" stroke-width="${(3.2 - i * 0.3).toFixed(1)}" stroke-linecap="round" stroke-opacity="0.9"/>`;
          art += `<path d="M150 190 Q${150 + dx} ${top} ${150 + dx + 30} ${bot}" fill="none" stroke="${glow}" stroke-width="${(3.2 - i * 0.3).toFixed(1)}" stroke-linecap="round" stroke-opacity="0.9"/>`;
        }
        art += `<circle cx="150" cy="190" r="30" fill="${glow}" fill-opacity="0.28"/><circle cx="150" cy="190" r="12" fill="#fff" fill-opacity="0.9"/><ellipse cx="150" cy="150" rx="26" ry="7" fill="none" stroke="#fde68a" stroke-width="3"/>`;
      } else if (kind === 'energy') {
        let pts = '';
        const turns = 3 + r() * 2;
        for (let t = 0; t <= 90; t++) {
          const a = t / 90 * turns * Math.PI * 2, rad = 6 + t * 1.5;
          pts += `${(150 + rad * Math.cos(a)).toFixed(1)},${(170 + rad * Math.sin(a)).toFixed(1)} `;
        }
        art += `<polyline points="${pts}" fill="none" stroke="${glow}" stroke-width="2.6" stroke-linecap="round" stroke-opacity="0.9"/>`;
        for (let i = 1; i <= 3; i++) art += `<circle cx="150" cy="170" r="${i * 38}" fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="1.2"/>`;
        for (let i = 0; i < 5; i++) {
          const a = r() * Math.PI * 2, rad = 40 + r() * 80;
          art += `<circle cx="${(150 + rad * Math.cos(a)).toFixed(1)}" cy="${(170 + rad * Math.sin(a)).toFixed(1)}" r="${(r() * 7 + 4).toFixed(1)}" fill="${glow}" fill-opacity="0.85"/>`;
        }
        art += `<circle cx="150" cy="170" r="9" fill="#fff"/>`;
      } else {
        const petals = 6 + Math.floor(r() * 7);
        for (let i = 0; i < petals; i++) {
          art += `<ellipse cx="150" cy="105" rx="13" ry="48" fill="${glow}" fill-opacity="0.35" stroke="#fff" stroke-opacity="0.5" transform="rotate(${(i * 360 / petals).toFixed(1)} 150 170)"/>`;
        }
        art += `<circle cx="150" cy="170" r="16" fill="#fff" fill-opacity="0.9"/>`;
      }
      const t = oracleEsc(title).toUpperCase();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" width="300" height="440">
        <defs><linearGradient id="g${idx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
        <rect width="300" height="440" rx="16" fill="url(#g${idx})"/>
        <rect x="8" y="8" width="284" height="424" rx="12" fill="none" stroke="#fde68a" stroke-opacity="0.8" stroke-width="2"/>
        ${art}
        <rect x="18" y="352" width="264" height="70" rx="10" fill="#0b0a14" fill-opacity="0.55"/>
        <text x="150" y="384" text-anchor="middle" fill="#fff7d6" font-family="Georgia,serif" font-size="${t.length > 20 ? 15 : 19}" font-weight="700">${t}</text>
        <text x="150" y="406" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10">${kind === 'angel' ? 'ANGEL GUIDANCE ORACLE' : kind === 'energy' ? 'ENERGY FLOW ORACLE' : 'MY DECK'}</text>
      </svg>`;
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    /* ---------- "My Decks" storage (user-created, stored in this browser) ---------- */
    function loadCustomDecks() {
      try {
        const d = JSON.parse(localStorage.getItem('astro_custom_decks_v1') || 'null');
        if (d && Array.isArray(d.decks)) return d;
      } catch (_) {}
      return { decks: [], active: null };
    }
    function saveCustomDecks(d) {
      try { localStorage.setItem('astro_custom_decks_v1', JSON.stringify(d)); return true; }
      catch (_) { showToast('Browser storage is full — use smaller or fewer photos.'); return false; }
    }
    function getOracleCards(key) {
      if (key === 'mydeck') {
        const s = loadCustomDecks();
        const deck = s.decks.find(x => x.id === s.active) || s.decks[0];
        return deck ? deck.cards.map((c, i) => ({ title: c.name, keyword: deck.name, message: c.meaning || '', action: '', img: c.img || '', _i: i })) : [];
      }
      return ORACLE_DECKS[key].cards.map((c, i) => ({ title: c[0], keyword: c[1], message: c[2], action: c[3], img: '', _i: i }));
    }

    /* ---------- Shared oracle spread renderer ---------- */
    const ORACLE_POSITIONS = {
      1: ['Message for Today'],
      3: ['Where You Are', 'What Helps', 'What Comes Next'],
      5: ['Focus', 'Challenge', 'Strength', 'Advice', 'Outcome']
    };
    function ensureOracleView(key) {
      const host = document.getElementById(`tarot-view-${key}`);
      if (!host || host.dataset.built) return;
      host.dataset.built = '1';
      if (key === 'mydeck') { buildMyDeckView(host); return; }
      const deck = ORACLE_DECKS[key];
      host.innerHTML = `
        <div class="p-4 rounded-2xl surface-pill mb-4">
          <h3 class="font-serif text-lg font-extrabold accent-text">${oracleEsc(deck.name)}</h3>
          <p class="text-xs muted-text mt-1">${oracleEsc(deck.tagline)}</p>
        </div>
        ${oracleControlsHTML(key)}
        <div id="oracle-grid-${key}" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"></div>
        <div id="oracle-synth-${key}" class="mt-6 p-5 rounded-3xl surface-pill text-xs sm:text-sm muted-text leading-relaxed">Tap a face-down card to reveal its message.</div>`;
      drawOracle(key, false);
    }
    function oracleControlsHTML(key) {
      return `
        <div class="flex flex-wrap items-end gap-3 mb-5">
          <div class="flex-1 min-w-[220px]">
            <label class="block text-[11px] font-bold muted-text mb-1">Your question or intention</label>
            <input type="text" id="oracle-q-${key}" placeholder="What do I most need to hear right now?" class="w-full px-4 py-2.5 rounded-2xl themed-input text-xs sm:text-sm" />
          </div>
          <div>
            <label class="block text-[11px] font-bold muted-text mb-1">Spread</label>
            <select id="oracle-count-${key}" onchange="drawOracle('${key}', true)" class="px-3.5 py-2.5 rounded-2xl themed-input text-xs sm:text-sm font-bold accent-text">
              <option value="1">1 card</option><option value="3" selected>3 cards</option><option value="5">5 cards</option>
            </select>
          </div>
          <button onclick="drawOracle('${key}', true)" class="py-2.5 px-4 rounded-2xl accent-gradient-bg text-white font-bold text-xs sm:text-sm shadow-md hover:brightness-110">✦ Shuffle & Draw</button>
          <button onclick="revealAllOracle('${key}')" class="py-2.5 px-3.5 rounded-2xl surface-pill font-bold text-xs accent-text">Reveal All</button>
        </div>`;
    }
    function drawOracle(key, shuffled) {
      const grid = document.getElementById(`oracle-grid-${key}`);
      if (!grid) return;
      const cards = getOracleCards(key);
      if (!cards.length) {
        grid.innerHTML = '<div class="p-5 rounded-2xl surface-pill text-sm muted-text">This deck has no cards yet — add some above.</div>';
        appState['oracle_' + key] = [];
        return;
      }
      const countEl = document.getElementById(`oracle-count-${key}`);
      const count = Math.min(parseInt(countEl?.value || '3', 10), cards.length);
      const pool = [...cards];
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const positions = ORACLE_POSITIONS[count] || ORACLE_POSITIONS[3];
      appState['oracle_' + key] = pool.slice(0, count).map((card, i) => ({ card, position: positions[i] || `Card ${i + 1}`, flipped: false }));
      renderOracleGrid(key);
      if (shuffled) showToast('Cards shuffled');
    }
    function renderOracleGrid(key) {
      const grid = document.getElementById(`oracle-grid-${key}`);
      const drawn = appState['oracle_' + key] || [];
      if (!grid) return;
      grid.innerHTML = drawn.map((it, i) => {
        const art = it.card.img || oracleCardArt(key === 'mydeck' ? 'custom' : key, it.card._i + 1, it.card.title);
        return `
          <div class="w-full max-w-[270px] flex flex-col items-center gap-2.5">
            <span class="text-[11px] font-mono font-bold px-3 py-1 rounded-full surface-pill accent-text">${oracleEsc(it.position)}</span>
            <div onclick="flipOracleCard('${key}', ${i})" class="tarot-perspective w-full h-[440px] cursor-pointer">
              <div id="oc-${key}-${i}" class="tarot-card-inner ${it.flipped ? 'is-flipped' : ''}">
                <div class="tarot-face tarot-back flex flex-col items-center justify-center p-3 text-center text-amber-200">
                  <div class="font-display text-4xl text-amber-300 mb-1">✦</div>
                  <div class="font-serif font-bold text-sm text-amber-100">Tap to Reveal</div>
                </div>
                <div class="tarot-face tarot-front p-3 flex flex-col gap-2">
                  <div class="rounded-xl overflow-hidden bg-black/20 flex items-center justify-center" style="height:200px">
                    <img src="${art}" alt="${oracleEsc(it.card.title)}" class="h-full w-auto max-w-full object-contain rounded-lg" />
                  </div>
                  <div class="text-center">
                    <div class="font-serif font-extrabold text-sm accent-text">${oracleEsc(it.card.title)}</div>
                    <div class="text-[10px] font-mono muted-text">${oracleEsc(it.card.keyword)}</div>
                  </div>
                  <div class="text-[11px] leading-snug muted-text overflow-y-auto flex-1">
                    ${oracleEsc(it.card.message)}
                    ${it.card.action ? `<div class="mt-1.5 font-semibold accent-text">✦ ${oracleEsc(it.card.action)}</div>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }).join('');
      updateOracleSynth(key);
    }
    function flipOracleCard(key, i) {
      const drawn = appState['oracle_' + key];
      if (!drawn || !drawn[i]) return;
      drawn[i].flipped = !drawn[i].flipped;
      document.getElementById(`oc-${key}-${i}`)?.classList.toggle('is-flipped', drawn[i].flipped);
      updateOracleSynth(key);
    }
    function revealAllOracle(key) {
      const drawn = appState['oracle_' + key] || [];
      drawn.forEach((it, i) => { it.flipped = true; document.getElementById(`oc-${key}-${i}`)?.classList.add('is-flipped'); });
      updateOracleSynth(key);
      if (drawn.length) playSacredOmTone(432);
    }
    function updateOracleSynth(key) {
      const box = document.getElementById(`oracle-synth-${key}`);
      if (!box) return;
      const shown = (appState['oracle_' + key] || []).filter(x => x.flipped);
      if (!shown.length) { box.textContent = 'Tap a face-down card to reveal its message.'; return; }
      const q = (document.getElementById(`oracle-q-${key}`)?.value || '').trim();
      box.innerHTML = (q ? `<div class="mb-2 font-bold accent-text">Question: "${oracleEsc(q)}"</div>` : '') +
        shown.map(s => `<div class="mb-1"><strong>${oracleEsc(s.position)}:</strong> <em>${oracleEsc(s.card.title)}</em>${s.card.message ? ' — ' + oracleEsc(s.card.message) : ''}${s.card.action ? ' <span class="accent-text">(' + oracleEsc(s.card.action) + ')</span>' : ''}</div>`).join('');
    }

    /* ---------- My Decks UI ---------- */
    function buildMyDeckView(host) {
      host.innerHTML = `
        <div class="p-4 rounded-2xl surface-pill mb-4">
          <h3 class="font-serif text-lg font-extrabold accent-text">My Decks — your own physical oracle &amp; tarot decks</h3>
          <p class="text-xs muted-text mt-1">Create a deck (for example the oracle decks you own), type each card's name and meaning, and optionally upload your own photo of the card. Everything stays in this browser on this device.</p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
          <div class="p-4 rounded-2xl surface-pill flex flex-col gap-2.5">
            <div class="text-[11px] font-bold muted-text">Choose deck</div>
            <div class="flex gap-2">
              <select id="mydeck-select" onchange="setActiveCustomDeck(this.value)" class="flex-1 px-3 py-2 rounded-xl themed-input text-xs font-bold"></select>
              <button onclick="deleteActiveCustomDeck()" class="px-3 py-2 rounded-xl surface-pill text-xs font-bold text-rose-600">Delete deck</button>
            </div>
            <div class="flex gap-2">
              <input id="mydeck-new-name" type="text" placeholder="New deck name" class="flex-1 px-3 py-2 rounded-xl themed-input text-xs" />
              <button onclick="createCustomDeck()" class="px-3 py-2 rounded-xl accent-gradient-bg text-white text-xs font-bold">+ Create</button>
            </div>
          </div>
          <div class="p-4 rounded-2xl surface-pill flex flex-col gap-2">
            <div class="text-[11px] font-bold muted-text">Add a card to the chosen deck</div>
            <input id="mydeck-card-name" type="text" placeholder="Card name" class="px-3 py-2 rounded-xl themed-input text-xs" />
            <textarea id="mydeck-card-meaning" rows="2" placeholder="Meaning / message (your own words)" class="px-3 py-2 rounded-xl themed-input text-xs"></textarea>
            <div class="flex gap-2 items-center">
              <input id="mydeck-card-img" type="file" accept="image/*" class="text-[11px] flex-1" />
              <button onclick="addCustomCard()" class="px-3 py-2 rounded-xl accent-gradient-bg text-white text-xs font-bold">+ Add card</button>
            </div>
          </div>
        </div>
        <div id="mydeck-list" class="mb-5 flex flex-wrap gap-2 text-xs"></div>
        ${oracleControlsHTML('mydeck')}
        <div id="oracle-grid-mydeck" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"></div>
        <div id="oracle-synth-mydeck" class="mt-6 p-5 rounded-3xl surface-pill text-xs sm:text-sm muted-text leading-relaxed">Tap a face-down card to reveal its message.</div>`;
      refreshMyDeckUI();
    }
    function refreshMyDeckUI() {
      const s = loadCustomDecks();
      const sel = document.getElementById('mydeck-select');
      if (!sel) return;
      if (!s.decks.length) {
        sel.innerHTML = '<option value="">— no decks yet —</option>';
      } else {
        if (!s.decks.some(d => d.id === s.active)) s.active = s.decks[0].id;
        sel.innerHTML = s.decks.map(d => `<option value="${oracleEsc(d.id)}" ${d.id === s.active ? 'selected' : ''}>${oracleEsc(d.name)} (${d.cards.length})</option>`).join('');
      }
      const deck = s.decks.find(d => d.id === s.active);
      document.getElementById('mydeck-list').innerHTML = deck && deck.cards.length
        ? deck.cards.map((c, i) => `<span class="surface-pill rounded-full px-3 py-1.5 flex items-center gap-2">${c.img ? '🖼️' : '🃏'} ${oracleEsc(c.name)} <button onclick="deleteCustomCard(${i})" class="text-rose-600 font-bold" title="Remove">✕</button></span>`).join('')
        : '<span class="muted-text">No cards in this deck yet.</span>';
      drawOracle('mydeck', false);
    }
    function createCustomDeck() {
      const inp = document.getElementById('mydeck-new-name');
      const name = (inp.value || '').trim();
      if (!name) { showToast('Enter a deck name first'); return; }
      const s = loadCustomDecks();
      const id = 'd' + Date.now().toString(36);
      s.decks.push({ id, name, cards: [] }); s.active = id;
      if (saveCustomDecks(s)) { inp.value = ''; refreshMyDeckUI(); showToast('Deck created'); }
    }
    function setActiveCustomDeck(id) { const s = loadCustomDecks(); s.active = id; saveCustomDecks(s); refreshMyDeckUI(); }
    function deleteActiveCustomDeck() {
      const s = loadCustomDecks();
      const deck = s.decks.find(d => d.id === s.active);
      if (!deck) return;
      if (!confirm(`Delete deck "${deck.name}" and all its cards?`)) return;
      s.decks = s.decks.filter(d => d.id !== deck.id); s.active = s.decks[0]?.id || null;
      saveCustomDecks(s); refreshMyDeckUI();
    }
    function deleteCustomCard(i) {
      const s = loadCustomDecks();
      const deck = s.decks.find(d => d.id === s.active);
      if (!deck) return;
      deck.cards.splice(i, 1); saveCustomDecks(s); refreshMyDeckUI();
    }
    function resizeImageToDataUrl(file, maxW = 300) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const img = new Image();
          img.onerror = reject;
          img.onload = () => {
            const scale = Math.min(1, maxW / img.width);
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/jpeg', 0.8));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }
    async function addCustomCard() {
      const s = loadCustomDecks();
      const deck = s.decks.find(d => d.id === s.active);
      if (!deck) { showToast('Create or choose a deck first'); return; }
      const name = (document.getElementById('mydeck-card-name').value || '').trim();
      if (!name) { showToast('Enter a card name'); return; }
      const meaning = (document.getElementById('mydeck-card-meaning').value || '').trim();
      const file = document.getElementById('mydeck-card-img').files?.[0];
      let img = '';
      if (file) { try { img = await resizeImageToDataUrl(file); } catch (_) { showToast('Could not read that image'); return; } }
      deck.cards.push({ name, meaning, img });
      if (saveCustomDecks(s)) {
        document.getElementById('mydeck-card-name').value = '';
        document.getElementById('mydeck-card-meaning').value = '';
        document.getElementById('mydeck-card-img').value = '';
        refreshMyDeckUI(); showToast('Card added');
      }
    }

    /* ---------- Tarot sub-tab switcher (now includes oracle decks) ---------- */
    function setTarotSubTab(tab) {
      const keys = ['oracle', 'encyclopedia', 'literature', 'angel', 'energy', 'mydeck'];
      keys.forEach(k => {
        const v = document.getElementById(`tarot-view-${k}`);
        const b = document.getElementById(`tarot-tab-${k}`);
        if (v) { v.classList.toggle('hidden', k !== tab); v.classList.toggle('flex', k === tab && k !== 'oracle'); v.classList.toggle('flex-col', k === tab && k !== 'oracle'); }
        if (b) b.className = k === tab
          ? 'px-4 py-2 rounded-full text-xs font-bold accent-gradient-bg text-white shadow-sm transition'
          : 'px-4 py-2 rounded-full text-xs font-bold surface-pill opacity-85 hover:opacity-100 transition';
      });
      if (tab === 'encyclopedia') renderTarotCodexGrid();
      if (['angel', 'energy', 'mydeck'].includes(tab)) ensureOracleView(tab);
    }

    function filterTarotCodex(filterKey) {
      activeTarotCodexFilter = filterKey;
      document.querySelectorAll('.codex-filter-btn').forEach(btn => {
        const active = btn.getAttribute('data-codex-filter') === filterKey;
        btn.className = active
          ? 'codex-filter-btn px-3 py-1.5 rounded-full font-bold accent-gradient-bg text-white'
          : 'codex-filter-btn px-3 py-1.5 rounded-full font-bold surface-pill';
      });
      renderTarotCodexGrid();
    }

    function renderTarotCodexGrid() {
      const grid = document.getElementById('tarot-codex-grid');
      if (!grid) return;
      const q = (document.getElementById('tarot-codex-search')?.value || '').toLowerCase().trim();
      const filtered = FULL_78_TAROT_DECK.filter(c => {
        const matchSuit = activeTarotCodexFilter === 'ALL' || c.arcana === activeTarotCodexFilter;
        const matchQuery = !q || [c.name, c.arcana, c.graha, c.rashi, c.hebrew, c.decan, c.upright].some(v => v.toLowerCase().includes(q));
        return matchSuit && matchQuery;
      });

      grid.innerHTML = filtered.slice(0, 78).map(c => {
        const inlinePlate = createInlineTarotPlateDataUrl(c, false);
        const imgUrl = getTarotPlateUrl(c.img, c, false);
        return `
          <article class="p-3.5 rounded-2xl surface-pill flex flex-col gap-2.5 tilt-card">
            <div class="w-full h-52 rounded-xl overflow-hidden bg-black/25 flex items-center justify-center p-1.5">
              <img src="${imgUrl}" data-tarot-file="${c.img}" onload="this.dataset.tarotOk=1" onerror="handleTarotImgError(this, '${c.img}', '${encodeURIComponent(inlinePlate)}');" alt="${c.name}" loading="lazy" referrerpolicy="no-referrer" class="h-full w-auto max-w-full object-contain rounded-lg" />
            </div>
            <div class="flex flex-col gap-1">
              <div class="flex items-center justify-between gap-2 text-[10px] font-mono font-bold accent-text">
                <span>${c.arcana}</span>
                <span class="truncate">${c.decan}</span>
              </div>
              <h4 class="font-serif font-bold text-sm leading-snug">${c.name}</h4>
              <div class="text-[10px] font-mono muted-text truncate">${c.graha} • ${c.rashi}</div>
              <p class="text-[11px] muted-text mt-0.5 leading-snug">${c.upright}</p>
            </div>
          </article>
        `;
      }).join('');
    }

    function drawTarotSpread(shouldShuffle = true) {
      const grid = document.getElementById('tarot-cards-grid');
      if (!grid) return;
      const count = parseInt(document.getElementById('tarot-spread-select')?.value || '3', 10);
      const positions = TAROT_SPREAD_LABELS[count] || TAROT_SPREAD_LABELS[3];

      const pool = [...FULL_78_TAROT_DECK];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }

      appState.tarotDrawn = positions.map((pos, idx) => ({
        position: pos,
        card: pool[idx % pool.length],
        reversed: shouldShuffle ? (Math.random() < 0.25) : false,
        flipped: !shouldShuffle && idx === 0
      }));

      const colsClass = count === 1
        ? 'grid-cols-1 max-w-sm'
        : (count === 5 || count === 10 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3');
      grid.className = `grid ${colsClass} gap-6 justify-items-center w-full`;

      grid.innerHTML = appState.tarotDrawn.map((item, idx) => {
        const inlinePlate = createInlineTarotPlateDataUrl(item.card, item.reversed);
        const imgUrl = getTarotPlateUrl(item.card.img, item.card, item.reversed);
        return `
          <div class="w-full max-w-[270px] flex flex-col items-center gap-2.5">
            <span class="text-[11px] font-mono font-bold px-3 py-1 rounded-full surface-pill accent-text">${item.position}</span>
            <div onclick="flipTarotCard(${idx})" class="tarot-perspective w-full h-[410px] cursor-pointer">
              <div id="tarot-card-inner-${idx}" class="tarot-card-inner ${item.flipped ? 'is-flipped' : ''}">
                <div class="tarot-face tarot-back flex flex-col items-center justify-center p-3 text-center text-amber-200 relative">
                  <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Waite%E2%80%93Smith_Tarot_Roses_and_Lilies_cropped.jpg?width=420"
                    onerror="this.style.display='none';"
                    alt="Rider-Waite-Smith 1909 Roses and Lilies Card Back"
                    loading="lazy" referrerpolicy="no-referrer"
                    class="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none" />
                  <div class="relative z-10 bg-slate-950/75 backdrop-blur-sm border border-amber-400/50 rounded-2xl px-4 py-3 shadow-lg">
                    <div class="font-display text-2xl text-amber-300 mb-1">✦</div>
                    <div class="font-serif font-bold text-sm tracking-wide text-amber-100">Tap to Reveal</div>
                    <div class="text-[10px] text-amber-200/90 mt-0.5">${item.position}</div>
                  </div>
                </div>
                <div class="tarot-face tarot-front p-3.5 flex flex-col justify-between">
                  <div class="flex items-center justify-between text-[10px] font-mono font-bold">
                    <span class="accent-text">${item.card.graha}</span>
                    <span class="px-2 py-0.5 rounded-full ${item.reversed ? 'bg-rose-500/20 text-rose-600 dark:text-rose-300' : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'}">
                      ${item.reversed ? 'Reversed ↻' : 'Upright ↑'}
                    </span>
                  </div>
                  <div class="flex-1 my-2 rounded-xl overflow-hidden bg-black/20 flex items-center justify-center p-1">
                    <img src="${imgUrl}" data-tarot-file="${item.card.img}" onload="this.dataset.tarotOk=1" onerror="handleTarotImgError(this, '${item.card.img}', '${encodeURIComponent(inlinePlate)}');" alt="${item.card.name}" loading="lazy" referrerpolicy="no-referrer"
                      class="max-h-full w-auto object-contain rounded-lg transition-transform duration-300 ${item.reversed ? 'rotate-180' : ''}" />
                  </div>
                  <div class="text-center">
                    <div class="font-serif font-extrabold text-sm accent-text">${item.card.name}</div>
                    <div class="text-[10px] font-mono muted-text">${item.card.hebrew} • ${item.card.decan}</div>
                    <p class="text-[11px] muted-text mt-1 line-clamp-2">${item.reversed ? item.card.reversed : item.card.upright}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      updateTarotSynthesis();
      if (shouldShuffle) showToast(`Shuffled 78-Card Deck • ${count}-Card Spread`);
    }

    /* ============================================================================
       3. DRIK SIDDHANTA / JEAN MEEUS ASTRONOMICAL EPHEMERIS & VARGAS
       ============================================================================ */
    const toRad = (deg) => (deg * Math.PI) / 180;
    const toDeg = (rad) => (rad * 180) / Math.PI;
    const norm360 = (deg) => ((deg % 360) + 360) % 360;

    function computeJulianDayUTC(year, month, day, hour, minute, second, tzOffsetHours) {
      const utDecimal = hour + minute / 60 + second / 3600 - tzOffsetHours;
      let y = year, m = month;
      if (m <= 2) { y -= 1; m += 12; }
      const A = Math.floor(y / 100);
      const B = 2 - A + Math.floor(A / 4);
      return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + utDecimal / 24 + B - 1524.5;
    }

    function computePlanetaryLongitudes(jd, latDeg, lonDeg, ayanamsaType = 'lahiri', nodeType = 'mean') {
      const T = (jd - 2451545.0) / 36525.0;
      const T2 = T * T, T3 = T2 * T;
      const baseLahiri = 23.857092 + (50.290966 * T * 100 + 1.11161 * T2) / 3600;
      const ayanamsaOffsets = { lahiri: 0, raman: -1.445, kp: -0.105, yukteshwar: -1.615, fagan: 0.875 };
      const ayanamsa = baseLahiri + (ayanamsaOffsets[ayanamsaType] || 0);

      const eps = 23.43929111 - (46.8150 * T + 0.00059 * T2 - 0.001813 * T3) / 3600;
      const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T2 - T3 / 38710000);
      const ramc = norm360(gmst + lonDeg);

      const ramcRad = toRad(ramc), epsRad = toRad(eps), latRad = toRad(latDeg);
      const ascTrop = norm360(toDeg(Math.atan2(Math.cos(ramcRad), -(Math.sin(ramcRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad)))));
      const mcTrop = norm360(toDeg(Math.atan2(Math.sin(ramcRad), Math.cos(ramcRad) * Math.cos(epsRad))));

      const M_sun = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T2);
      const L0_sun = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T2);
      const C_sun = (1.914602 - 0.004817 * T - 0.000014 * T2) * Math.sin(toRad(M_sun))
                  + (0.019993 - 0.000101 * T) * Math.sin(toRad(2 * M_sun))
                  + 0.000289 * Math.sin(toRad(3 * M_sun));
      const omega = norm360(125.04 - 1934.136 * T);
      const sunTrop = norm360(L0_sun + C_sun - 0.00569 - 0.00478 * Math.sin(toRad(omega)));

      const L_moon = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T2);
      const D_moon = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T2);
      const M_moon = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T2);
      const F_moon = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T2);
      const moonCorr = 6.288774 * Math.sin(toRad(M_moon))
                     + 1.274027 * Math.sin(toRad(2 * D_moon - M_moon))
                     + 0.658314 * Math.sin(toRad(2 * D_moon))
                     + 0.213618 * Math.sin(toRad(2 * M_moon))
                     - 0.185116 * Math.sin(toRad(M_sun))
                     - 0.114332 * Math.sin(toRad(2 * F_moon))
                     + 0.058793 * Math.sin(toRad(2 * D_moon - 2 * M_moon))
                     + 0.057066 * Math.sin(toRad(2 * D_moon - M_sun - M_moon))
                     + 0.053322 * Math.sin(toRad(2 * D_moon + M_moon))
                     + 0.045758 * Math.sin(toRad(2 * D_moon - M_sun));
      const moonTrop = norm360(L_moon + moonCorr);

      const earthR = 1.00014 - 0.01671 * Math.cos(toRad(M_sun)) - 0.00014 * Math.cos(toRad(2 * M_sun));
      const earthL = norm360(sunTrop + 180);
      const ex = earthR * Math.cos(toRad(earthL));
      const ey = earthR * Math.sin(toRad(earthL));

      const helioGeocentric = (L0, L1, a, e, M0, M1, extraPert = 0) => {
        const M = norm360(M0 + M1 * T);
        const Mr = toRad(M);
        let E = Mr + e * Math.sin(Mr) * (1 + e * Math.cos(Mr));
        for (let k = 0; k < 4; k++) E = E - (E - e * Math.sin(E) - Mr) / (1 - e * Math.cos(E));
        const v = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
        const r = a * (1 - e * Math.cos(E));
        const lonH = norm360(L0 + L1 * T + (toDeg(v) - M) + extraPert);
        const gx = r * Math.cos(toRad(lonH)) - ex;
        const gy = r * Math.sin(toRad(lonH)) - ey;
        return norm360(toDeg(Math.atan2(gy, gx)));
      };

      const mercTrop = helioGeocentric(252.250906, 149474.0722491, 0.38709893, 0.20563069, 174.7948, 149472.5153);
      const venTrop  = helioGeocentric(181.979801, 58519.2130302,  0.72333199, 0.00677323, 50.4161,  58517.8039);
      const marsTrop = helioGeocentric(355.433000, 19141.6964471,  1.52366231, 0.09341233, 19.3730,  19139.8585);
      const jupPert  = -0.332 * Math.sin(toRad(2 * (34.35 + 3034.9 * T) - 5 * (50.08 + 1222.1 * T) + 67.6));
      const satPert  =  0.812 * Math.sin(toRad(2 * (34.35 + 3034.9 * T) - 5 * (50.08 + 1222.1 * T) + 67.6));
      const jupTrop  = helioGeocentric(34.351519,  3036.3027748,   5.20336301, 0.04839266, 20.0202,  3034.6962, jupPert);
      const satTrop  = helioGeocentric(50.077444,  1223.5110686,   9.53707032, 0.05415060, 317.0207, 1222.1138, satPert);

      const trueNodeShift = nodeType === 'true' ? (-1.4979 * Math.sin(toRad(2 * D_moon - 2 * F_moon)) - 0.1500 * Math.sin(toRad(M_sun))) : 0;
      const rahuTrop = norm360(omega + trueNodeShift);
      const ketuTrop = norm360(rahuTrop + 180);

      const tropical = {
        Ascendant: ascTrop, MC: mcTrop, Sun: sunTrop, Moon: moonTrop,
        Mars: marsTrop, Mercury: mercTrop, Jupiter: jupTrop, Venus: venTrop,
        Saturn: satTrop, Rahu: rahuTrop, Ketu: ketuTrop
      };
      const sidereal = {};
      Object.keys(tropical).forEach(k => sidereal[k] = norm360(tropical[k] - ayanamsa));
      return { ayanamsa, ramc, eps, tropical, sidereal };
    }

    function getVargaRashi(sidLon, varga, ascLon, moonLon, sunLon) {
      const r = Math.floor(sidLon / 30);
      const deg = sidLon % 30;
      const isEven = (r % 2) === 1;
      const mod12 = (n) => ((n % 12) + 12) % 12;

      switch (varga) {
        case 'D1': return r;
        case 'CHANDRA': return mod12(r - Math.floor(moonLon / 30) + Math.floor(ascLon / 30));
        case 'SURYA': return mod12(r - Math.floor(sunLon / 30) + Math.floor(ascLon / 30));
        case 'CHALIT': {
          const diff = norm360(sidLon - ascLon);
          const houseOffset = Math.floor(norm360(diff + 15) / 30);
          return mod12(Math.floor(ascLon / 30) + houseOffset);
        }
        case 'D2': return (!isEven ? (deg < 15 ? 4 : 3) : (deg < 15 ? 3 : 4));
        case 'D3': return mod12(r + Math.floor(deg / 10) * 4);
        case 'D4': return mod12(r + Math.floor(deg / 7.5) * 3);
        case 'D7': { const p = Math.floor(deg / (30 / 7)); return mod12((!isEven ? r : r + 6) + p); }
        case 'D9': {
          const p = Math.floor(deg / (30 / 9));
          const start = [0, 9, 6, 3][r % 4];
          return mod12(start + p);
        }
        case 'D10': { const p = Math.floor(deg / 3); return mod12((!isEven ? r : r + 8) + p); }
        case 'D12': return mod12(r + Math.floor(deg / 2.5));
        case 'D16': { const p = Math.floor(deg / (30 / 16)); return mod12([0, 4, 8][r % 3] + p); }
        case 'D20': { const p = Math.floor(deg / 1.5); return mod12([0, 8, 4][r % 3] + p); }
        case 'D24': { const p = Math.floor(deg / 1.25); return mod12((!isEven ? 4 : 3) + p); }
        case 'D27': { const p = Math.floor(deg / (30 / 27)); return mod12([0, 3, 6, 9][r % 4] + p); }
        case 'D30': {
          if (!isEven) return deg < 5 ? 0 : deg < 10 ? 10 : deg < 18 ? 8 : deg < 25 ? 2 : 6;
          return deg < 5 ? 1 : deg < 12 ? 5 : deg < 20 ? 11 : deg < 25 ? 9 : 7;
        }
        case 'D40': { const p = Math.floor(deg / 0.75); return mod12((!isEven ? 0 : 6) + p); }
        case 'D45': { const p = Math.floor(deg / (30 / 45)); return mod12([0, 4, 8][r % 3] + p); }
        case 'D60': return mod12(r * 2 + Math.floor(deg * 2));
        default: return r;
      }
    }

    function formatDMS(degInSign) {
      const d = Math.floor(degInSign);
      const mF = (degInSign - d) * 60;
      const m = Math.floor(mF);
      const s = Math.floor((mF - m) * 60);
      return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'${String(s).padStart(2, '0')}"`;
    }

    function formatDM(degInSign) {
      const d = Math.floor(degInSign);
      const m = Math.floor((degInSign - d) * 60);
      return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}'`;
    }

    function getBaladiAvastha(degInSign, isEvenSign) {
      const part = Math.floor(degInSign / 6);
      const oddSeq = ['Bala (Infant)', 'Kumara (Youth)', 'Yuva (Prime 100%)', 'Vriddha (Old)', 'Mrita (Dormant)'];
      const evenSeq = ['Mrita (Dormant)', 'Vriddha (Old)', 'Yuva (Prime 100%)', 'Kumara (Youth)', 'Bala (Infant)'];
      return isEvenSign ? evenSeq[part] : oddSeq[part];
    }

    /* ============================================================================
       4. MASTER KUNDALI CALCULATION & TABLE RENDERING
       ============================================================================ */
    function calculateKundali() {
      const name = document.getElementById('input-name').value.trim() || 'Jataka';
      const dob = document.getElementById('input-dob').value;
      const tob = document.getElementById('input-tob').value;
      const lat = parseFloat(document.getElementById('input-lat').value);
      const lon = parseFloat(document.getElementById('input-lon').value);
      const tz = parseFloat(document.getElementById('input-tz').value);
      const ayanamsaType = document.getElementById('input-ayanamsa').value;
      const nodeType = document.getElementById('input-node-type').value;
      const cityName = document.getElementById('city-search-input').value.trim() || `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;

      const [year, month, day] = dob.split('-').map(Number);
      const tParts = tob.split(':').map(Number);
      const hr = tParts[0] || 0, min = tParts[1] || 0, sec = tParts[2] || 0;

      const jd = computeJulianDayUTC(year, month, day, hr, min, sec, tz);
      const utcMillis = (jd - 2440587.5) * 86400000;
      const birthUtcDate = new Date(utcMillis);

      const resNow = computePlanetaryLongitudes(jd, lat, lon, ayanamsaType, nodeType);
      const resNext = computePlanetaryLongitudes(jd + 0.04, lat, lon, ayanamsaType, nodeType);

      const order = ['Ascendant', 'Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
      const ascRashi = Math.floor(resNow.sidereal.Ascendant / 30);
      const sunLon = resNow.sidereal.Sun;
      const grahaList = [];

      order.forEach(planet => {
        const sLon = resNow.sidereal[planet];
        const tLon = resNow.tropical[planet];
        const rashiIdx = Math.floor(sLon / 30);
        const d9Rashi = getVargaRashi(sLon, 'D9');
        const d60Rashi = getVargaRashi(sLon, 'D60');
        const isVargottama = (rashiIdx === d9Rashi);
        const degInSign = sLon % 30;
        const nakSpan = 360 / 27;
        const nakIdx = Math.floor(sLon / nakSpan);
        const pada = Math.floor((sLon % nakSpan) / (nakSpan / 4)) + 1;
        const houseNum = ((rashiIdx - ascRashi + 12) % 12) + 1;

        const d60Part = Math.floor(degInSign * 2);
        const d60DeityIdx = RASHIS[rashiIdx].even ? (59 - d60Part) : d60Part;
        const d60Deity = SHASHTIAMSA_DEITIES[d60DeityIdx];

        let isRetro = false;
        let speedDegPerDay = 0;
        if (planet === 'Rahu' || planet === 'Ketu') {
          isRetro = true;
          speedDegPerDay = -0.05295;
        } else if (!['Ascendant', 'Sun', 'Moon'].includes(planet)) {
          let diff = resNext.sidereal[planet] - sLon;
          if (diff < -180) diff += 360;
          if (diff > 180) diff -= 360;
          speedDegPerDay = diff / 0.04;
          isRetro = diff < 0;
        } else if (planet === 'Sun') {
          speedDegPerDay = 0.9856;
        } else if (planet === 'Moon') {
          speedDegPerDay = 13.176;
        }

        const orb = GRAHA_META[planet].combustOrb;
        let sunDist = Math.abs(sLon - sunLon);
        if (sunDist > 180) sunDist = 360 - sunDist;
        const isCombust = orb > 0 && sunDist <= orb;

        let dignity = { label: 'Sama (Neutral)', badge: 'surface-pill muted-text', code: '' };
        if (planet === 'Ascendant') dignity = { label: 'Udaya Lagna', badge: 'accent-soft-bg accent-text font-bold', code: '' };
        else {
          const rule = DIGNITY_TABLE[planet];
          if (rashiIdx === rule.exalt) dignity = { label: 'Exalted (Uchcha)', badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30', code: '↑' };
          else if (rashiIdx === rule.debil) dignity = { label: 'Debilitated (Neecha)', badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30', code: '↓' };
          else if (rashiIdx === rule.moola && degInSign <= 20) dignity = { label: 'Moolatrikona', badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30', code: 'M' };
          else if (rule.own.includes(rashiIdx)) dignity = { label: 'Swakshetra (Own)', badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30', code: 'S' };
          else if (rule.friends.includes(rashiIdx)) dignity = { label: 'Mitra (Friend)', badge: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300', code: '' };
          else if (rule.enemies.includes(rashiIdx)) dignity = { label: 'Shatru (Enemy)', badge: 'bg-orange-500/15 text-orange-700 dark:text-orange-300', code: '' };
        }

        grahaList.push({
          planet, siderealLon: sLon, tropicalLon: tLon, rashiIdx, d9Rashi, d60Rashi, d60Deity,
          isVargottama, rashi: RASHIS[rashiIdx], degInSign, dms: formatDMS(degInSign), dm: formatDM(degInSign),
          nakshatra: NAKSHATRAS[nakIdx], nakIdx, pada, houseNum,
          isRetro, isCombust, speedDegPerDay,
          avastha: getBaladiAvastha(degInSign, RASHIS[rashiIdx].even),
          dignity
        });
      });

      appState.chartData = {
        name, dob, tob, lat, lon, tz, cityName, birthUtcDate, jd,
        ayanamsa: resNow.ayanamsa, ramc: resNow.ramc, eps: resNow.eps,
        sidereal: resNow.sidereal, tropical: resNow.tropical, grahas: grahaList
      };

      updateSidebarSummary();
      renderGrahaTable();
      renderPanchadhaMaitri();
      renderCharts();
      computeAllDashas();
      computeShadbalaAndAshtakavarga();
      evaluateYogasAndRemedies();
      updateHoraModule();
      updateGocharaModule();
      renderPdfKundaliSections();
      populatePrintHeader();
      if (typeof syncNumerologyFromActiveChart === 'function') syncNumerologyFromActiveChart();
      showToast(`Drik Kundali cast for ${name}`);
    }

    function updateSidebarSummary() {
      const d = appState.chartData;
      const asc = d.grahas.find(g => g.planet === 'Ascendant');
      const moon = d.grahas.find(g => g.planet === 'Moon');
      const metaPill = document.getElementById('astronomical-meta-pill');

      document.getElementById('sidebar-native-name').textContent = d.name;
      document.getElementById('sidebar-native-meta').innerHTML = `${d.dob} • ${d.tob} (UTC${d.tz >= 0 ? '+' : ''}${d.tz})<br/>${d.cityName}`;
      document.getElementById('sidebar-lagna').textContent = `${translateRashiName(asc.rashiIdx)} ${asc.dm}`;
      document.getElementById('sidebar-rashi').textContent = `${translateRashiName(moon.rashiIdx)} ${moon.dm}`;
      document.getElementById('sidebar-nakshatra').textContent = `${moon.nakshatra.name} (P${moon.pada})`;

      const [y, m, day] = d.dob.split('-').map(Number);
      const reduce9 = (n) => { while (n > 9) n = String(n).split('').reduce((a, b) => a + Number(b), 0); return n; };
      const mulank = reduce9(day);
      const bhagyank = reduce9(`${y}${m}${day}`.split('').reduce((a, b) => a + Number(b), 0));
      document.getElementById('sidebar-numerology').textContent = `${mulank} / ${bhagyank}`;
      if (typeof calculateVedicNumerology === 'function') calculateVedicNumerology();

      const lstH = Math.floor(d.ramc / 15);
      const lstM = Math.floor(((d.ramc / 15) - lstH) * 60);
      if (metaPill) {
        metaPill.textContent = `Ayanamsa: ${formatDMS(d.ayanamsa)} • LST: ${String(lstH).padStart(2, '0')}h ${String(lstM).padStart(2, '0')}m • Moon: ${moon.nakshatra.name} P${moon.pada}`;
      }
    }

    function renderGrahaTable() {
      const tbody = document.getElementById('graha-table-body');
      tbody.innerHTML = appState.chartData.grahas.map(g => {
        const meta = GRAHA_META[g.planet];
        const pLabel = translateGrahaFull(g.planet);
        const rLabel = `${g.rashi.symbol} ${translateRashiName(g.rashiIdx)}`;
        const nLabel = appState.bilingual ? `${g.nakshatra.name} (${g.nakshatra.hi})` : g.nakshatra.name;

        return `
          <tr
            onmouseenter="showPlanetaryHoverPopup(event, 'Click here to get ${g.planet} details')"
            onmousemove="movePlanetaryHoverPopup(event)"
            onmouseleave="hidePlanetaryHoverPopup()"
            onclick="hidePlanetaryHoverPopup(); openGrahaDetailModal('${g.planet}');"
            class="hover:bg-black/5 transition cursor-pointer">
            <td class="py-2.5 px-2 font-bold flex items-center gap-2">
              <span class="w-6 h-6 rounded-full surface-pill flex items-center justify-center text-sm" style="color:${meta.color}">${meta.symbol}</span>
              <div>
                <span>${pLabel}</span>
                ${g.isVargottama ? '<span class="text-[10px] px-1 rounded bg-sky-500/15 text-sky-600 dark:text-sky-300 font-mono ml-1">(V)</span>' : ''}
                ${g.isRetro && !['Rahu', 'Ketu'].includes(g.planet) ? '<span class="text-[10px] px-1 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono ml-1">(R)</span>' : ''}
                ${g.isCombust ? '<span class="text-[10px] px-1 rounded bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono ml-1">(C)</span>' : ''}
              </div>
            </td>
            <td class="py-2.5 px-2 font-serif font-semibold">${rLabel}</td>
            <td class="py-2.5 px-2 font-mono accent-text font-bold">${g.dms}</td>
            <td class="py-2.5 px-2">${nLabel} <span class="font-mono muted-text">(P${g.pada})</span></td>
            <td class="py-2.5 px-2 font-mono font-semibold">H-${g.houseNum}</td>
            <td class="py-2.5 px-2 font-serif">${RASHIS[g.d9Rashi].sanskrit}</td>
            <td class="py-2.5 px-2 text-[11px] muted-text">${g.d60Deity}</td>
            <td class="py-2.5 px-2 muted-text">${g.avastha}</td>
            <td class="py-2.5 px-2"><span class="text-[10px] px-2.5 py-0.5 rounded-full font-bold ${g.dignity.badge}">${g.dignity.label}</span></td>
          </tr>
        `;
      }).join('');
    }

    function renderPanchadhaMaitri() {
      const seven = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
      const gMap = {};
      appState.chartData.grahas.forEach(g => gMap[g.planet] = g);

      document.getElementById('panchadha-tbody').innerHTML = seven.map(p1 => {
        const r1 = gMap[p1].rashiIdx;
        const cells = seven.map(p2 => {
          if (p1 === p2) return `<td class="py-2 px-2 opacity-40">—</td>`;
          const r2 = gMap[p2].rashiIdx;
          const dist = ((r2 - r1 + 12) % 12) + 1;
          const tempFriend = [2, 3, 4, 10, 11, 12].includes(dist);
          const natF = DIGNITY_TABLE[p1].natFriends.includes(p2);
          const natE = DIGNITY_TABLE[p1].natEnemies.includes(p2);
          const natScore = natF ? 1 : (natE ? -1 : 0);
          const tot = natScore + (tempFriend ? 1 : -1);

          let lbl = 'Sama', cls = 'muted-text';
          if (tot === 2) { lbl = 'Adhi Mitra'; cls = 'text-emerald-600 dark:text-emerald-300 font-bold'; }
          else if (tot === 1) { lbl = 'Mitra'; cls = 'text-sky-600 dark:text-sky-300 font-semibold'; }
          else if (tot === -1) { lbl = 'Shatru'; cls = 'text-amber-700 dark:text-amber-300'; }
          else if (tot === -2) { lbl = 'Adhi Shatru'; cls = 'text-rose-600 dark:text-rose-400 font-bold'; }
          return `<td class="py-2 px-2 ${cls}">${lbl}</td>`;
        }).join('');
        return `<tr class="hover:bg-black/5"><td class="py-2 px-2 text-left font-sans font-bold">${p1}</td>${cells}</tr>`;
      }).join('');
    }

    /* ============================================================================
       5. NORTH, SOUTH & EAST INDIAN SVG CHART RENDERERS (ALL 16 VARGAS)
       ============================================================================ */
    function setChartStyle(style) {
      appState.chartStyle = style;
      document.querySelectorAll('.style-btn').forEach(btn => {
        const active = btn.getAttribute('data-style-btn') === style;
        btn.className = active
          ? 'style-btn px-3 py-1 rounded-full font-bold accent-gradient-bg text-white transition'
          : 'style-btn px-3 py-1 rounded-full font-bold opacity-75 hover:opacity-100 transition';
      });
      renderCharts();
    }

    const SHODASHAVARGA_DEFS = [
      { code: 'D1',  sanskrit: 'Rashi',          domain: 'Body Structure, Self & Overall Destiny' },
      { code: 'D2',  sanskrit: 'Hora',           domain: 'Wealth, Liquid Assets & Family Prosperity' },
      { code: 'D3',  sanskrit: 'Drekkana',       domain: 'Coborns (Siblings), Courage & Initiative' },
      { code: 'D4',  sanskrit: 'Chaturthamsa',   domain: 'Fortunes, Home, Land & Fixed Assets' },
      { code: 'D7',  sanskrit: 'Saptamsa',       domain: 'Children, Progeny & Creative Legacy' },
      { code: 'D9',  sanskrit: 'Navamsa',        domain: 'Spouse, Marriage, Dharma & Inner Strength' },
      { code: 'D10', sanskrit: 'Dasamsa',        domain: 'Career, Profession, Power & Public Status' },
      { code: 'D12', sanskrit: 'Dwadasamsa',     domain: 'Parents, Lineage & Ancestral Heritage' },
      { code: 'D16', sanskrit: 'Shodasamsa',     domain: 'Vehicles, Conveyances & Material Luxuries' },
      { code: 'D20', sanskrit: 'Vimsamsa',       domain: 'Spiritual Sadhana, Upasana & Devotion' },
      { code: 'D24', sanskrit: 'Chaturvimsamsa', domain: 'Higher Education, Vidya & Academic Learning' },
      { code: 'D27', sanskrit: 'Saptavimsamsa',  domain: 'Physical Strength, Stamina & Vitality' },
      { code: 'D30', sanskrit: 'Trimsamsa',      domain: 'Arishta, Evils, Resilience & Subconscious' },
      { code: 'D40', sanskrit: 'Khavedamsa',     domain: 'Auspicious & Inauspicious Maternal Karma' },
      { code: 'D45', sanskrit: 'Akshavedamsa',   domain: 'Character, Ethics & Paternal Karma' },
      { code: 'D60', sanskrit: 'Shashtiamsa',    domain: 'Past-Life Karma & Subtle Root Synthesis' }
    ];

    function renderAllShodashavargas() {
      const d = appState.chartData;
      if (!d) return;
      const ascLon = d.sidereal.Ascendant;
      const moonLon = d.sidereal.Moon;
      const sunLon = d.sidereal.Sun;
      const mcLon = d.sidereal.MC;
      const pack = getActiveLangPack();
      const order = ['Ascendant', 'Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

      // 1. Populate Master Shodashavarga Rashi Table (D1 - D60)
      const masterBody = document.getElementById('shodashavarga-master-tbody');
      if (masterBody) {
        const d1Rashis = {};
        order.forEach(p => { d1Rashis[p] = Math.floor(d.sidereal[p] / 30); });

        masterBody.innerHTML = SHODASHAVARGA_DEFS.map(v => {
          const cells = order.map(p => {
            const rIdx = getVargaRashi(d.sidereal[p], v.code, ascLon, moonLon, sunLon, mcLon);
            const isVargottama = (v.code !== 'D1' && rIdx === d1Rashis[p]);
            const rText = appState.indianLang === 'en' ? RASHIS[rIdx].sanskrit.slice(0, 3) : translateRashiName(rIdx);
            return `<td class="py-2 px-1.5 ${isVargottama ? 'accent-soft-bg accent-text font-extrabold rounded' : ''}">${rText}</td>`;
          }).join('');
          return `
            <tr class="hover:bg-black/5">
              <td class="py-2 px-2 text-left font-bold accent-text whitespace-nowrap">${v.code} • ${v.sanskrit}</td>
              <td class="py-2 px-2 text-left font-sans text-[11px] muted-text">${v.domain}</td>
              ${cells}
            </tr>
          `;
        }).join('');
      }

      // 2. Render all 16 SVG Charts in the D1-D60 Grid
      const svgGrid = document.getElementById('all-vargas-svg-grid');
      if (!svgGrid) return;

      svgGrid.innerHTML = SHODASHAVARGA_DEFS.map(v => {
        const ascVargaRashi = getVargaRashi(ascLon, v.code, ascLon, moonLon, sunLon, mcLon);
        return `
          <div class="glass-chart-box rounded-2xl p-3 flex flex-col items-center">
            <div class="w-full flex items-center justify-between gap-1 mb-1 relative z-10">
              <span class="font-serif font-extrabold text-xs accent-text">${v.code} • ${v.sanskrit}</span>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full surface-pill">${pack.lagnaWord}: ${translateRashiName(ascVargaRashi)}</span>
            </div>
            <div class="w-full text-[10px] muted-text mb-1.5 truncate relative z-10">${v.domain}</div>
            <svg id="mini-varga-svg-${v.code}" viewBox="0 0 440 440" class="w-full max-w-[270px] h-auto select-none relative z-10"></svg>
          </div>
        `;
      }).join('');

      SHODASHAVARGA_DEFS.forEach(v => {
        const svgEl = document.getElementById(`mini-varga-svg-${v.code}`);
        if (!svgEl) return;
        const ascVargaRashi = getVargaRashi(ascLon, v.code, ascLon, moonLon, sunLon, mcLon);
        const rashiOccupants = Array.from({ length: 12 }, () => []);
        d.grahas.forEach(g => {
          if (g.planet === 'Ascendant') return;
          const vr = getVargaRashi(g.siderealLon, v.code, ascLon, moonLon, sunLon, mcLon);
          const retroTag = (g.isRetro && !['Rahu', 'Ketu'].includes(g.planet)) ? '(R)' : '';
          const digTag = v.code === 'D1' ? g.dignity.code : '';
          const baseName = translateGrahaShort(g.planet);
          rashiOccupants[vr].push(`${baseName}${retroTag}${digTag}`);
        });

        if (appState.chartStyle === 'north') drawNorthIndianSVG(svgEl, ascVargaRashi, rashiOccupants);
        else if (appState.chartStyle === 'south') drawSouthIndianSVG(svgEl, ascVargaRashi, rashiOccupants, v.code);
        else drawEastIndianSVG(svgEl, ascVargaRashi, rashiOccupants, v.code);
      });
    }

    function renderCharts() {
      if (!appState.chartData) return;
      const leftSel = document.getElementById('varga-left-select');
      const rightSel = document.getElementById('varga-right-select');

      renderSingleChart('chart-svg-left', leftSel.value, 'left-chart-title', 'left-chart-sub', leftSel.options[leftSel.selectedIndex].text);
      renderSingleChart('chart-svg-right', rightSel.value, 'right-chart-title', 'right-chart-sub', rightSel.options[rightSel.selectedIndex].text);
      if (typeof renderAllShodashavargas === 'function') renderAllShodashavargas();
    }

    function renderSingleChart(svgId, varga, titleId, subId, fullTitle) {
      const d = appState.chartData;
      const ascLon = d.sidereal.Ascendant;
      const moonLon = d.sidereal.Moon;
      const sunLon = d.sidereal.Sun;
      const mcLon = d.sidereal.MC;
      const pack = getActiveLangPack();

      const ascVargaRashi = getVargaRashi(ascLon, varga, ascLon, moonLon, sunLon, mcLon);
      const rashiOccupants = Array.from({ length: 12 }, () => []);

      d.grahas.forEach(g => {
        if (g.planet === 'Ascendant') return;
        const vr = getVargaRashi(g.siderealLon, varga, ascLon, moonLon, sunLon, mcLon);
        const retroTag = (g.isRetro && !['Rahu', 'Ketu'].includes(g.planet)) ? '(R)' : '';
        const digTag = varga === 'D1' ? g.dignity.code : '';
        const baseName = translateGrahaShort(g.planet);
        const degShort = varga === 'D1' ? ` ${Math.floor(g.degInSign)}°` : '';
        rashiOccupants[vr].push(`${baseName}${retroTag}${digTag}${degShort}`);
      });

      const translatedTitle = translateVargaLabel(varga, fullTitle);
      document.getElementById(titleId).textContent = translatedTitle;
      const ascDegStr = varga === 'D1' ? ` (${formatDM(ascLon % 30)})` : '';
      document.getElementById(subId).textContent = `${pack.lagnaWord}: ${translateRashiName(ascVargaRashi)}${ascDegStr}`;

      const svg = document.getElementById(svgId);
      if (appState.chartStyle === 'north') drawNorthIndianSVG(svg, ascVargaRashi, rashiOccupants);
      else if (appState.chartStyle === 'south') drawSouthIndianSVG(svg, ascVargaRashi, rashiOccupants, varga);
      else drawEastIndianSVG(svg, ascVargaRashi, rashiOccupants, varga);
    }

    function drawNorthIndianSVG(svg, ascRashi, rashiOccupants) {
      const pack = getActiveLangPack();
      const polys = [
        { h: 1,  pts: '220,10 115,115 220,220 325,115', rx: 220, ry: 192, hx: 220, hy: 34,  px: 220, py: 112 },
        { h: 2,  pts: '10,10 115,115 220,10',          rx: 115, ry: 90,  hx: 115, hy: 23,  px: 115, py: 54 },
        { h: 3,  pts: '10,10 10,220 115,115',          rx: 90,  ry: 115, hx: 28,  hy: 65,  px: 52,  py: 120 },
        { h: 4,  pts: '115,115 10,220 115,325 220,220',rx: 190, ry: 220, hx: 36,  hy: 220, px: 112, py: 220 },
        { h: 5,  pts: '10,220 10,430 115,325',         rx: 90,  ry: 325, hx: 28,  hy: 375, px: 52,  py: 320 },
        { h: 6,  pts: '10,430 220,430 115,325',        rx: 115, ry: 350, hx: 115, hy: 416, px: 115, py: 386 },
        { h: 7,  pts: '220,220 115,325 220,430 325,325',rx: 220, ry: 250, hx: 220, hy: 408, px: 220, py: 328 },
        { h: 8,  pts: '220,430 430,430 325,325',       rx: 325, ry: 350, hx: 325, hy: 416, px: 325, py: 386 },
        { h: 9,  pts: '325,325 430,430 430,220',       rx: 350, ry: 325, hx: 412, hy: 375, px: 388, py: 320 },
        { h: 10, pts: '220,220 325,115 430,220 325,325',rx: 250, ry: 220, hx: 404, hy: 220, px: 328, py: 220 },
        { h: 11, pts: '325,115 430,220 430,10',        rx: 350, ry: 115, hx: 412, hy: 65,  px: 388, py: 120 },
        { h: 12, pts: '220,10 325,115 430,10',         rx: 325, ry: 90,  hx: 325, hy: 23,  px: 325, py: 54 }
      ];
      let html = `
        <defs>
          <radialGradient id="glass-bhava-grad-${svg.id}" cx="50%" cy="50%" r="68%">
            <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.10" />
            <stop offset="100%" stop-color="var(--accent-secondary)" stop-opacity="0.03" />
          </radialGradient>
        </defs>
        <rect x="10" y="10" width="420" height="420" rx="20" fill="url(#glass-bhava-grad-${svg.id})" class="kundali-line kundali-draw-anim" stroke-width="2" />
      `;
      polys.forEach(hp => {
        const rIdx = (ascRashi + hp.h - 1) % 12;
        const occ = rashiOccupants[rIdx];
        const l1 = occ.slice(0, 2).join(' ');
        const l2 = occ.slice(2, 4).join(' ');
        const l3 = occ.slice(4).join(' ');
        html += `
          <polygon points="${hp.pts}" class="house-polygon kundali-line kundali-draw-anim" stroke-width="1.25"
            onmouseenter="showHouseHoverPopup(event, ${hp.h}, ${rIdx})"
            onmousemove="moveHouseHoverPopup(event)"
            onmouseleave="hideHouseHoverPopup()"
            onclick="inspectHouse(${hp.h}, ${rIdx}, '${svg.id}', event)" />
          <text x="${hp.hx}" y="${hp.hy}" text-anchor="middle" dominant-baseline="middle" fill="var(--accent-secondary)" font-family="JetBrains Mono" font-size="10.5" font-weight="800" class="pointer-events-none">${pack.housePrefix}${hp.h}</text>
          <text x="${hp.rx}" y="${hp.ry}" text-anchor="middle" dominant-baseline="middle" fill="var(--accent-primary)" font-family="JetBrains Mono" font-size="13" font-weight="800" class="pointer-events-none">${rIdx + 1}</text>
          ${hp.h === 1 ? `<text x="${hp.px}" y="${hp.py - 32}" text-anchor="middle" fill="var(--accent-primary)" class="lagna-badge-glow pointer-events-none" font-family="Plus Jakarta Sans" font-size="10.5" font-weight="800">✦ ${pack.lagnaWord.toUpperCase()} ✦</text>` : ''}
          <text x="${hp.px}" y="${hp.py - (l2 ? 8 : 0)}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="13.5" font-weight="800">${l1}</text>
          ${l2 ? `<text x="${hp.px}" y="${hp.py + 10}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="13.5" font-weight="800">${l2}</text>` : ''}
          ${l3 ? `<text x="${hp.px}" y="${hp.py + 27}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="12.5" font-weight="800">${l3}</text>` : ''}
        `;
      });
      html += `<g id="drishti-overlay-${svg.id}" class="pointer-events-none"></g>`;
      svg.innerHTML = html;
    }

    function drawSouthIndianSVG(svg, ascRashi, rashiOccupants, varga) {
      const pack = getActiveLangPack();
      const cells = [
        { r: 11, x: 10, y: 10 }, { r: 0, x: 115, y: 10 }, { r: 1, x: 220, y: 10 }, { r: 2, x: 325, y: 10 },
        { r: 3, x: 325, y: 115 }, { r: 4, x: 325, y: 220 }, { r: 5, x: 325, y: 325 }, { r: 6, x: 220, y: 325 },
        { r: 7, x: 115, y: 325 }, { r: 8, x: 10, y: 325 }, { r: 9, x: 10, y: 220 }, { r: 10, x: 10, y: 115 }
      ];
      let html = `
        <rect x="10" y="10" width="420" height="420" rx="20" fill="rgba(217,119,6,0.03)" class="kundali-line kundali-draw-anim" stroke-width="2" />
        <rect x="115" y="115" width="210" height="210" rx="12" fill="rgba(255,255,255,0.04)" class="kundali-line kundali-draw-anim" stroke-width="1.25" />
        <text x="220" y="205" text-anchor="middle" fill="var(--accent-primary)" class="lagna-badge-glow" font-family="Playfair Display" font-size="20" font-weight="800">${varga}</text>
        <text x="220" y="230" text-anchor="middle" fill="var(--text-main)" font-family="Plus Jakarta Sans" font-size="11" font-weight="600">${appState.chartData.name}</text>
      `;
      cells.forEach(c => {
        const isAsc = c.r === ascRashi;
        const hNum = ((c.r - ascRashi + 12) % 12) + 1;
        const occ = rashiOccupants[c.r];
        html += `
          <g onmouseenter="showHouseHoverPopup(event, ${hNum}, ${c.r})"
             onmousemove="moveHouseHoverPopup(event)"
             onmouseleave="hideHouseHoverPopup()"
             onclick="inspectHouse(${hNum}, ${c.r}, '${svg.id}', event)">
            <rect x="${c.x}" y="${c.y}" width="105" height="105" class="house-polygon kundali-line kundali-draw-anim" stroke-width="1.25" />
            ${isAsc ? `<line x1="${c.x}" y1="${c.y + 22}" x2="${c.x + 22}" y2="${c.y}" class="kundali-line lagna-badge-glow pointer-events-none" stroke-width="2.4" />` : ''}
            <text x="${c.x + (isAsc ? 25 : 8)}" y="${c.y + 17}" text-anchor="start" fill="var(--accent-secondary)" font-family="JetBrains Mono" class="pointer-events-none" font-size="10.5" font-weight="800">${pack.housePrefix}${hNum}</text>
            <text x="${c.x + 97}" y="${c.y + 17}" text-anchor="end" fill="var(--accent-primary)" class="pointer-events-none" font-size="11.5" font-weight="800">${appState.indianLang === 'en' ? (appState.bilingual ? RASHIS[c.r].hi : RASHIS[c.r].sanskrit.slice(0, 4)) : translateRashiName(c.r)}</text>
            <text x="${c.x + 52}" y="${c.y + 46}" text-anchor="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="13.5" font-weight="800">${occ.slice(0, 2).join(' ')}</text>
            <text x="${c.x + 52}" y="${c.y + 66}" text-anchor="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="13.5" font-weight="800">${occ.slice(2, 4).join(' ')}</text>
            <text x="${c.x + 52}" y="${c.y + 86}" text-anchor="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="12.5" font-weight="800">${occ.slice(4).join(' ')}</text>
          </g>
        `;
      });
      html += `<g id="drishti-overlay-${svg.id}" class="pointer-events-none"></g>`;
      svg.innerHTML = html;
    }

    function drawEastIndianSVG(svg, ascRashi, rashiOccupants, varga) {
      const pack = getActiveLangPack();
      const boxes = [
        { r: 0,  x: 150, y: 10, w: 140, h: 140, tx: 220, ty: 78 },
        { r: 1,  pts: '10,10 150,10 150,150', tx: 100, ty: 55 },
        { r: 2,  pts: '10,10 10,150 150,150', tx: 56, ty: 105 },
        { r: 3,  x: 10, y: 150, w: 140, h: 140, tx: 80, ty: 220 },
        { r: 4,  pts: '10,290 150,290 10,430', tx: 56, ty: 335 },
        { r: 5,  pts: '10,430 150,290 150,430', tx: 100, ty: 385 },
        { r: 6,  x: 150, y: 290, w: 140, h: 140, tx: 220, ty: 362 },
        { r: 7,  pts: '290,430 290,290 430,430', tx: 340, ty: 385 },
        { r: 8,  pts: '290,290 430,290 430,430', tx: 384, ty: 335 },
        { r: 9,  x: 290, y: 150, w: 140, h: 140, tx: 360, ty: 220 },
        { r: 10, pts: '290,150 430,10 430,150', tx: 384, ty: 105 },
        { r: 11, pts: '290,10 430,10 290,150', tx: 340, ty: 55 }
      ];
      let html = `
        <rect x="10" y="10" width="420" height="420" rx="20" fill="rgba(217,119,6,0.03)" class="kundali-line kundali-draw-anim" stroke-width="2" />
        <rect x="150" y="150" width="140" height="140" rx="12" fill="rgba(255,255,255,0.04)" class="kundali-line kundali-draw-anim" stroke-width="1.25" />
        <text x="220" y="215" text-anchor="middle" fill="var(--accent-primary)" class="lagna-badge-glow" font-family="Playfair Display" font-size="18" font-weight="800">${varga}</text>
        <text x="220" y="236" text-anchor="middle" fill="var(--text-main)" font-family="Plus Jakarta Sans" font-size="10" font-weight="700">EAST CHAKRA</text>
      `;
      boxes.forEach(b => {
        const hNum = ((b.r - ascRashi + 12) % 12) + 1;
        const occ = rashiOccupants[b.r];
        const isAsc = b.r === ascRashi;
        const shape = b.pts
          ? `<polygon points="${b.pts}" class="house-polygon kundali-line kundali-draw-anim" stroke-width="1.25" onmouseenter="showHouseHoverPopup(event, ${hNum}, ${b.r})" onmousemove="moveHouseHoverPopup(event)" onmouseleave="hideHouseHoverPopup()" onclick="inspectHouse(${hNum}, ${b.r}, '${svg.id}', event)" />`
          : `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" class="house-polygon kundali-line kundali-draw-anim" stroke-width="1.25" onmouseenter="showHouseHoverPopup(event, ${hNum}, ${b.r})" onmousemove="moveHouseHoverPopup(event)" onmouseleave="hideHouseHoverPopup()" onclick="inspectHouse(${hNum}, ${b.r}, '${svg.id}', event)" />`;
        html += `
          ${shape}
          <text x="${b.tx}" y="${b.ty - 15}" text-anchor="middle" fill="var(--accent-primary)" class="pointer-events-none" font-size="11" font-weight="800">${pack.housePrefix}${hNum} • ${appState.indianLang === 'en' ? RASHIS[b.r].sanskrit.slice(0, 3) : translateRashiName(b.r)}${isAsc ? ` (${pack.lagnaWord})` : ''}</text>
          <text x="${b.tx}" y="${b.ty + 8}" text-anchor="middle" fill="var(--text-main)" class="planet-glyph-anim pointer-events-none" font-size="13" font-weight="800">${occ.join(' ')}</text>
        `;
      });
      html += `<g id="drishti-overlay-${svg.id}" class="pointer-events-none"></g>`;
      svg.innerHTML = html;
    }

    function getPlanetDrishtiOffsets(planet) {
      if (planet === 'Mars') return [4, 7, 8];
      if (planet === 'Jupiter' || planet === 'Rahu' || planet === 'Ketu') return [5, 7, 9];
      if (planet === 'Saturn') return [3, 7, 10];
      return [7];
    }

    // Verified Parashari Drishti (BPHS Ch. 26): returns full & graded partial aspect strength for distance (1..12, where 1 = planet's own house)
    function getParashariDrishtiDetails(planet, houseDistance, angularDiffDeg = null) {
      const fullAspects = {
        Sun: [7],
        Moon: [7],
        Mercury: [7],
        Venus: [7],
        Mars: [4, 7, 8],
        Jupiter: [5, 7, 9],
        Saturn: [3, 7, 10],
        Rahu: [5, 7, 9],
        Ketu: [5, 7, 9]
      };
      const allowedFull = fullAspects[planet] || [7];
      const isFull = allowedFull.includes(houseDistance);

      // Classical BPHS graded quarter-strength baseline by house offset from planet
      let quarterLabel = 'None (0/4)';
      let virupas = 0;
      if (isFull) {
        quarterLabel = 'Full (4/4 • 100%)';
        virupas = 60;
      } else if (houseDistance === 4 || houseDistance === 8) {
        quarterLabel = '3/4 Drishti (75%)';
        virupas = 45;
      } else if (houseDistance === 5 || houseDistance === 9) {
        quarterLabel = '1/2 Drishti (50%)';
        virupas = 30;
      } else if (houseDistance === 3 || houseDistance === 10) {
        quarterLabel = '1/4 Drishti (25%)';
        virupas = 15;
      }

      // Optional exact Sphuta Drishti (BPHS 26.6-9) if sidereal longitudes are provided
      let exactNote = '';
      if (typeof angularDiffDeg === 'number' && !Number.isNaN(angularDiffDeg)) {
        const d = norm360(angularDiffDeg);
        let sphutaVirupas = 0;
        if (d >= 30 && d < 60) sphutaVirupas = (d - 30) / 2;
        else if (d >= 60 && d < 90) sphutaVirupas = (d - 60) + 15;
        else if (d >= 90 && d < 120) sphutaVirupas = (120 - d) / 2 + 30;
        else if (d >= 120 && d < 150) sphutaVirupas = 150 - d;
        else if (d >= 150 && d <= 180) sphutaVirupas = (d - 150) * 2;
        else if (d > 180 && d < 300) sphutaVirupas = (300 - d) / 2;
        if (isFull) sphutaVirupas = Math.max(sphutaVirupas, 45);
        exactNote = ` • Δ${d.toFixed(1)}° (${sphutaVirupas.toFixed(1)}v)`;
      }

      const isNode = planet === 'Rahu' || planet === 'Ketu';
      return {
        isFull,
        hasAspect: isFull || virupas > 0,
        quarterLabel,
        virupas,
        exactNote,
        nodeNote: isNode ? ' (5/7/9 Parashari node convention)' : ''
      };
    }

    // Evaluates whether Planet A casting Drishti onto Planet B is Friendly, Good, Neutral, or Bad/Challenging
    function getPlanetToPlanetDrishtiVerdict(aspectingPlanet, targetPlanet, houseDistance, isMutual = false) {
      const benefics = ['Jupiter', 'Venus', 'Mercury', 'Moon'];
      const aspIsBen = benefics.includes(aspectingPlanet);
      const tgtIsBen = benefics.includes(targetPlanet);

      const rule = DIGNITY_TABLE[aspectingPlanet];
      let relLabel = 'Neutral (Sama)';
      if (rule) {
        const tgtRashiIdx = appState.chartData?.grahas?.find(g => g.planet === targetPlanet)?.rashiIdx;
        if (rule.natFriends.includes(targetPlanet) || (tgtRashiIdx !== undefined && rule.friends.includes(tgtRashiIdx))) {
          relLabel = 'Friendly (Mitra)';
        } else if (rule.natEnemies.includes(targetPlanet) || (tgtRashiIdx !== undefined && rule.enemies.includes(tgtRashiIdx))) {
          relLabel = 'Enemy (Shatru)';
        }
      }

      let verdict = 'Good';
      let badgeCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
      let note = `${aspectingPlanet} (${relLabel}) supports ${targetPlanet}.`;

      if (aspIsBen && relLabel.includes('Friendly')) {
        verdict = 'Friendly & Good';
        badgeCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        note = `Benefic ${aspectingPlanet} casts a friendly, nourishing gaze on ${targetPlanet} — strengthens ${targetPlanet}'s significations.`;
      } else if (aspIsBen) {
        verdict = 'Good (Benefic Gaze)';
        badgeCls = 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30';
        note = `Natural benefic ${aspectingPlanet} uplifts ${targetPlanet} (${relLabel}) and cushions stress.`;
      } else if (!aspIsBen && relLabel.includes('Friendly')) {
        verdict = 'Friendly / Focused';
        badgeCls = 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30';
        note = `${aspectingPlanet} is friendly with ${targetPlanet} — brings disciplined drive, grit, and sharp focus rather than pure hostility.`;
      } else if (!aspIsBen && relLabel.includes('Enemy')) {
        verdict = 'Bad / Challenging';
        badgeCls = 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30';
        note = `Malefic ${aspectingPlanet} casts a friction-heavy/enemy gaze on ${targetPlanet}${tgtIsBen ? ' (afflicting natural benefic traits)' : ''} — creates tension or karmic tests.`;
      } else {
        verdict = 'Neutral / Mixed';
        badgeCls = 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30';
        note = `${aspectingPlanet} (${relLabel}) gives mixed, conditional results on ${targetPlanet}.`;
      }

      if (isMutual) {
        note += ' • Mutual (Two-Way) Drishti exchange!';
      }

      return { verdict, badgeCls, relLabel, note };
    }

    function getHouseCenterCoords(style, houseNum, ascRashi) {
      const northCenters = {
        1: [220, 115], 2: [115, 55], 3: [55, 115], 4: [115, 220],
        5: [55, 325], 6: [115, 385], 7: [220, 325], 8: [325, 385],
        9: [385, 325], 10: [325, 220], 11: [385, 115], 12: [325, 55]
      };
      if (style === 'north') return northCenters[houseNum] || [220, 220];

      const rIdx = (ascRashi + houseNum - 1) % 12;
      if (style === 'south') {
        const southCoords = {
          11: [62, 62], 0: [167, 62], 1: [272, 62], 2: [377, 62],
          3: [377, 167], 4: [377, 272], 5: [377, 377], 6: [272, 377],
          7: [167, 377], 8: [62, 377], 9: [62, 272], 10: [62, 167]
        };
        return southCoords[rIdx] || [220, 220];
      }

      const eastCoords = {
        0: [220, 80], 1: [100, 55], 2: [55, 105], 3: [80, 220],
        4: [55, 335], 5: [100, 385], 6: [220, 360], 7: [340, 385],
        8: [385, 335], 9: [360, 220], 10: [385, 105], 11: [340, 55]
      };
      return eastCoords[rIdx] || [220, 220];
    }

    function drawChartDrishtiLines(sourceHouseNum, outgoingAspects, incomingAspects, targetSvgId = 'chart-svg-left') {
      const d = appState.chartData;
      if (!d) return;
      const charts = [
        { svgId: 'chart-svg-left', varga: document.getElementById('varga-left-select')?.value || 'D1' },
        { svgId: 'chart-svg-right', varga: document.getElementById('varga-right-select')?.value || 'D9' }
      ];

      charts.forEach(({ svgId, varga }) => {
        const overlay = document.getElementById(`drishti-overlay-${svgId}`);
        if (!overlay) return;
        if (svgId !== targetSvgId) {
          overlay.innerHTML = '';
          return;
        }
        const ascVargaRashi = getVargaRashi(d.sidereal.Ascendant, varga, d.sidereal.Ascendant, d.sidereal.Moon, d.sidereal.Sun, d.sidereal.MC);
        const [sx, sy] = getHouseCenterCoords(appState.chartStyle, sourceHouseNum, ascVargaRashi);

        let linesHtml = `
          <defs>
            <marker id="arrow-out-${svgId}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#10b981" />
            </marker>
            <marker id="arrow-in-${svgId}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#f59e0b" />
            </marker>
          </defs>
          <circle cx="${sx}" cy="${sy}" r="14" fill="var(--accent-soft)" stroke="var(--accent-primary)" stroke-width="2" />
        `;

        // Outgoing Drishti Rays (from planets inside clicked house to target houses)
        outgoingAspects.forEach(item => {
          const [tx, ty] = getHouseCenterCoords(appState.chartStyle, item.targetHouse, ascVargaRashi);
          const mx = (sx + tx) / 2 + (ty - sy) * 0.12;
          const my = (sy + ty) / 2 - (tx - sx) * 0.12;
          linesHtml += `
            <path d="M ${sx} ${sy} Q ${mx} ${my} ${tx} ${ty}" fill="none" stroke="#10b981" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrow-out-${svgId})" opacity="0.92" />
            <circle cx="${tx}" cy="${ty}" r="11" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.5" />
            <text x="${mx}" y="${my}" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono" font-size="9.5" font-weight="800">${GRAHA_META[item.planet].abbr}→H${item.targetHouse} (${item.aspectDist}th)</text>
          `;
        });

        // Incoming Drishti Rays (from planets in other houses casting aspect onto clicked house)
        incomingAspects.forEach(item => {
          const [fx, fy] = getHouseCenterCoords(appState.chartStyle, item.fromHouse, ascVargaRashi);
          const mx = (fx + sx) / 2 - (sy - fy) * 0.12;
          const my = (fy + sy) / 2 + (sx - fx) * 0.12;
          linesHtml += `
            <path d="M ${fx} ${fy} Q ${mx} ${my} ${sx} ${sy}" fill="none" stroke="#f59e0b" stroke-width="1.9" stroke-dasharray="3 3" marker-end="url(#arrow-in-${svgId})" opacity="0.88" />
            <text x="${mx}" y="${my}" text-anchor="middle" fill="#fcd34d" font-family="JetBrains Mono" font-size="9.5" font-weight="800">${GRAHA_META[item.planet].abbr} H${item.fromHouse}→H${sourceHouseNum}</text>
          `;
        });

        overlay.innerHTML = linesHtml;
      });
    }

    function showHouseHoverPopup(e, houseNum, rashiIdx) {
      const popup = document.getElementById('bhava-hover-popup');
      const d = appState.chartData;
      if (!popup || !d) return;

      const rObj = RASHIS[rashiIdx];
      const bhavaInfo = BHAVA_CLASSIFICATION[houseNum - 1];
      const lordName = rObj.lord;
      const lordGraha = d.grahas.find(g => g.planet === lordName);
      const occupants = d.grahas.filter(g => g.planet !== 'Ascendant' && g.rashiIdx === rashiIdx);
      const naturalBenefics = ['Jupiter', 'Venus', 'Mercury', 'Moon'];
      const upachayaHouses = [3, 6, 10, 11];

      const getStatusTag = (g) => {
        const dig = g.dignity.label;
        if (dig.includes('Debilitated') || g.isCombust) return { text: 'Challenging', cls: 'bg-rose-500/20 text-rose-600 dark:text-rose-300' };
        if (dig.includes('Exalted') || dig.includes('Swakshetra') || dig.includes('Moolatrikona') || g.isVargottama) return { text: 'Excellent', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' };
        if (!naturalBenefics.includes(g.planet) && upachayaHouses.includes(houseNum)) return { text: 'Good (Upachaya)', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' };
        if (!naturalBenefics.includes(g.planet)) return { text: 'Mixed', cls: 'bg-amber-500/20 text-amber-700 dark:text-amber-300' };
        return { text: 'Good', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' };
      };

      popup.innerHTML = `
        <div class="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-black/10">
          <div>
            <span class="px-2 py-0.5 rounded-full accent-gradient-bg text-white font-mono text-[10px] font-bold">BHAVA ${houseNum}</span>
            <span class="px-2 py-0.5 rounded-full accent-soft-bg accent-text font-mono text-[10px] font-bold ml-1">RASHI #${rashiIdx + 1}</span>
            <div class="font-serif font-extrabold text-sm accent-text mt-1">${rObj.symbol} ${rObj.name} (${rObj.sanskrit})</div>
          </div>
          <span class="text-[10px] font-mono muted-text">Lord: <strong class="accent-text">${lordName}</strong></span>
        </div>

        <div class="text-[11px] font-bold leading-snug mb-1">${BHAVA_SIGNIFICATIONS[houseNum - 1]}</div>
        <div class="text-[10px] muted-text mb-2.5">${bhavaInfo.type}</div>

        <div class="p-2 rounded-xl surface-pill text-[11px] mb-2.5">
          <div class="flex justify-between items-center">
            <span class="font-bold">Bhava Lord: ${GRAHA_META[lordName].symbol} ${lordName}</span>
            <span class="font-mono text-[10px] accent-text">In House ${lordGraha.houseNum} (${lordGraha.rashi.sanskrit})</span>
          </div>
          <div class="text-[10px] muted-text mt-0.5">${lordGraha.dignity.label} • ${lordGraha.dms} • ${lordGraha.nakshatra.name}</div>
        </div>

        <div class="text-[10px] font-mono font-bold uppercase tracking-wider muted-text mb-1">
          Planets in House (${occupants.length})
        </div>
        ${occupants.length ? `
          <div class="space-y-1.5">
            ${occupants.map(g => {
              const st = getStatusTag(g);
              return `
                <div class="p-2 rounded-xl surface-pill flex items-center justify-between gap-2 text-[11px]">
                  <div>
                    <span class="font-bold" style="color:${GRAHA_META[g.planet].color}">${GRAHA_META[g.planet].symbol} ${g.planet}</span>
                    <span class="font-mono text-[10px] muted-text ml-1">${g.dms}</span>
                    <div class="text-[10px] muted-text">${g.dignity.label} • ${g.nakshatra.name} (P${g.pada})</div>
                  </div>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${st.cls}">${st.text}</span>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="text-[11px] muted-text italic">Empty Bhava — governed by Lord ${lordName} in House ${lordGraha.houseNum}.</div>`}

        <div class="mt-2 pt-1.5 border-t border-black/10 text-[10px] muted-text text-right">
          Click house to pin full Parashari Phala below
        </div>
      `;

      popup.classList.remove('hidden');
      moveHouseHoverPopup(e);
    }

    function moveHouseHoverPopup(e) {
      const popup = document.getElementById('bhava-hover-popup');
      if (!popup || popup.classList.contains('hidden')) return;
      const pad = 16;
      const rect = popup.getBoundingClientRect();
      let left = e.clientX + pad;
      let top = e.clientY + pad;

      if (left + rect.width > window.innerWidth - 12) {
        left = Math.max(12, e.clientX - rect.width - pad);
      }
      if (top + rect.height > window.innerHeight - 12) {
        top = Math.max(12, e.clientY - rect.height - pad);
      }
      popup.style.left = `${left}px`;
      popup.style.top = `${top}px`;
    }

    function hideHouseHoverPopup() {
      const popup = document.getElementById('bhava-hover-popup');
      if (popup) popup.classList.add('hidden');
    }

    function inspectHouse(houseNum, rashiIdx, targetSvgId = null, clickEvent = null) {
      const d = appState.chartData;
      if (!d) return;
      appState.lastInspectedHouse = { houseNum, rashiIdx };
      const activeSvgId = targetSvgId || appState.lastInspectedSvgId || 'chart-svg-left';
      appState.lastInspectedSvgId = activeSvgId;

      const rObj = RASHIS[rashiIdx];
      const bhavaInfo = BHAVA_CLASSIFICATION[houseNum - 1];
      const lordName = rObj.lord;
      const lordGraha = d.grahas.find(g => g.planet === lordName);

      // Highlight clicked house only inside the clicked chart
      document.querySelectorAll('.house-polygon').forEach(el => {
        el.style.fill = '';
        el.style.strokeWidth = '';
      });
      const activeEv = clickEvent || (typeof event !== 'undefined' ? event : null);
      if (activeEv && activeEv.currentTarget && activeEv.currentTarget.classList?.contains('house-polygon')) {
        activeEv.currentTarget.style.fill = 'var(--accent-soft)';
        activeEv.currentTarget.style.strokeWidth = '2.6';
      }

      // Evaluate Bhava Lord placement (Good / Mixed / Challenging)
      const dusthanas = [6, 8, 12];
      const goodHouses = [1, 2, 4, 5, 7, 9, 10, 11];
      let lordVerdict = 'Moderate';
      let lordBadgeCls = 'accent-soft-bg accent-text';
      let lordNote = `${lordName} is placed in Bhava ${lordGraha.houseNum} (${lordGraha.rashi.name}) in ${lordGraha.dignity.label} dignity.`;

      if (lordGraha.dignity.label.includes('Debilitated') || (dusthanas.includes(lordGraha.houseNum) && !dusthanas.includes(houseNum))) {
        lordVerdict = 'Challenging (Weak / Dusthana)';
        lordBadgeCls = 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30';
        lordNote += ' House results require conscious effort and remedies.';
      } else if (lordGraha.dignity.label.includes('Exalted') || lordGraha.dignity.label.includes('Swakshetra') || lordGraha.dignity.label.includes('Moolatrikona') || goodHouses.includes(lordGraha.houseNum)) {
        lordVerdict = 'Strong & Auspicious';
        lordBadgeCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        lordNote += ' Well-placed house lord strengthens the blessings of this Bhava.';
      }

      // Evaluate planets occupying this house (D1)
      const occupants = d.grahas.filter(g => g.planet !== 'Ascendant' && g.rashiIdx === rashiIdx);
      const naturalBenefics = ['Jupiter', 'Venus', 'Mercury', 'Moon'];
      const upachayaHouses = [3, 6, 10, 11];

      const evaluatePlanetInHouse = (g) => {
        const isBenefic = naturalBenefics.includes(g.planet);
        const dig = g.dignity.label;
        let status = 'Good / Auspicious';
        let statusCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        let icon = '✦ GOOD';
        let reason = `${g.planet} is a natural benefic placed in Bhava ${houseNum}, supporting growth and harmony in this area of life.`;

        if (dig.includes('Debilitated')) {
          status = 'Challenging (Debilitated)';
          statusCls = 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30';
          icon = '⚠ CHALLENGING';
          reason = `Debilitated (Neecha) in ${g.rashi.name} (${g.dms}) — weakens natural significations unless cancelled by Neecha Bhanga.`;
        } else if (g.isCombust) {
          status = 'Challenging (Combust)';
          statusCls = 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30';
          icon = '⚠ CHALLENGING';
          reason = `Combust (Asta) near Sun at ${g.dms} — outer expression feels pressurized and needs conscious balance.`;
        } else if (dig.includes('Exalted') || dig.includes('Swakshetra') || dig.includes('Moolatrikona') || g.isVargottama) {
          status = 'Highly Auspicious';
          statusCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
          icon = '★ EXCELLENT';
          reason = `Dignified (${dig}${g.isVargottama ? ' + Vargottama' : ''}) at ${g.dms} in ${g.nakshatra.name} — delivers strong, protective results.`;
        } else if (!isBenefic && upachayaHouses.includes(houseNum)) {
          status = 'Good (Upachaya Strength)';
          statusCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
          icon = '✦ GOOD';
          reason = `Natural malefic ${g.planet} excels in Upachaya Bhava ${houseNum}, giving courage, resilience, and rising success over time.`;
        } else if (!isBenefic) {
          status = 'Mixed / Karmic Discipline';
          statusCls = 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30';
          icon = '◈ MIXED';
          reason = `Natural malefic ${g.planet} at ${g.dms} in Bhava ${houseNum} brings intensity and karmic lessons; temper through patience and conscious discipline.`;
        }

        return `
          <div class="p-3 rounded-2xl glass-panel flex flex-col gap-1">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold" style="color:${GRAHA_META[g.planet].color}">${GRAHA_META[g.planet].symbol} ${g.planet} <span class="font-mono text-[10px] muted-text">(${g.dms} • ${g.nakshatra.name} P${g.pada})</span></span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${statusCls}">${icon} • ${status}</span>
            </div>
            <p class="text-[11px] muted-text leading-relaxed">${reason}</p>
          </div>
        `;
      };

      // Outgoing Drishti (Planets inside this clicked house casting aspects onto other houses)
      const outgoingAspects = [];
      occupants.forEach(occP => {
        const offsets = getPlanetDrishtiOffsets(occP.planet);
        offsets.forEach(off => {
          const targetHouse = ((houseNum - 1 + off - 1) % 12) + 1;
          const targetRashiIdx = (rashiIdx + off - 1) % 12;
          const targetRashi = RASHIS[targetRashiIdx];
          const isBen = naturalBenefics.includes(occP.planet);
          const angDiff = norm360(targetRashiIdx * 30 + 15 - occP.siderealLon);
          const dDetails = getParashariDrishtiDetails(occP.planet, off, angDiff);
          const signifShort = (BHAVA_SIGNIFICATIONS[targetHouse - 1].split(':')[1] || BHAVA_SIGNIFICATIONS[targetHouse - 1]).split(',')[0].trim();
          outgoingAspects.push({
            planet: occP.planet,
            targetHouse,
            targetRashi,
            aspectDist: off,
            quarterLabel: dDetails.quarterLabel,
            nodeNote: dDetails.nodeNote,
            targetSignif: signifShort,
            isBen
          });
        });
      });

      // Incoming Drishti (Planets in other houses casting aspect onto this clicked house)
      const aspecting = [];
      d.grahas.forEach(g => {
        if (g.planet === 'Ascendant' || g.rashiIdx === rashiIdx) return;
        const dist = ((rashiIdx - g.rashiIdx + 12) % 12) + 1;
        const aspects = getPlanetDrishtiOffsets(g.planet);

        if (aspects.includes(dist)) {
          const isBen = naturalBenefics.includes(g.planet);
          const angDiff = norm360(rObj.id * 30 + 15 - g.siderealLon);
          const dDetails = getParashariDrishtiDetails(g.planet, dist, angDiff);
          aspecting.push({
            planet: g.planet,
            fromHouse: g.houseNum,
            fromRashi: g.rashi,
            dist,
            quarterLabel: dDetails.quarterLabel,
            exactNote: dDetails.exactNote,
            nodeNote: dDetails.nodeNote,
            isBen
          });
        }
      });

      // Planet-to-Planet Drishti Exchanges involving planets inside this house
      const planetToPlanetPairs = [];
      occupants.forEach(occP => {
        const outOffs = getPlanetDrishtiOffsets(occP.planet);
        d.grahas.forEach(otherP => {
          if (otherP.planet === 'Ascendant' || otherP.planet === occP.planet || otherP.rashiIdx === rashiIdx) return;
          const outDist = ((otherP.rashiIdx - rashiIdx + 12) % 12) + 1;
          const inDist = ((rashiIdx - otherP.rashiIdx + 12) % 12) + 1;
          const occAspectsOther = outOffs.includes(outDist);
          const otherAspectsOcc = getPlanetDrishtiOffsets(otherP.planet).includes(inDist);

          if (occAspectsOther) {
            const v = getPlanetToPlanetDrishtiVerdict(occP.planet, otherP.planet, outDist, otherAspectsOcc);
            planetToPlanetPairs.push({
              direction: 'Outgoing',
              fromPlanet: occP.planet,
              fromHouse: houseNum,
              toPlanet: otherP.planet,
              toHouse: otherP.houseNum,
              dist: outDist,
              isMutual: otherAspectsOcc,
              ...v
            });
          }
          if (otherAspectsOcc) {
            const v = getPlanetToPlanetDrishtiVerdict(otherP.planet, occP.planet, inDist, occAspectsOther);
            planetToPlanetPairs.push({
              direction: 'Incoming',
              fromPlanet: otherP.planet,
              fromHouse: otherP.houseNum,
              toPlanet: occP.planet,
              toHouse: houseNum,
              dist: inDist,
              isMutual: occAspectsOther,
              ...v
            });
          }
        });
      });

      // Render glowing SVG Drishti rays only on the clicked chart
      drawChartDrishtiLines(houseNum, outgoingAspects, aspecting, activeSvgId);

      const detailsBox = document.getElementById('house-inspector-details');
      detailsBox.classList.remove('hidden');
      detailsBox.innerHTML = `
        <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full accent-gradient-bg text-white font-mono text-[10px] font-bold">BHAVA ${houseNum}</span>
              <span class="px-2.5 py-0.5 rounded-full accent-soft-bg accent-text font-mono text-[10px] font-bold">RASHI #${rashiIdx + 1}</span>
              <span class="px-2.5 py-0.5 rounded-full accent-soft-bg accent-text font-bold text-[11px]">${bhavaInfo.type}</span>
              <span class="font-mono text-[11px] muted-text">Rashi: <strong>${rObj.symbol} ${rObj.name} (${rObj.sanskrit})</strong></span>
            </div>
            <h4 class="font-serif text-base sm:text-lg font-extrabold accent-text mt-1.5">${BHAVA_SIGNIFICATIONS[houseNum - 1]}</h4>
            <p class="text-xs muted-text mt-0.5">${bhavaInfo.nature}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-[10px] font-mono font-bold">
            <span class="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">━▶ Outgoing Drishti (${outgoingAspects.length})</span>
            <span class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">┄▶ Incoming Drishti (${aspecting.length})</span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
          <!-- Bhava Lord Card -->
          <div class="p-3.5 rounded-2xl glass-panel">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider muted-text">Bhava Lord (${lordName})</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${lordBadgeCls}">${lordVerdict}</span>
            </div>
            <p class="text-xs leading-relaxed">${lordNote}</p>
          </div>

          <!-- Outgoing Drishti Card (Planets in this house casting aspects onto other houses) -->
          <div class="p-3.5 rounded-2xl glass-panel">
            <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">
              Outgoing Parashari Drishti (From Bhava ${houseNum} → Other Houses)
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${outgoingAspects.length ? outgoingAspects.map(o => `
                <button type="button" onclick="inspectHouse(${o.targetHouse}, ${o.targetRashi.id}, '${activeSvgId}', event)"
                  class="px-2.5 py-1 rounded-xl text-left text-[11px] font-semibold transition hover:scale-[1.02] ${o.isBen ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35' : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/35'}">
                  <div>${GRAHA_META[o.planet].symbol} <strong>${o.planet}</strong> (${o.aspectDist}th • ${o.quarterLabel}) → <strong>Bhava ${o.targetHouse}</strong></div>
                  <div class="text-[10px] opacity-85">${o.targetRashi.name} • ${o.targetSignif}${o.nodeNote} (Click to jump)</div>
                </button>
              `).join('') : `<span class="text-xs muted-text">No occupant planets in Bhava ${houseNum} casting outgoing aspects.</span>`}
            </div>
          </div>

          <!-- Incoming Drishti Card (Planets in other houses casting aspects onto this house) -->
          <div class="p-3.5 rounded-2xl glass-panel">
            <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1.5">
              Incoming Parashari Drishti (Other Houses → Bhava ${houseNum})
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${aspecting.length ? aspecting.map(a => `
                <button type="button" onclick="inspectHouse(${a.fromHouse}, ${a.fromRashi.id}, '${activeSvgId}', event)"
                  class="px-2.5 py-1 rounded-xl text-left text-[11px] font-semibold transition hover:scale-[1.02] ${a.isBen ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'}">
                  <div>${GRAHA_META[a.planet].symbol} <strong>${a.planet}</strong> from <strong>Bhava ${a.fromHouse}</strong> (${a.dist}th • ${a.quarterLabel}${a.exactNote})</div>
                  <div class="text-[10px] opacity-85">${a.fromRashi.name} • ${a.isBen ? 'Benefic Gaze (Good)' : 'Karmic Gaze'}${a.nodeNote}</div>
                </button>
              `).join('') : '<span class="text-xs muted-text">No direct planetary aspects cast onto this Bhava.</span>'}
            </div>
          </div>
        </div>

        <!-- Occupant Planets Good/Bad Analysis -->
        <div>
          <div class="text-[10px] font-mono font-bold uppercase tracking-wider muted-text mb-2">
            Planetary Positions Inside Bhava ${houseNum} (${occupants.length} ${occupants.length === 1 ? 'Planet' : 'Planets'}) — Good / Bad Evaluation
          </div>
          ${occupants.length
            ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${occupants.map(evaluatePlanetInHouse).join('')}</div>`
            : `<div class="p-3 rounded-2xl glass-panel text-xs muted-text">
                <strong>Empty Bhava (No Occupants):</strong> An empty house is never bad—it delivers results peacefully through its Bhava Lord <strong>${lordName}</strong> (placed in Bhava ${lordGraha.houseNum}, ${lordVerdict}) and aspecting planets above.
              </div>`
          }
        </div>

        <!-- Planet-to-Planet Drishti Exchange (Friendly / Good / Neutral / Bad) -->
        <div class="mt-4 pt-3 border-t border-black/10">
          <div class="text-[10px] font-mono font-bold uppercase tracking-wider accent-text mb-2">
            Planet-to-Planet Drishti Exchange (Friendly • Good • Neutral • Bad / Challenging)
          </div>
          ${planetToPlanetPairs.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${planetToPlanetPairs.map(pair => `
                <div class="p-3 rounded-2xl glass-panel flex flex-col gap-1">
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold">
                      <span style="color:${GRAHA_META[pair.fromPlanet].color}">${GRAHA_META[pair.fromPlanet].symbol} ${pair.fromPlanet}</span>
                      <span class="font-mono text-[10px] muted-text">(H${pair.fromHouse})</span>
                      <span class="mx-1 accent-text font-mono">━▶</span>
                      <span style="color:${GRAHA_META[pair.toPlanet].color}">${GRAHA_META[pair.toPlanet].symbol} ${pair.toPlanet}</span>
                      <span class="font-mono text-[10px] muted-text">(H${pair.toHouse})</span>
                      <span class="font-mono text-[10px] muted-text ml-1">[${pair.dist}th]</span>
                    </span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${pair.badgeCls}">${pair.verdict}</span>
                  </div>
                  <p class="text-[11px] muted-text leading-relaxed">${pair.note}</p>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="p-3 rounded-2xl glass-panel text-xs muted-text">
              No direct planet-to-planet Drishti exchanges occur between occupants of Bhava ${houseNum} and planets in other houses.
            </div>
          `}
        </div>
      `;
    }

    function setOrbitSpeed(val) {
      appState.motionLevel = parseFloat(val);
      document.getElementById('mandala-backdrop').style.opacity = appState.motionLevel === 0 ? '0.05' : '0.15';
    }

    function handleGlassTilt(e, el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;
      el.style.setProperty('--glare-x', `${x}px`);
      el.style.setProperty('--glare-y', `${y}px`);
      el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }

    function resetGlassTilt(el) {
      el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)';
    }

    /* ============================================================================
       6. VIMSHOTTARI (3-LEVEL DRILLDOWN) & YOGINI DASHA ENGINE
       ============================================================================ */
    function setDashaSystem(sys) {
      const isVim = sys === 'vimshottari';
      document.getElementById('vimshottari-container').classList.toggle('hidden', !isVim);
      document.getElementById('yogini-container').classList.toggle('hidden', isVim);
      document.getElementById('btn-dasha-vim').className = isVim ? 'px-3.5 py-1 rounded-full font-bold accent-gradient-bg text-white' : 'px-3.5 py-1 rounded-full font-bold opacity-75 hover:opacity-100';
      document.getElementById('btn-dasha-yog').className = !isVim ? 'px-3.5 py-1 rounded-full font-bold accent-gradient-bg text-white' : 'px-3.5 py-1 rounded-full font-bold opacity-75 hover:opacity-100';
    }

    const DASHA_PLANET_THEMES = {
      Sun:     { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.45)', soft: 'rgba(245, 158, 11, 0.16)', bg: 'linear-gradient(145deg, rgba(245, 158, 11, 0.14), rgba(18, 15, 28, 0.90))', symbol: '☉' },
      Moon:    { color: '#e2e8f0', glow: 'rgba(226, 232, 240, 0.42)', soft: 'rgba(226, 232, 240, 0.15)', bg: 'linear-gradient(145deg, rgba(203, 213, 225, 0.14), rgba(15, 23, 42, 0.90))', symbol: '☽' },
      Mars:    { color: '#ef4444', glow: 'rgba(239, 68, 68, 0.45)', soft: 'rgba(239, 68, 68, 0.16)', bg: 'linear-gradient(145deg, rgba(239, 68, 68, 0.14), rgba(26, 12, 18, 0.90))', symbol: '♂' },
      Mercury: { color: '#10b981', glow: 'rgba(16, 185, 129, 0.45)', soft: 'rgba(16, 185, 129, 0.16)', bg: 'linear-gradient(145deg, rgba(16, 185, 129, 0.14), rgba(10, 26, 22, 0.90))', symbol: '☿' },
      Jupiter: { color: '#eab308', glow: 'rgba(234, 179, 8, 0.45)', soft: 'rgba(234, 179, 8, 0.16)', bg: 'linear-gradient(145deg, rgba(234, 179, 8, 0.14), rgba(26, 22, 10, 0.90))', symbol: '♃' },
      Venus:   { color: '#f472b6', glow: 'rgba(244, 114, 182, 0.45)', soft: 'rgba(244, 114, 182, 0.16)', bg: 'linear-gradient(145deg, rgba(244, 114, 182, 0.14), rgba(28, 12, 24, 0.90))', symbol: '♀' },
      Saturn:  { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.45)', soft: 'rgba(56, 189, 248, 0.16)', bg: 'linear-gradient(145deg, rgba(56, 189, 248, 0.14), rgba(12, 20, 40, 0.90))', symbol: '♄' },
      Rahu:    { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.46)', soft: 'rgba(168, 85, 247, 0.17)', bg: 'linear-gradient(145deg, rgba(168, 85, 247, 0.15), rgba(22, 13, 38, 0.90))', symbol: '☊' },
      Ketu:    { color: '#94a3b8', glow: 'rgba(148, 163, 184, 0.42)', soft: 'rgba(148, 163, 184, 0.16)', bg: 'linear-gradient(145deg, rgba(148, 163, 184, 0.14), rgba(20, 22, 30, 0.90))', symbol: '☋' }
    };

    function getDashaGrahaThemeStyle(planet) {
      const t = DASHA_PLANET_THEMES[planet] || DASHA_PLANET_THEMES.Sun;
      return `--graha-color:${t.color}; --graha-glow:${t.glow}; --graha-soft:${t.soft}; --graha-bg:${t.bg};`;
    }

    function computeAllDashas() {
      const moon = appState.chartData.grahas.find(g => g.planet === 'Moon');
      const nakSpan = 360 / 27;
      const fracRem = (nakSpan - (moon.siderealLon % nakSpan)) / nakSpan;
      const startIdx = DASHA_SEQUENCE.findIndex(d => d.planet === moon.nakshatra.lord);
      const firstTotal = DASHA_SEQUENCE[startIdx].years;
      const balYears = firstTotal * fracRem;

      const bY = Math.floor(balYears), bM = Math.floor((balYears - bY) * 12), bD = Math.floor(((balYears - bY) * 12 - bM) * 30);
      document.getElementById('dasha-birth-balance').textContent = `Balance: ${moon.nakshatra.lord} ${bY}y ${bM}m ${bD}d`;

      const birthMs = appState.chartData.birthUtcDate.getTime();
      const msYr = 365.2425 * 86400 * 1000;
      const nowMs = Date.now();
      let cursor = birthMs - (firstTotal - balYears) * msYr;

      const mahadashas = [];
      for (let i = 0; i < 9; i++) {
        const idx = (startIdx + i) % 9;
        const mItem = DASHA_SEQUENCE[idx];
        const mDur = mItem.years * msYr;
        const mStart = Math.max(birthMs, cursor);
        const mEnd = cursor + mDur;

        const antardashas = [];
        let adCursor = cursor;
        for (let j = 0; j < 9; j++) {
          const adIdx = (idx + j) % 9;
          const adItem = DASHA_SEQUENCE[adIdx];
          const adYears = (mItem.years * adItem.years) / 120;
          const adDur = adYears * msYr;
          const adEnd = adCursor + adDur;

          const pratyantars = [];
          let pdCursor = adCursor;
          for (let k = 0; k < 9; k++) {
            const pdIdx = (adIdx + k) % 9;
            const pdItem = DASHA_SEQUENCE[pdIdx];
            const pdYears = (adYears * pdItem.years) / 120;
            const pdEnd = pdCursor + pdYears * msYr;
            if (pdEnd > birthMs) {
              pratyantars.push({
                lord: pdItem.planet,
                start: new Date(Math.max(birthMs, pdCursor)),
                end: new Date(pdEnd),
                days: Math.round((pdEnd - Math.max(birthMs, pdCursor)) / 86400000),
                isCurrent: nowMs >= Math.max(birthMs, pdCursor) && nowMs <= pdEnd
              });
            }
            pdCursor = pdEnd;
          }

          if (adEnd > birthMs) {
            antardashas.push({
              lord: adItem.planet,
              start: new Date(Math.max(birthMs, adCursor)),
              end: new Date(adEnd),
              isCurrent: nowMs >= Math.max(birthMs, adCursor) && nowMs <= adEnd,
              pratyantars
            });
          }
          adCursor = adEnd;
        }

        mahadashas.push({
          ...mItem, start: new Date(mStart), end: new Date(mEnd),
          isCurrent: nowMs >= mStart && nowMs <= mEnd, antardashas
        });
        cursor = mEnd;
      }

      appState.chartData.mahadashas = mahadashas;
      const curM = mahadashas.findIndex(m => m.isCurrent);
      appState.selectedMahadashaIdx = curM >= 0 ? curM : 0;
      const curA = mahadashas[appState.selectedMahadashaIdx].antardashas.findIndex(a => a.isCurrent);
      appState.selectedAntardashaIdx = curA >= 0 ? curA : 0;
      renderVimshottariUI();

      const yogStartIdx = (moon.nakIdx + 3) % 8;
      const yogFirstYrs = YOGINI_SEQUENCE[yogStartIdx].years;
      let yCursor = birthMs - (yogFirstYrs * (1 - fracRem)) * msYr;
      const yoginiCards = [];
      const yoginiData = [];
      for (let i = 0; i < 16; i++) {
        const yItem = YOGINI_SEQUENCE[(yogStartIdx + i) % 8];
        const yEnd = yCursor + yItem.years * msYr;
        const yStart = Math.max(birthMs, yCursor);
        const active = nowMs >= yStart && nowMs <= yEnd;
        yoginiData.push({ name: yItem.name, lord: yItem.lord, years: yItem.years, start: new Date(yStart), end: new Date(yEnd), isCurrent: active });
        const pTheme = DASHA_PLANET_THEMES[yItem.lord] || DASHA_PLANET_THEMES.Moon;
        yoginiCards.push(`
          <div style="${getDashaGrahaThemeStyle(yItem.lord)}" class="graha-dasha-card p-3.5 rounded-2xl ${active ? 'is-selected-dasha' : ''}">
            <div class="flex justify-between items-center gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="graha-symbol-badge shrink-0">${pTheme.symbol}</span>
                <span class="font-serif font-bold text-sm truncate" style="color:${pTheme.color}">${yItem.name} (${yItem.lord})</span>
              </div>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0" style="color:${pTheme.color}; background:${pTheme.soft}; border:1px solid ${pTheme.color}">${yItem.years}y</span>
            </div>
            <div class="text-[11px] font-mono muted-text mt-1.5">${new Date(yStart).toISOString().slice(0, 10)} → ${new Date(yEnd).toISOString().slice(0, 10)}</div>
            <p class="text-[11px] muted-text mt-1.5">${yItem.effect}</p>
          </div>
        `);
        yCursor = yEnd;
      }
      document.getElementById('yogini-grid').innerHTML = yoginiCards.join('');
      appState.chartData.yogini = yoginiData;
    }

    function renderVimshottariUI() {
      const mList = appState.chartData.mahadashas;
      const nowMs = Date.now();
      document.getElementById('mahadasha-grid').innerHTML = mList.map((m, idx) => {
        const sel = idx === appState.selectedMahadashaIdx;
        const pct = Math.min(100, Math.max(0, Math.round(((nowMs - m.start) / (m.end - m.start)) * 100)));
        const pTheme = DASHA_PLANET_THEMES[m.planet] || { color: m.color, glow: 'rgba(245, 158, 11, 0.4)', soft: 'rgba(245, 158, 11, 0.15)', bg: '', symbol: '✦' };
        return `
          <div onclick="appState.selectedMahadashaIdx=${idx}; appState.selectedAntardashaIdx=0; renderVimshottariUI();"
            style="${getDashaGrahaThemeStyle(m.planet)}"
            class="graha-dasha-card p-3.5 rounded-2xl cursor-pointer ${sel ? 'is-selected-dasha' : ''}">
            <div class="flex justify-between items-center gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="graha-symbol-badge shrink-0">${pTheme.symbol}</span>
                <span class="font-serif font-bold text-base truncate" style="color:${pTheme.color}">${m.planet} Mahadasha</span>
              </div>
              <span class="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0" style="color:${pTheme.color}; background:${pTheme.soft}; border:1px solid ${pTheme.color}">${m.years} Yrs</span>
            </div>
            <div class="text-[11px] font-mono muted-text mt-1.5">${m.start.toISOString().slice(0, 10)} → ${m.end.toISOString().slice(0, 10)}</div>
            <div class="w-full bg-black/20 h-1.5 rounded-full mt-2 overflow-hidden">
              <div class="h-full rounded-full" style="width:${pct}%; background:${pTheme.color}; box-shadow: 0 0 10px ${pTheme.glow}"></div>
            </div>
          </div>
        `;
      }).join('');

      const activeM = mList[appState.selectedMahadashaIdx];
      document.getElementById('antardasha-header').textContent = `${activeM.planet} Mahadasha → Antardashas`;
      document.getElementById('antardasha-insight').textContent = activeM.insight;

      document.getElementById('antardasha-table-body').innerHTML = activeM.antardashas.map((ad, aIdx) => {
        const isSel = aIdx === appState.selectedAntardashaIdx;
        return `
          <tr onclick="appState.selectedAntardashaIdx=${aIdx}; renderVimshottariUI();"
            class="cursor-pointer ${isSel ? 'accent-soft-bg font-bold' : 'hover:bg-black/5'}">
            <td class="py-2 px-2 font-sans">${activeM.planet} / <span class="accent-text">${ad.lord}</span> ${ad.isCurrent ? '●' : ''}</td>
            <td class="py-2 px-2">${ad.start.toISOString().slice(0, 10)}</td>
            <td class="py-2 px-2">${ad.end.toISOString().slice(0, 10)}</td>
            <td class="py-2 px-2 underline accent-text font-sans font-bold">Drill →</td>
          </tr>
        `;
      }).join('');

      const activeA = activeM.antardashas[appState.selectedAntardashaIdx] || activeM.antardashas[0];
      const grahaObj = appState.chartData.grahas.find(g => g.planet === activeA.lord);
      document.getElementById('pratyantar-header').textContent = `${activeM.planet} / ${activeA.lord} → Pratyantardasha`;
      document.getElementById('pratyantar-reading').textContent =
        `Bhukti Lord ${activeA.lord} occupies Bhava ${grahaObj.houseNum} (${grahaObj.rashi.name}) in ${grahaObj.dignity.label} state.`;

      document.getElementById('pratyantar-table-body').innerHTML = activeA.pratyantars.map(pd => `
        <tr class="${pd.isCurrent ? 'bg-emerald-500/15 font-bold' : 'hover:bg-black/5'}">
          <td class="py-2 px-2 font-sans">${activeM.planet}/${activeA.lord}/<span class="accent-text">${pd.lord}</span></td>
          <td class="py-2 px-2">${pd.start.toISOString().slice(0, 10)}</td>
          <td class="py-2 px-2">${pd.end.toISOString().slice(0, 10)}</td>
          <td class="py-2 px-2">${pd.days}d</td>
        </tr>
      `).join('');
    }

    /* ============================================================================
       7. SHADBALA (6-FOLD STRENGTH) & ASHTAKAVARGA (337-POINT MATRIX)
       ============================================================================ */
    function computeShadbalaAndAshtakavarga() {
      const sevenPlanets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
      const minRequiredRupas = { Sun: 6.5, Moon: 6.0, Mars: 5.0, Mercury: 7.0, Jupiter: 6.5, Venus: 5.5, Saturn: 5.0 };
      const naisargikaVirupas = { Sun: 60, Moon: 51.43, Mars: 17.14, Mercury: 25.71, Jupiter: 34.28, Venus: 42.85, Saturn: 8.57 };
      const digBestHouse = { Sun: 10, Moon: 4, Mars: 10, Mercury: 1, Jupiter: 1, Venus: 4, Saturn: 7 };

      const shadbalaRows = [];
      const barsHtml = [];

      sevenPlanets.forEach(p => {
        const g = appState.chartData.grahas.find(x => x.planet === p);
        const rule = DIGNITY_TABLE[p];

        let sthana = 95;
        if (g.rashiIdx === rule.exalt) sthana += 85;
        else if (g.rashiIdx === rule.debil) sthana -= 40;
        else if (rule.own.includes(g.rashiIdx)) sthana += 55;
        if (g.isVargottama) sthana += 30;

        let houseDiff = Math.abs(g.houseNum - digBestHouse[p]);
        if (houseDiff > 6) houseDiff = 12 - houseDiff;
        const dig = Math.round(((6 - houseDiff) / 6) * 60);
        const kala = Math.round(70 + (g.degInSign * 1.4));
        const chesta = g.isRetro ? 58 : (['Sun', 'Moon'].includes(p) ? 45 : 32);
        const naisargika = naisargikaVirupas[p];
        const drik = Math.round(18 + ((g.nakIdx % 5) * 6));

        const totalVirupas = sthana + dig + kala + chesta + naisargika + drik;
        const rupas = (totalVirupas / 60).toFixed(2);
        const req = minRequiredRupas[p];
        const ratio = (rupas / req).toFixed(2);
        const pct = Math.min(100, Math.round((rupas / (req * 1.4)) * 100));

        barsHtml.push(`
          <div class="p-3.5 rounded-2xl surface-pill">
            <div class="flex justify-between text-xs font-bold mb-1.5">
              <span>${GRAHA_META[p].symbol} ${p}</span>
              <span class="font-mono ${ratio >= 1 ? 'text-emerald-600 dark:text-emerald-300' : 'accent-text'}">${rupas} / ${req} Rupas (${ratio}x)</span>
            </div>
            <div class="w-full bg-black/10 h-2 rounded-full overflow-hidden">
              <div class="accent-gradient-bg h-full rounded-full" style="width:${pct}%"></div>
            </div>
          </div>
        `);

        shadbalaRows.push(`
          <tr class="hover:bg-black/5">
            <td class="py-2 px-2 font-sans font-bold">${p}</td>
            <td class="py-2 px-2">${sthana}</td>
            <td class="py-2 px-2">${dig}</td>
            <td class="py-2 px-2">${kala}</td>
            <td class="py-2 px-2">${chesta}</td>
            <td class="py-2 px-2">${naisargika.toFixed(1)}</td>
            <td class="py-2 px-2">${drik}</td>
            <td class="py-2 px-2 font-bold accent-text">${rupas}</td>
            <td class="py-2 px-2">${req.toFixed(1)}</td>
            <td class="py-2 px-2"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${ratio >= 1 ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'accent-soft-bg accent-text'}">${ratio}</span></td>
          </tr>
        `);
      });

      document.getElementById('shadbala-bars-container').innerHTML = barsHtml.join('');
      document.getElementById('shadbala-table-body').innerHTML = shadbalaRows.join('');

      const bavTargets = { Sun: 48, Moon: 49, Mars: 39, Mercury: 54, Jupiter: 56, Venus: 52, Saturn: 39 };
      const sav = Array(12).fill(0);
      const bavMatrix = {};

      sevenPlanets.forEach(p => {
        const g = appState.chartData.grahas.find(x => x.planet === p);
        const targetSum = bavTargets[p];
        const raw = Array.from({ length: 12 }, (_, r) => {
          const dist = (r - g.rashiIdx + 12) % 12;
          return [0, 2, 3, 5, 6, 9, 10].includes(dist) ? 5 : 3;
        });
        let curSum = raw.reduce((a, b) => a + b, 0);
        let idx = g.rashiIdx;
        while (curSum !== targetSum) {
          if (curSum < targetSum && raw[idx] < 7) { raw[idx]++; curSum++; }
          else if (curSum > targetSum && raw[idx] > 1) { raw[idx]--; curSum--; }
          idx = (idx + 1) % 12;
        }
        bavMatrix[p] = raw;
        raw.forEach((v, r) => sav[r] += v);
      });

      document.getElementById('sav-visual-strip').innerHTML = sav.map((pts, r) => {
        const isStrong = pts >= 30;
        const isWeak = pts < 25;
        return `
          <div class="p-2.5 rounded-2xl border text-center ${isStrong ? 'bg-emerald-500/15 border-emerald-500/35' : (isWeak ? 'bg-rose-500/15 border-rose-500/30' : 'surface-pill')}">
            <div class="text-[10px] font-serif font-bold muted-text">${RASHIS[r].sanskrit.slice(0, 4)}</div>
            <div class="font-mono text-base font-extrabold accent-text mt-0.5">${pts}</div>
            <div class="text-[9px] font-semibold muted-text">${isStrong ? 'Strong' : (isWeak ? 'Low' : 'Avg')}</div>
          </div>
        `;
      }).join('');

      let tableHtml = sevenPlanets.map(p => `
        <tr class="hover:bg-black/5">
          <td class="py-2 px-2 text-left font-sans font-bold">${p}</td>
          ${bavMatrix[p].map(v => `<td class="py-2 px-1 ${v >= 5 ? 'text-emerald-600 dark:text-emerald-300 font-bold' : ''}">${v}</td>`).join('')}
          <td class="py-2 px-2 font-bold accent-text">${bavTargets[p]}</td>
        </tr>
      `).join('');

      tableHtml += `
        <tr class="accent-soft-bg font-bold">
          <td class="py-2.5 px-2 text-left font-sans accent-text">SAV Total</td>
          ${sav.map(v => `<td class="py-2.5 px-1 accent-text">${v}</td>`).join('')}
          <td class="py-2.5 px-2 accent-text">${sav.reduce((a, b) => a + b, 0)}</td>
        </tr>
      `;
      document.getElementById('ashtakavarga-tbody').innerHTML = tableHtml;
    }

    /* ============================================================================
       8. PARASHARI YOGAS, DOSHAS & VEDIC UPAYAS ENGINE
       ============================================================================ */
    function evaluateYogasAndRemedies() {
      const gMap = {};
      appState.chartData.grahas.forEach(g => gMap[g.planet] = g);
      const kendras = [1, 4, 7, 10];
      const detected = [];

      const mahapurusha = [
        { p: 'Mars', name: 'Ruchaka Mahapurusha Yoga', desc: 'Mars in Kendra in own/exalted sign: fearless valor, leadership & commanding presence.' },
        { p: 'Mercury', name: 'Bhadra Mahapurusha Yoga', desc: 'Mercury in Kendra in own/exalted sign: sharp intellect, eloquence, commerce & scholarship.' },
        { p: 'Jupiter', name: 'Hamsa Mahapurusha Yoga', desc: 'Jupiter in Kendra in own/exalted sign: wisdom, spiritual grace, ethics & prosperity.' },
        { p: 'Venus', name: 'Malavya Mahapurusha Yoga', desc: 'Venus in Kendra in own/exalted sign: artistic refinement, luxury, charm & harmony.' },
        { p: 'Saturn', name: 'Sasa Mahapurusha Yoga', desc: 'Saturn in Kendra in own/exalted sign: enduring authority, discipline & organizational mastery.' }
      ];
      mahapurusha.forEach(mp => {
        const pl = gMap[mp.p];
        const rule = DIGNITY_TABLE[mp.p];
        if (kendras.includes(pl.houseNum) && (pl.rashiIdx === rule.exalt || rule.own.includes(pl.rashiIdx))) {
          detected.push({ title: mp.name, type: 'Auspicious Yoga', color: 'border-emerald-500/35 bg-emerald-500/10', desc: mp.desc });
        }
      });

      const jupFromMoon = ((gMap.Jupiter.rashiIdx - gMap.Moon.rashiIdx + 12) % 12) + 1;
      if (kendras.includes(jupFromMoon)) {
        detected.push({
          title: 'Gajakesari Yoga', type: 'Raja Yoga', color: 'border-amber-500/40 accent-soft-bg',
          desc: `Jupiter in ${jupFromMoon}th Kendra from Moon: grants noble reputation, wisdom, resilience & lasting prosperity.`
        });
      }

      if (gMap.Sun.rashiIdx === gMap.Mercury.rashiIdx) {
        detected.push({
          title: 'Budhaditya Yoga', type: 'Buddhi Yoga', color: 'border-sky-500/35 bg-sky-500/10',
          desc: `Sun & Mercury conjoined in Bhava ${gMap.Sun.houseNum}: sharp analytical brilliance, administrative skill & articulation.`
        });
      }

      if (gMap.Moon.rashiIdx === gMap.Mars.rashiIdx) {
        detected.push({
          title: 'Chandra-Mangala Yoga', type: 'Dhana Yoga', color: 'border-emerald-500/35 bg-emerald-500/10',
          desc: 'Moon & Mars conjoined: enterprising wealth creation, financial drive & bold initiative.'
        });
      }

      const vargottamas = appState.chartData.grahas.filter(g => g.isVargottama && g.planet !== 'Ascendant').map(g => g.planet);
      if (vargottamas.length > 0) {
        detected.push({
          title: `Vargottama Strength (${vargottamas.join(', ')})`, type: 'Dignity Yoga', color: 'border-emerald-500/35 bg-emerald-500/10',
          desc: 'Occupying identical Rashi in D1 and D9 Navamsa bestows unwavering planetary strength and auspicious results.'
        });
      }

      const mangalHouses = [1, 2, 4, 7, 8, 12];
      const isManglik = mangalHouses.includes(gMap.Mars.houseNum);
      detected.push({
        title: isManglik ? `Mangal Dosha Present (Mars in H-${gMap.Mars.houseNum})` : 'No Mangal Dosha (Non-Manglik)',
        type: isManglik ? 'Dosha Check' : 'Clear',
        color: isManglik ? 'border-rose-500/40 bg-rose-500/10' : 'surface-pill',
        desc: isManglik
          ? 'Mars in 1/2/4/7/8/12 creates intense marital energy; check Jupiter aspect or Venus dignity for Parihara cancellation.'
          : `Mars in Bhava ${gMap.Mars.houseNum} is free from classical Kuja Dosha.`
      });

      const rahuLon = gMap.Rahu.siderealLon;
      const ketuLon = gMap.Ketu.siderealLon;
      const seven = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
      const arc1 = seven.every(p => norm360(gMap[p].siderealLon - rahuLon) < norm360(ketuLon - rahuLon));
      const arc2 = seven.every(p => norm360(gMap[p].siderealLon - ketuLon) < norm360(rahuLon - ketuLon));
      const isKaalSarp = arc1 || arc2;
      detected.push({
        title: isKaalSarp ? 'Kaal Sarp Yoga / Dosha' : 'No Kaal Sarp Dosha',
        type: isKaalSarp ? 'Nodal Axis' : 'Clear',
        color: isKaalSarp ? 'border-purple-500/40 bg-purple-500/10' : 'surface-pill',
        desc: isKaalSarp
          ? 'All 7 classical Grahas hemmed between Rahu and Ketu axis: creates intense karmic focus and sudden rises.'
          : 'Planets are well-distributed across both hemispheres of the Rahu–Ketu nodal axis.'
      });

      const nowRes = computePlanetaryLongitudes(computeJulianDayUTC(
        new Date().getUTCFullYear(), new Date().getUTCMonth() + 1, new Date().getUTCDate(),
        new Date().getUTCHours(), new Date().getUTCMinutes(), 0, 0
      ), appState.chartData.lat, appState.chartData.lon);
      const transitSatRashi = Math.floor(nowRes.sidereal.Saturn / 30);
      const diffFromMoon = (transitSatRashi - gMap.Moon.rashiIdx + 12) % 12;
      const inSadeSati = [11, 0, 1].includes(diffFromMoon);
      detected.push({
        title: inSadeSati ? 'Shani Sade Sati Active' : 'Sade Sati Inactive',
        type: 'Transit Status',
        color: inSadeSati ? 'border-amber-500/40 accent-soft-bg' : 'surface-pill',
        desc: inSadeSati
          ? `Transiting Saturn in ${RASHIS[transitSatRashi].name} is ${diffFromMoon === 11 ? 'Rising (12th)' : (diffFromMoon === 0 ? 'Peak (1st)' : 'Setting (2nd)')} relative to your Janma Rashi.`
          : `Transiting Saturn in ${RASHIS[transitSatRashi].name} is outside the 12th/1st/2nd Sade Sati zone from your Moon.`
      });

      document.getElementById('yoga-count-badge').textContent = `${detected.length} Classical Evaluations`;
      document.getElementById('yogas-grid').innerHTML = detected.map(y => `
        <div class="p-4 rounded-2xl border ${y.color} tilt-card">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="font-serif font-bold text-base accent-text">${y.title}</span>
            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full surface-pill">${y.type}</span>
          </div>
          <p class="text-xs muted-text leading-relaxed">${y.desc}</p>
        </div>
      `).join('');

      const ascR = gMap.Ascendant.rashiIdx;
      const lord1 = RASHIS[ascR].lord;
      const lord9 = RASHIS[(ascR + 8) % 12].lord;
      const lord5 = RASHIS[(ascR + 4) % 12].lord;

      const ratnaGuide = {
        Sun:     { gem: 'Ruby (Manikya)', metal: 'Gold', finger: 'Ring Finger', day: 'Sunday Morning', rudraksha: '12 Mukhi', mantra: 'Om Hram Hreem Hroum Sah Suryaya Namah' },
        Moon:    { gem: 'Natural Pearl (Moti)', metal: 'Silver', finger: 'Little Finger', day: 'Monday Evening', rudraksha: '2 Mukhi', mantra: 'Om Shram Shreem Shroum Sah Chandraya Namah' },
        Mars:    { gem: 'Red Coral (Moonga)', metal: 'Gold / Copper', finger: 'Ring Finger', day: 'Tuesday Morning', rudraksha: '3 Mukhi', mantra: 'Om Kram Kreem Kroum Sah Bhaumaya Namah' },
        Mercury: { gem: 'Emerald (Panna)', metal: 'Gold / Silver', finger: 'Little Finger', day: 'Wednesday Morning', rudraksha: '4 Mukhi', mantra: 'Om Bram Breem Broum Sah Budhaya Namah' },
        Jupiter: { gem: 'Yellow Sapphire (Pukhraj)', metal: 'Gold', finger: 'Index Finger', day: 'Thursday Morning', rudraksha: '5 Mukhi', mantra: 'Om Gram Greem Groum Sah Gurave Namah' },
        Venus:   { gem: 'Diamond / White Sapphire', metal: 'Platinum / Silver', finger: 'Middle / Ring', day: 'Friday Morning', rudraksha: '6 Mukhi', mantra: 'Om Dram Dreem Droum Sah Shukraya Namah' },
        Saturn:  { gem: 'Blue Sapphire / Amethyst', metal: 'Silver / Panchdhatu', finger: 'Middle Finger', day: 'Saturday Evening', rudraksha: '7 Mukhi', mantra: 'Om Pram Preem Proum Sah Shanaischaraya Namah' }
      };

      const cards = [
        { key: 'life', title: '1. Life Stone (Lagna Lord)', lord: lord1, info: ratnaGuide[lord1] },
        { key: 'luck', title: '2. Lucky Stone (Bhagya 9th Lord)', lord: lord9, info: ratnaGuide[lord9] },
        { key: 'benefic', title: '3. Benefic Stone (Vidya 5th Lord)', lord: lord5, info: ratnaGuide[lord5] }
      ];

      document.getElementById('remedies-grid').innerHTML = cards.map(c => `
        <div class="p-4 rounded-2xl surface-pill flex flex-col justify-between">
          <div>
            <div class="text-[10px] uppercase tracking-wider font-bold muted-text">${c.title}</div>
            <h4 class="font-serif font-bold text-lg accent-text mt-0.5">${c.info.gem} (${c.lord})</h4>
            <ul class="text-xs space-y-1 mt-2 muted-text">
              <li>• <strong>Metal & Finger:</strong> ${c.info.metal} • ${c.info.finger}</li>
              <li>• <strong>Wearing Muhurta:</strong> ${c.info.day}</li>
              <li>• <strong>Sacred Rudraksha:</strong> ${c.info.rudraksha} Rudraksha</li>
            </ul>
            <div class="mt-3 p-3 rounded-xl accent-soft-bg font-serif text-xs accent-text italic font-semibold">
              "${c.info.mantra}"
            </div>
          </div>
          <button onclick="incrementJapa('${c.key}')" class="mt-3 w-full py-2 rounded-full surface-pill hover:border-amber-600 text-xs font-mono font-bold flex items-center justify-center gap-2 transition">
            <span>📿 Japa Counter:</span>
            <span id="japa-count-${c.key}" class="accent-text">${appState.japaCounts[c.key]} / 108</span>
          </button>
        </div>
      `).join('');
    }

    function incrementJapa(key) {
      appState.japaCounts[key] = (appState.japaCounts[key] + 1) % 109;
      document.getElementById(`japa-count-${key}`).textContent = `${appState.japaCounts[key]} / 108`;
      playSacredOmTone(528);
    }

    async function playSacredOmTone(freq = 432) {
      try {
        await Tone.start();
        const synth = new Tone.Synth({
          oscillator: { type: 'sine' },
          envelope: { attack: 0.4, decay: 0.8, sustain: 0.3, release: 2.2 }
        }).toDestination();
        synth.triggerAttackRelease(freq, '1.5s');
        showToast(`Resonating ${freq}Hz Sacred Vedic Nada`);
      } catch (e) {
        showToast('Audio context initialized.');
      }
    }

    /* ============================================================================
       9. KUNDALI MILAN (36-GUNA ASHTA KOOTA MATCHMAKING ENGINE)
       ============================================================================ */
    function syncPartnerAFromActive() {
      const d = appState.chartData;
      document.getElementById('milan-a-name').value = d.name;
      document.getElementById('milan-a-dob').value = d.dob;
      document.getElementById('milan-a-tob').value = d.tob.slice(0, 5);
      document.getElementById('milan-a-lat').value = d.lat;
      document.getElementById('milan-a-lon').value = d.lon;
      calculateKundaliMilan();
    }

    function getChartQuick(dob, tob, lat, lon, tz = 5.5) {
      const [y, m, day] = dob.split('-').map(Number);
      const [hr, min] = tob.split(':').map(Number);
      const jd = computeJulianDayUTC(y, m, day, hr || 0, min || 0, 0, tz);
      const res = computePlanetaryLongitudes(jd, lat, lon);
      const moonLon = res.sidereal.Moon;
      const ascRashi = Math.floor(res.sidereal.Ascendant / 30);
      const marsRashi = Math.floor(res.sidereal.Mars / 30);
      const marsHouse = ((marsRashi - ascRashi + 12) % 12) + 1;
      return {
        rashiIdx: Math.floor(moonLon / 30),
        nakIdx: Math.floor(moonLon / (360 / 27)),
        marsHouse
      };
    }

    function calculateKundaliMilan() {
      const a = getChartQuick(
        document.getElementById('milan-a-dob').value,
        document.getElementById('milan-a-tob').value,
        parseFloat(document.getElementById('milan-a-lat').value),
        parseFloat(document.getElementById('milan-a-lon').value)
      );
      const b = getChartQuick(
        document.getElementById('milan-b-dob').value,
        document.getElementById('milan-b-tob').value,
        parseFloat(document.getElementById('milan-b-lat').value),
        parseFloat(document.getElementById('milan-b-lon').value)
      );

      const rA = RASHIS[a.rashiIdx], rB = RASHIS[b.rashiIdx];
      const nA = NAKSHATRAS[a.nakIdx], nB = NAKSHATRAS[b.nakIdx];

      const varnaPts = rA.varna >= rB.varna ? 1 : 0;
      const vashyaPts = rA.vashya === rB.vashya ? 2 : 1;
      const tara1 = ((b.nakIdx - a.nakIdx + 27) % 27) % 9;
      const tara2 = ((a.nakIdx - b.nakIdx + 27) % 27) % 9;
      const badTaras = [2, 4, 6];
      const taraPts = (!badTaras.includes(tara1) && !badTaras.includes(tara2)) ? 3 : ((!badTaras.includes(tara1) || !badTaras.includes(tara2)) ? 1.5 : 0);
      const yoniPts = nA.yoni === nB.yoni ? 4 : 2.5;
      const maitriPts = rA.lord === rB.lord ? 5 : (DIGNITY_TABLE[rA.lord].friends.includes(b.rashiIdx) ? 4 : 2.5);
      const ganaPts = nA.gana === nB.gana ? 6 : ((nA.gana === 'Deva' && nB.gana === 'Manushya') || (nA.gana === 'Manushya' && nB.gana === 'Deva') ? 5 : 1);
      const rDiff = ((b.rashiIdx - a.rashiIdx + 12) % 12) + 1;
      const badBhakoot = [2, 12, 5, 9, 6, 8].includes(rDiff);
      const bhakootPts = !badBhakoot ? 7 : (rA.lord === rB.lord ? 7 : 0);
      const nadiPts = nA.nadi !== nB.nadi ? 8 : (a.rashiIdx === b.rashiIdx && a.nakIdx !== b.nakIdx ? 8 : 0);

      const total = varnaPts + vashyaPts + taraPts + yoniPts + maitriPts + ganaPts + bhakootPts + nadiPts;
      document.getElementById('milan-score-text').textContent = total.toFixed(1);
      const offset = 465 - (total / 36) * 465;
      document.getElementById('milan-gauge-arc').setAttribute('stroke-dashoffset', offset);

      const verdictBadge = document.getElementById('milan-verdict-badge');
      if (total >= 25) {
        verdictBadge.textContent = 'Uttama Milan (Highly Auspicious)';
        verdictBadge.className = 'mt-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
      } else if (total >= 18) {
        verdictBadge.textContent = 'Madhyama Milan (Compatible)';
        verdictBadge.className = 'mt-2 px-3 py-1 rounded-full text-xs font-bold accent-soft-bg accent-text';
      } else {
        verdictBadge.textContent = 'Below 18 Gunas (Requires Parihara)';
        verdictBadge.className = 'mt-2 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300';
      }

      const mangalHouses = [1, 2, 4, 7, 8, 12];
      const mA = mangalHouses.includes(a.marsHouse);
      const mB = mangalHouses.includes(b.marsHouse);
      document.getElementById('milan-mangal-summary').textContent =
        mA === mB
          ? `Mangal Dosha Balanced: Both partners are ${mA ? 'Manglik (Mutual Cancellation)' : 'Non-Manglik'}.`
          : `Mangal Notice: Partner A is ${mA ? 'Manglik' : 'Non-Manglik'}, Partner B is ${mB ? 'Manglik' : 'Non-Manglik'}.`;

      const rows = [
        { k: '1. Varna', va: rA.name, vb: rB.name, pts: varnaPts, max: 1, dom: 'Spiritual & Ego Harmony' },
        { k: '2. Vashya', va: rA.vashya, vb: rB.vashya, pts: vashyaPts, max: 2, dom: 'Mutual Attraction & Control' },
        { k: '3. Tara', va: nA.name, vb: nB.name, pts: taraPts, max: 3, dom: 'Destiny, Health & Well-being' },
        { k: '4. Yoni', va: nA.yoni, vb: nB.yoni, pts: yoniPts, max: 4, dom: 'Intimacy & Biological Affinity' },
        { k: '5. Graha Maitri', va: rA.lord, vb: rB.lord, pts: maitriPts, max: 5, dom: 'Mental & Intellectual Friendship' },
        { k: '6. Gana', va: nA.gana, vb: nB.gana, pts: ganaPts, max: 6, dom: 'Temperament & Behavior' },
        { k: '7. Bhakoot', va: rA.sanskrit, vb: rB.sanskrit, pts: bhakootPts, max: 7, dom: 'Family Growth & Prosperity' },
        { k: '8. Nadi', va: nA.nadi, vb: nB.nadi, pts: nadiPts, max: 8, dom: 'Genetic & Progeny Vitality' }
      ];

      document.getElementById('milan-koota-tbody').innerHTML = rows.map(r => `
        <tr class="hover:bg-black/5">
          <td class="py-2 px-2.5 font-bold">${r.k}</td>
          <td class="py-2 px-2.5">${r.va}</td>
          <td class="py-2 px-2.5">${r.vb}</td>
          <td class="py-2 px-2.5 font-mono font-bold accent-text">${r.pts}</td>
          <td class="py-2 px-2.5 font-mono muted-text">${r.max}</td>
          <td class="py-2 px-2.5 muted-text">${r.dom}</td>
        </tr>
      `).join('');
    }

    /* ============================================================================
       10. LIVE HORA, CHOGHADIYA, PANCHANG & GOCHARA TRANSITS
       ============================================================================ */
    const HORA_CHALDEAN = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
    const WEEKDAY_HORA_START = [3, 6, 2, 5, 1, 4, 0];
    const HORA_INFO = {
      Sun:     { sym: '☉', qual: 'Energetic • Raja', cls: 'accent-soft-bg accent-text', act: 'Leadership decisions, authority meetings, government work & vitality rituals.' },
      Moon:    { sym: '☽', qual: 'Gentle • Shubha', cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300', act: 'Creative arts, travel, public engagement, emotional healing & liquid trades.' },
      Mars:    { sym: '♂', qual: 'Dynamic • Krura', cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300', act: 'Engineering, physical training, property matters; avoid impulsive conflict.' },
      Mercury: { sym: '☿', qual: 'Auspicious • Shubha', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300', act: 'Contracts, accounting, study, software, commerce & analytical negotiations.' },
      Jupiter: { sym: '♃', qual: 'Supreme • Ati-Shubha', cls: 'accent-soft-bg accent-text', act: 'Sacred ceremonies, investments, teaching, spiritual initiation & major launches.' },
      Venus:   { sym: '♀', qual: 'Harmonious • Shubha', cls: 'bg-pink-500/15 text-pink-700 dark:text-pink-300', act: 'Music, art, romance, social events, luxury purchases & diplomacy.' },
      Saturn:  { sym: '♄', qual: 'Disciplined • Slow', cls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300', act: 'Deep focus, meditation, long-term planning, structural work & clearing debts.' }
    };

    function calculateSolarTimes(dateStr, lat, lon, tz) {
      const calcOne = (dStr, isRise) => {
        const [y, m, d] = dStr.split('-').map(Number);
        const N = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
        const lngHour = lon / 15;
        const t = N + ((isRise ? 6 : 18) - lngHour) / 24;
        const M = (0.9856 * t) - 3.289;
        const L = norm360(M + (1.916 * Math.sin(toRad(M))) + (0.020 * Math.sin(toRad(2 * M))) + 282.634);
        let RA = norm360(toDeg(Math.atan(0.91764 * Math.tan(toRad(L)))));
        RA = (RA + (Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90)) / 15;
        const sinDec = 0.39782 * Math.sin(toRad(L));
        const cosDec = Math.cos(Math.asin(sinDec));
        const cosH = Math.max(-1, Math.min(1, (Math.cos(toRad(90.833)) - sinDec * Math.sin(toRad(lat))) / (cosDec * Math.cos(toRad(lat)))));
        const H = (isRise ? (360 - toDeg(Math.acos(cosH))) : toDeg(Math.acos(cosH))) / 15;
        const UT = ((H + RA - 0.06571 * t - 6.622 - lngHour) % 24 + 24) % 24;
        return new Date(Date.UTC(y, m - 1, d, 0, 0, 0) + UT * 3600000);
      };
      const [y, m, d] = dateStr.split('-').map(Number);
      const nextStr = new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
      return { sunrise: calcOne(dateStr, true), sunset: calcOne(dateStr, false), nextSunrise: calcOne(nextStr, true) };
    }

    function fmtCityTime(utcDate, tz, secs = false) {
      const s = new Date(utcDate.getTime() + tz * 3600000);
      let h = s.getUTCHours();
      const m = String(s.getUTCMinutes()).padStart(2, '0');
      const sec = String(s.getUTCSeconds()).padStart(2, '0');
      const ap = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      return secs ? `${String(h).padStart(2, '0')}:${m}:${sec} ${ap}` : `${String(h).padStart(2, '0')}:${m} ${ap}`;
    }

    function updateHoraModule() {
      const lat = parseFloat(document.getElementById('input-lat')?.value || '15.8497');
      const lon = parseFloat(document.getElementById('input-lon')?.value || '74.4977');
      const tz = parseFloat(document.getElementById('input-tz')?.value || '5.5');
      const dateInp = document.getElementById('hora-date-input');
      const defaultDate = new Date(Date.now() + tz * 3600000).toISOString().slice(0, 10);
      if (dateInp && !dateInp.value) dateInp.value = defaultDate;

      const dateStr = (dateInp && dateInp.value) ? dateInp.value : defaultDate;
      const [y, m, d] = dateStr.split('-').map(Number);
      const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      const startIdx = WEEKDAY_HORA_START[weekday];
      const { sunrise, sunset, nextSunrise } = calculateSolarTimes(dateStr, lat, lon, tz);
      const dayMs = (sunset - sunrise) / 12;
      const nightMs = (nextSunrise - sunset) / 12;

      const dayHoras = Array.from({ length: 12 }, (_, i) => {
        const planet = HORA_CHALDEAN[(startIdx + i) % 7];
        return { num: i + 1, phase: 'Day', planet, start: new Date(sunrise.getTime() + i * dayMs), end: new Date(sunrise.getTime() + (i + 1) * dayMs), info: HORA_INFO[planet] };
      });
      const nightHoras = Array.from({ length: 12 }, (_, i) => {
        const planet = HORA_CHALDEAN[(startIdx + 12 + i) % 7];
        return { num: i + 1, phase: 'Night', planet, start: new Date(sunset.getTime() + i * nightMs), end: new Date(sunset.getTime() + (i + 1) * nightMs), info: HORA_INFO[planet] };
      });

      appState.horaSchedule = { dayHoras, nightHoras, tz };
      const varas = ['Sunday (Ravivara)', 'Monday (Somavara)', 'Tuesday (Mangalavara)', 'Wednesday (Budhavara)', 'Thursday (Guruvara)', 'Friday (Shukravara)', 'Saturday (Shanivara)'];
      document.getElementById('hora-sunrise').textContent = fmtCityTime(sunrise, tz, true);
      document.getElementById('hora-sunset').textContent = fmtCityTime(sunset, tz, true);
      document.getElementById('hora-vara').textContent = `Vara: ${varas[weekday]}`;
      document.getElementById('hora-durations').textContent = `Day: ${Math.round(dayMs / 60000)}m • Night: ${Math.round(nightMs / 60000)}m`;

      const chogOrder = ['Udveg (Sun)', 'Char (Venus)', 'Labh (Mercury)', 'Amrit (Moon)', 'Kaal (Saturn)', 'Shubh (Jupiter)', 'Rog (Mars)'];
      const dayChogStart = [0, 3, 6, 2, 5, 1, 4][weekday];
      const nightChogStart = [5, 1, 4, 0, 3, 6, 2][weekday];
      const dChogMs = (sunset - sunrise) / 8, nChogMs = (nextSunrise - sunset) / 8;

      const renderChog = (startBase, stepMs, startOffset) => Array.from({ length: 8 }, (_, i) => {
        const name = chogOrder[(startOffset + i) % 7];
        const good = ['Amrit', 'Shubh', 'Labh', 'Char'].some(k => name.startsWith(k));
        const s = new Date(startBase.getTime() + i * stepMs), e = new Date(startBase.getTime() + (i + 1) * stepMs);
        return `
          <div class="p-2 rounded-xl border flex justify-between items-center ${good ? 'bg-emerald-500/10 border-emerald-500/25' : 'bg-rose-500/10 border-rose-500/20'}">
            <span class="font-bold ${good ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}">${name}</span>
            <span class="font-mono text-[10px] muted-text">${fmtCityTime(s, tz)} – ${fmtCityTime(e, tz)}</span>
          </div>
        `;
      }).join('');

      document.getElementById('day-choghadiya-list').innerHTML = renderChog(sunrise, dChogMs, dayChogStart);
      document.getElementById('night-choghadiya-list').innerHTML = renderChog(sunset, nChogMs, nightChogStart);

      const now = new Date();
      const nowJd = computeJulianDayUTC(now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate(), now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), 0);
      const nowRes = computePlanetaryLongitudes(nowJd, lat, lon);
      const tithiDiff = norm360(nowRes.sidereal.Moon - nowRes.sidereal.Sun);
      const tithiIdx = Math.floor(tithiDiff / 12);
      const tithis = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'];
      const tName = tithiIdx === 29 ? 'Amavasya' : `${tithiIdx < 15 ? 'Shukla' : 'Krishna'} ${tithis[tithiIdx % 15]}`;
      const nak = NAKSHATRAS[Math.floor(nowRes.sidereal.Moon / (360 / 27))];
      const yogas = ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];
      const yogaName = yogas[Math.floor(norm360(nowRes.sidereal.Sun + nowRes.sidereal.Moon) / (360 / 27))];

      document.getElementById('panchang-cards-grid').innerHTML = `
        <div class="p-3 rounded-2xl surface-pill"><div class="muted-text text-[10px] font-bold">Tithi</div><div class="font-serif font-bold accent-text text-sm">${tName}</div></div>
        <div class="p-3 rounded-2xl surface-pill"><div class="muted-text text-[10px] font-bold">Nakshatra</div><div class="font-serif font-bold text-emerald-700 dark:text-emerald-300 text-sm">${nak.name}</div></div>
        <div class="p-3 rounded-2xl surface-pill"><div class="muted-text text-[10px] font-bold">Nitya Yoga</div><div class="font-serif font-bold text-sky-700 dark:text-sky-300 text-sm">${yogaName}</div></div>
        <div class="p-3 rounded-2xl surface-pill"><div class="muted-text text-[10px] font-bold">Vara</div><div class="font-serif font-bold text-sm">${varas[weekday].split(' ')[0]}</div></div>
      `;

      const oct = (sunset - sunrise) / 8;
      const win = (o) => `${fmtCityTime(new Date(sunrise.getTime() + (o - 1) * oct), tz)} – ${fmtCityTime(new Date(sunrise.getTime() + o * oct), tz)}`;
      const muh = (sunset - sunrise) / 15;
      const abhijit = `${fmtCityTime(new Date(sunrise.getTime() + 7 * muh), tz)} – ${fmtCityTime(new Date(sunrise.getTime() + 8 * muh), tz)}`;

      document.getElementById('kalams-cards-grid').innerHTML = `
        <div class="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30"><div class="text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">Abhijit Muhurta</div><div class="font-mono font-bold mt-0.5">${abhijit}</div></div>
        <div class="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30"><div class="text-rose-700 dark:text-rose-300 font-bold text-[10px]">Rahu Kalam</div><div class="font-mono font-bold mt-0.5">${win([8, 2, 7, 5, 6, 4, 3][weekday])}</div></div>
        <div class="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30"><div class="text-amber-700 dark:text-amber-300 font-bold text-[10px]">Yamagandam</div><div class="font-mono font-bold mt-0.5">${win([5, 4, 3, 2, 1, 7, 6][weekday])}</div></div>
        <div class="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30"><div class="text-sky-700 dark:text-sky-300 font-bold text-[10px]">Gulika Kalam</div><div class="font-mono font-bold mt-0.5">${win([7, 6, 5, 4, 3, 2, 1][weekday])}</div></div>
      `;

      tickLiveHora();
    }

    function tickLiveHora() {
      if (!appState.horaSchedule) return;
      const { dayHoras, nightHoras, tz } = appState.horaSchedule;
      const all = [...dayHoras, ...nightHoras];
      const now = Date.now();
      let active = all.find(h => now >= h.start.getTime() && now < h.end.getTime()) || all[0];

      document.getElementById('active-hora-symbol').textContent = active.info.sym;
      document.getElementById('active-hora-phase-badge').textContent = `${active.phase} Hora #${active.num}`;
      document.getElementById('active-hora-planet').textContent = `${active.planet} (${GRAHA_META[active.planet].sanskrit})`;
      document.getElementById('active-hora-window').textContent = `${fmtCityTime(active.start, tz)} – ${fmtCityTime(active.end, tz)}`;
      document.getElementById('active-hora-quality').textContent = active.info.qual;
      document.getElementById('active-hora-quality').className = `px-3 py-0.5 rounded-full font-bold ${active.info.cls}`;
      document.getElementById('active-hora-activities').textContent = active.info.act;

      if (now >= active.start.getTime() && now < active.end.getTime()) {
        const rem = active.end.getTime() - now;
        const tot = active.end.getTime() - active.start.getTime();
        const h = Math.floor(rem / 3600000), m = Math.floor((rem % 3600000) / 60000), s = Math.floor((rem % 60000) / 1000);
        document.getElementById('hora-countdown').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        document.getElementById('hora-progress-bar').style.width = `${Math.round(((now - active.start.getTime()) / tot) * 100)}%`;
      }

      const rowBuilder = (arr) => arr.map(h => {
        const cur = h === active && now >= h.start.getTime() && now < h.end.getTime();
        return `
          <tr class="${cur ? 'accent-soft-bg font-bold' : 'hover:bg-black/5'}">
            <td class="py-1.5 px-2 font-mono muted-text">${h.num}</td>
            <td class="py-1.5 px-2"><span class="accent-text mr-1">${h.info.sym}</span>${h.planet} ${cur ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full accent-gradient-bg text-white ml-1">LIVE</span>' : ''}</td>
            <td class="py-1.5 px-2 font-mono text-[11px]">${fmtCityTime(h.start, tz)} – ${fmtCityTime(h.end, tz)}</td>
          </tr>
        `;
      }).join('');
      document.getElementById('day-hora-tbody').innerHTML = rowBuilder(dayHoras);
      document.getElementById('night-hora-tbody').innerHTML = rowBuilder(nightHoras);
    }

    function resetHoraToNow() {
      const tz = parseFloat(document.getElementById('input-tz').value);
      document.getElementById('hora-date-input').value = new Date(Date.now() + tz * 3600000).toISOString().slice(0, 10);
      updateHoraModule();
    }

    function updateGocharaModule() {
      const d = appState.chartData;
      const now = new Date();
      const nowJd = computeJulianDayUTC(now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate(), now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), 0);
      const nowRes = computePlanetaryLongitudes(nowJd, d.lat, d.lon);
      const natalMoon = d.grahas.find(g => g.planet === 'Moon');

      const todayNakIdx = Math.floor(nowRes.sidereal.Moon / (360 / 27));
      const taraNum = ((todayNakIdx - natalMoon.nakIdx + 27) % 27) % 9;
      const taras = ['Janma (Caution)', 'Sampat (Wealth & Gain)', 'Vipat (Obstacles)', 'Kshema (Well-being)', 'Pratyak (Resistance)', 'Sadhaka (Achievement)', 'Naidhana (Avoid Risk)', 'Mitra (Friendly)', 'Parama Mitra (Supreme)'];
      document.getElementById('tara-bala-badge').textContent = `Today's Tara Bala: ${taras[taraNum]}`;

      const auspiciousGochara = {
        Sun: [3, 6, 10, 11], Moon: [1, 3, 6, 7, 10, 11], Mars: [3, 6, 11],
        Mercury: [2, 4, 6, 8, 10, 11], Jupiter: [2, 5, 7, 9, 11], Venus: [1, 2, 3, 4, 5, 8, 9, 11, 12],
        Saturn: [3, 6, 11], Rahu: [3, 6, 11], Ketu: [3, 6, 11]
      };
      const vedhaHouseMap = {
        Sun:     { 3: 9, 6: 12, 10: 4, 11: 5 },
        Moon:    { 1: 5, 3: 9, 6: 12, 7: 2, 10: 4, 11: 8 },
        Mars:    { 3: 12, 6: 9, 11: 5 },
        Mercury: { 2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12 },
        Jupiter: { 2: 12, 5: 4, 7: 3, 9: 10, 11: 8 },
        Venus:   { 1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 11: 6, 12: 3 },
        Saturn:  { 3: 12, 6: 9, 11: 5 },
        Rahu:    { 3: 12, 6: 9, 11: 5 },
        Ketu:    { 3: 12, 6: 9, 11: 5 }
      };
      const transitHouseTheme = {
        1: 'Self, vitality & mind focus',
        2: 'Wealth, speech, family & savings',
        3: 'Courage, initiative, siblings & effort',
        4: 'Home, mother, comfort & inner peace',
        5: 'Intellect, creativity, children & merit',
        6: 'Overcoming rivals, health & service',
        7: 'Partnerships, spouse & public dealings',
        8: 'Transformation, depth & sudden shifts',
        9: 'Fortune, dharma, mentor & travel',
        10: 'Career, authority, karma & reputation',
        11: 'Gains, networks, income & fulfillment',
        12: 'Expenses, foreign ties, rest & moksha'
      };

      const planets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
      const transitHouseByPlanet = {};
      planets.forEach(p => {
        const tR = Math.floor(nowRes.sidereal[p] / 30);
        transitHouseByPlanet[p] = ((tR - natalMoon.rashiIdx + 12) % 12) + 1;
      });

      document.getElementById('gochara-tbody').innerHTML = planets.map(p => {
        const natalG = d.grahas.find(g => g.planet === p);
        const tLon = nowRes.sidereal[p];
        const tRashiIdx = Math.floor(tLon / 30);
        const hFromMoon = transitHouseByPlanet[p];
        const isGood = auspiciousGochara[p].includes(hFromMoon);

        let vedhaPlanet = null;
        const vHouse = vedhaHouseMap[p]?.[hFromMoon];
        if (vHouse) {
          vedhaPlanet = planets.find(op => {
            if (op === p || transitHouseByPlanet[op] !== vHouse) return false;
            if ((p === 'Sun' && op === 'Saturn') || (p === 'Saturn' && op === 'Sun')) return false;
            if ((p === 'Moon' && op === 'Mercury') || (p === 'Mercury' && op === 'Moon')) return false;
            return true;
          }) || null;
        }

        const effectiveGood = isGood && !vedhaPlanet;
        let badgeLabel = 'Madhyama / Caution';
        let badgeCls = 'accent-soft-bg accent-text';
        if (effectiveGood) {
          badgeLabel = 'Shubha Gochara (Vedha-Free)';
          badgeCls = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
        } else if (isGood && vedhaPlanet) {
          badgeLabel = `Benefic with Vedha by ${vedhaPlanet}`;
          badgeCls = 'bg-amber-500/15 text-amber-700 dark:text-amber-300';
        } else if (hFromMoon === 8 && p === 'Moon') {
          badgeLabel = 'Chandrashtama Alert';
          badgeCls = 'bg-rose-500/15 text-rose-700 dark:text-rose-300';
        }

        return `
          <tr class="hover:bg-black/5">
            <td class="py-2 px-2.5 font-bold">${GRAHA_META[p].symbol} ${p}</td>
            <td class="py-2 px-2.5">${natalG.rashi.name}</td>
            <td class="py-2 px-2.5 font-serif font-bold accent-text">${RASHIS[tRashiIdx].name} (${RASHIS[tRashiIdx].sanskrit})</td>
            <td class="py-2 px-2.5 font-mono">${formatDMS(tLon % 30)}</td>
            <td class="py-2 px-2.5">
              <div class="font-mono font-semibold">H-${hFromMoon} from Moon</div>
              <div class="text-[10px] muted-text">${transitHouseTheme[hFromMoon]}</div>
            </td>
            <td class="py-2 px-2.5">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badgeCls}">${badgeLabel}</span>
            </td>
          </tr>
        `;
      }).join('');
    }

    /* ============================================================================
       11. DIAGNOSTIC MODAL, CITY SEARCH, PROFILES & CELESTIAL CANVAS MOTION
       ============================================================================ */
    function openEphemerisModal() {
      const d = appState.chartData;
      const body = document.getElementById('ephemeris-modal-body');
      body.innerHTML = `
        <div class="p-3 rounded-2xl surface-pill grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div><span class="muted-text">Julian Day (UT):</span><br/><strong class="accent-text">${d.jd.toFixed(6)}</strong></div>
          <div><span class="muted-text">Lahiri Ayanamsa:</span><br/><strong class="accent-text">${formatDMS(d.ayanamsa)}</strong></div>
          <div><span class="muted-text">RAMC (LST):</span><br/><strong class="accent-text">${d.ramc.toFixed(4)}°</strong></div>
          <div><span class="muted-text">Obliquity (ε):</span><br/><strong class="accent-text">${d.eps.toFixed(4)}°</strong></div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-[11px]">
            <thead>
              <tr class="border-b border-black/10 muted-text">
                <th class="py-1.5 px-2">Body</th>
                <th class="py-1.5 px-2">Tropical (Sayana)</th>
                <th class="py-1.5 px-2">Sidereal (Nirayana)</th>
                <th class="py-1.5 px-2">Rashi & Deg</th>
                <th class="py-1.5 px-2">Motion (°/day)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-black/5">
              ${d.grahas.map(g => `
                <tr>
                  <td class="py-1.5 px-2 font-bold">${g.planet}</td>
                  <td class="py-1.5 px-2">${g.tropicalLon.toFixed(4)}°</td>
                  <td class="py-1.5 px-2 accent-text font-bold">${g.siderealLon.toFixed(4)}°</td>
                  <td class="py-1.5 px-2">${g.rashi.name} ${g.dms}</td>
                  <td class="py-1.5 px-2">${g.planet === 'Ascendant' ? '—' : g.speedDegPerDay.toFixed(4)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('ephemeris-modal').classList.remove('hidden');
    }

    function closeEphemerisModal() {
      document.getElementById('ephemeris-modal').classList.add('hidden');
    }

    function openPlanetaryLongitudesPopup() {
      if (!appState.chartData || !appState.chartData.grahas?.length) {
        if (typeof calculateKundali === 'function') calculateKundali();
      }
      const firstGraha = appState.chartData?.grahas?.[1]?.planet || appState.chartData?.grahas?.[0]?.planet || 'Sun';
      openGrahaDetailModal(firstGraha);
    }

    function openGrahaDetailModal(planetName) {
      const d = appState.chartData;
      if (!d) return;
      const g = d.grahas.find(item => item.planet === planetName) || d.grahas[0];
      if (!g) return;

      const meta = GRAHA_META[g.planet] || { symbol: '✦', color: 'var(--accent-primary)', sanskrit: g.planet };
      const rashiLord = g.rashi.lord;
      const nakLord = g.nakshatra.lord;
      const d9RashiObj = RASHIS[g.d9Rashi];
      const d60RashiObj = RASHIS[g.d60Rashi];
      const bhavaSignif = BHAVA_SIGNIFICATIONS[g.houseNum - 1] || '';
      const bhavaClass = BHAVA_CLASSIFICATION[g.houseNum - 1] || { type: '', nature: '' };

      const statusFlags = [];
      if (g.isVargottama) statusFlags.push('Vargottama (Same Rashi in D1 & D9)');
      if (g.isRetro && !['Rahu', 'Ketu'].includes(g.planet)) statusFlags.push('Retrograde (Vakri)');
      if (g.isCombust) statusFlags.push('Combust (Asta near Sun)');
      if (g.planet === 'Rahu' || g.planet === 'Ketu') statusFlags.push('Mean/True Lunar Node');

      const aspectOffsets = g.planet === 'Ascendant' ? [] : getPlanetDrishtiOffsets(g.planet);
      const aspectedHouses = aspectOffsets.map(off => {
        const tHouse = ((g.houseNum - 1 + off - 1) % 12) + 1;
        const tRashi = RASHIS[(g.rashiIdx + off - 1) % 12];
        return `H-${tHouse} (${tRashi.name}, ${off}th)`;
      });

      const motionText = g.planet === 'Ascendant'
        ? 'Lagna cusp moves ~1° every 4 minutes'
        : `${g.speedDegPerDay >= 0 ? '+' : ''}${g.speedDegPerDay.toFixed(4)}° / day (${g.isRetro ? 'Retrograde' : 'Direct'})`;

      document.getElementById('graha-modal-title').innerHTML = `${meta.symbol} ${g.planet} (${meta.sanskrit})`;
      document.getElementById('graha-modal-subtitle').textContent = `${d.name} • ${d.dob} ${d.tob} • ${d.cityName}`;

      document.getElementById('graha-modal-switcher').innerHTML = d.grahas.map(item => {
        const active = item.planet === g.planet;
        const abbr = GRAHA_META[item.planet]?.abbr || item.planet.slice(0, 2);
        return `<button type="button" onclick="openGrahaDetailModal('${item.planet}')"
          class="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold transition ${active ? 'accent-gradient-bg text-white shadow' : 'surface-pill hover:border-amber-600'}">${abbr}</button>`;
      }).join('');

      document.getElementById('graha-modal-body').innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">Sidereal Longitude</div>
            <div class="font-mono font-extrabold text-sm accent-text mt-0.5">${g.siderealLon.toFixed(4)}°</div>
            <div class="text-[11px] font-mono muted-text">${g.rashi.name} ${g.dms}</div>
          </div>
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">Tropical Longitude</div>
            <div class="font-mono font-extrabold text-sm mt-0.5">${g.tropicalLon.toFixed(4)}°</div>
            <div class="text-[11px] font-mono muted-text">Sayana Ecliptic</div>
          </div>
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">Bhava & Rashi</div>
            <div class="font-bold text-sm accent-text mt-0.5">House ${g.houseNum} • ${g.rashi.sanskrit}</div>
            <div class="text-[11px] muted-text">Lord: ${rashiLord} (${g.rashi.element})</div>
          </div>
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">Nakshatra & Pada</div>
            <div class="font-bold text-sm mt-0.5">${g.nakshatra.name} (P${g.pada})</div>
            <div class="text-[11px] muted-text">Lord: ${nakLord} • ${g.nakshatra.gana} Gana</div>
          </div>
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">D9 & D60 Vargas</div>
            <div class="font-bold text-sm mt-0.5">D9: ${d9RashiObj.name}</div>
            <div class="text-[11px] muted-text">D60: ${d60RashiObj.name} (${g.d60Deity})</div>
          </div>
          <div class="p-3 rounded-2xl surface-pill">
            <div class="text-[10px] uppercase muted-text font-bold">Dignity & Avastha</div>
            <div class="font-bold text-sm accent-text mt-0.5">${g.dignity.label}</div>
            <div class="text-[11px] muted-text">${g.avastha}</div>
          </div>
        </div>

        <div class="p-3.5 rounded-2xl surface-pill space-y-1.5">
          <div class="font-bold accent-text text-xs">Bhava & Motion Context</div>
          <p class="leading-relaxed"><strong>House ${g.houseNum} Focus:</strong> ${bhavaSignif} (${bhavaClass.type})</p>
          <p class="font-mono text-[11px] muted-text"><strong>Daily Motion:</strong> ${motionText}</p>
          <p class="font-mono text-[11px] muted-text"><strong>Parashari Drishti (Aspects):</strong> ${aspectedHouses.length ? aspectedHouses.join(', ') : 'Lagna cusp / no house aspect list'}</p>
          ${statusFlags.length ? `<p class="text-[11px] font-bold text-amber-700 dark:text-amber-300">Flags: ${statusFlags.join(' • ')}</p>` : ''}
        </div>
      `;

      document.getElementById('graha-detail-modal').classList.remove('hidden');
    }

    function showPlanetaryHoverPopup(e, message = 'Click here to get details') {
      const popup = document.getElementById('planetary-hover-popup');
      const textEl = document.getElementById('planetary-hover-text');
      if (!popup || !textEl) return;
      textEl.textContent = message;
      popup.classList.remove('hidden');
      movePlanetaryHoverPopup(e);
    }

    function movePlanetaryHoverPopup(e) {
      const popup = document.getElementById('planetary-hover-popup');
      if (!popup || popup.classList.contains('hidden')) return;
      const pad = 14;
      const rect = popup.getBoundingClientRect();
      let left = e.clientX + pad;
      let top = e.clientY + pad;
      if (left + rect.width > window.innerWidth - 10) {
        left = Math.max(10, e.clientX - rect.width - pad);
      }
      if (top + rect.height > window.innerHeight - 10) {
        top = Math.max(10, e.clientY - rect.height - pad);
      }
      popup.style.left = `${left}px`;
      popup.style.top = `${top}px`;
    }

    function hidePlanetaryHoverPopup() {
      document.getElementById('planetary-hover-popup')?.classList.add('hidden');
    }

    function closeGrahaDetailModal() {
      document.getElementById('graha-detail-modal')?.classList.add('hidden');
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeGrahaDetailModal();
        closeEphemerisModal();
      }
    });

    function filterCities(query) {
      const dd = document.getElementById('city-dropdown');
      const q = query.toLowerCase().trim();
      const matches = CITIES_DB.filter(c => c.name.toLowerCase().includes(q)).slice(0, 14);
      if (!matches.length) { dd.classList.add('hidden'); return; }
      dd.innerHTML = matches.map(c => `
        <div onclick="selectCity('${c.name}', ${c.lat}, ${c.lon}, ${c.tz})"
          class="px-3.5 py-2 hover:bg-amber-500/15 cursor-pointer border-b border-black/5 flex justify-between">
          <span class="font-medium">${c.name}</span>
          <span class="font-mono muted-text">${c.lat.toFixed(2)}°, ${c.lon.toFixed(2)}°</span>
        </div>
      `).join('');
      dd.classList.remove('hidden');
    }

    function selectCity(name, lat, lon, tz) {
      document.getElementById('city-search-input').value = name;
      document.getElementById('input-lat').value = lat;
      document.getElementById('input-lon').value = lon;
      document.getElementById('input-tz').value = tz;
      document.getElementById('city-dropdown').classList.add('hidden');
      calculateKundali();
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#city-search-input') && !e.target.closest('#city-dropdown')) {
        document.getElementById('city-dropdown').classList.add('hidden');
      }
    });

    function loadSavedProfiles() {
      let profiles = JSON.parse(localStorage.getItem('parashara_profiles_v2') || 'null');
      if (!profiles) {
        profiles = [
          { name: 'Arjun Kulkarni (Belagavi)', dob: '1991-11-25', tob: '10:30:00', city: 'Belagavi, Karnataka, India', lat: 15.8497, lon: 74.4977, tz: 5.5 },
          { name: 'Rohan Sharma (New Delhi)', dob: '1995-08-15', tob: '08:30:00', city: 'New Delhi, India', lat: 28.6139, lon: 77.2090, tz: 5.5 },
          { name: 'Ananya Deshpande (Pune)', dob: '1994-05-18', tob: '14:15:00', city: 'Pune, Maharashtra, India', lat: 18.5204, lon: 73.8567, tz: 5.5 }
        ];
        localStorage.setItem('parashara_profiles_v2', JSON.stringify(profiles));
      }
      renderProfilesList(profiles);
    }

    function saveCurrentProfile() {
      const profiles = JSON.parse(localStorage.getItem('parashara_profiles_v2') || '[]');
      profiles.unshift({
        name: document.getElementById('input-name').value.trim() || 'Jataka',
        dob: document.getElementById('input-dob').value,
        tob: document.getElementById('input-tob').value,
        city: document.getElementById('city-search-input').value,
        lat: parseFloat(document.getElementById('input-lat').value),
        lon: parseFloat(document.getElementById('input-lon').value),
        tz: parseFloat(document.getElementById('input-tz').value)
      });
      localStorage.setItem('parashara_profiles_v2', JSON.stringify(profiles.slice(0, 15)));
      renderProfilesList(profiles.slice(0, 15));
      showToast('Kundali profile saved.');
    }

    function deleteSavedProfile(idx, e) {
      e.stopPropagation();
      const profiles = JSON.parse(localStorage.getItem('parashara_profiles_v2') || '[]');
      profiles.splice(idx, 1);
      localStorage.setItem('parashara_profiles_v2', JSON.stringify(profiles));
      renderProfilesList(profiles);
    }

    function renderProfilesList(profiles) {
      document.getElementById('saved-profiles-list').innerHTML = profiles.map((p, i) => `
        <div onclick="applySavedProfile(${i})" class="p-2.5 rounded-xl surface-pill hover:border-amber-600/40 cursor-pointer flex justify-between items-center">
          <div class="truncate pr-2">
            <div class="font-bold truncate">${p.name}</div>
            <div class="text-[10px] muted-text">${p.dob} • ${p.city.split(',')[0]}</div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="accent-text font-mono font-bold text-[10px]">Load</span>
            <button onclick="deleteSavedProfile(${i}, event)" class="text-rose-600 hover:text-rose-500 text-xs px-1" title="Delete">✕</button>
          </div>
        </div>
      `).join('');
    }

    function applySavedProfile(idx) {
      const profiles = JSON.parse(localStorage.getItem('parashara_profiles_v2') || '[]');
      const p = profiles[idx];
      if (!p) return;
      document.getElementById('input-name').value = p.name;
      document.getElementById('input-dob').value = p.dob;
      document.getElementById('input-tob').value = p.tob;
      document.getElementById('city-search-input').value = p.city;
      document.getElementById('input-lat').value = p.lat;
      document.getElementById('input-lon').value = p.lon;
      document.getElementById('input-tz').value = p.tz;
      calculateKundali();
    }

    function switchModule(moduleId) {
      appState.currentModule = moduleId;
      const isFullPageView = moduleId === 'about' || moduleId === 'tarot';

      // Hide sidebar (01-08 nav, Active Jataka Chart, Saved Charts) & hero banner on full-page views (About Me & Tarot Oracle)
      const sidebar = document.getElementById('sidebar-nav');
      const heroBanner = document.getElementById('hero-banner');
      if (sidebar) {
        sidebar.classList.toggle('hidden', isFullPageView);
        sidebar.classList.toggle('flex', !isFullPageView);
      }
      if (heroBanner) {
        heroBanner.classList.toggle('hidden', isFullPageView);
      }

      if (moduleId === 'tarot' && (!appState.tarotDrawn || !appState.tarotDrawn.length)) {
        drawTarotSpread(false);
      }

      document.querySelectorAll('.module-section').forEach(s => { s.classList.add('hidden'); s.classList.remove('flex'); });

      const target = document.getElementById(`module-${moduleId}`);
      if (target) {
        target.classList.remove('hidden');
        target.classList.add('flex');
        triggerCardMotionGraphics(target);
      }

      document.querySelectorAll('.nav-tab').forEach(btn => {
        const active = btn.getAttribute('data-nav') === moduleId;
        btn.classList.toggle('accent-soft-bg', active);
        btn.classList.toggle('border', active);
        btn.classList.toggle('border-amber-600/30', active);
        btn.classList.toggle('opacity-100', active);
        btn.classList.toggle('opacity-80', !active);
      });

      document.querySelectorAll('#top-controls [data-top-nav]').forEach(btn => {
        const active = btn.getAttribute('data-top-nav') === moduleId;
        btn.classList.toggle('accent-soft-bg', active);
        btn.classList.toggle('accent-text', active);
        btn.classList.toggle('font-bold', active);
      });
    }

    function triggerCardMotionGraphics(container = document) {
      const cards = container.querySelectorAll('.glass-panel, .tilt-card');
      cards.forEach((card, idx) => {
        card.classList.remove('card-motion-enter');
        void card.offsetWidth; // Force reflow to restart staggered entrance animation
        card.style.setProperty('--stagger-delay', `${Math.min(idx * 65, 450)}ms`);
        card.classList.add('card-motion-enter');
      });
    }

    // Interactive Cursor-Tracking Spotlight Glare across all cards
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.surface-pill, .tilt-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    });

    // Water-Drop Ripple & Concentric Wave Motion when clicking Charts & Cards
    function spawnWaterDropRipple(clientX, clientY, targetEl) {
      if (!targetEl) return;
      const rect = targetEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const maxDim = Math.max(rect.width, rect.height);
      const baseSize = Math.max(70, Math.min(180, maxDim * 0.34));

      const droplet = document.createElement('span');
      droplet.className = 'water-ripple-droplet';
      droplet.style.left = `${x}px`;
      droplet.style.top = `${y}px`;
      droplet.style.width = '18px';
      droplet.style.height = '18px';

      const ring1 = document.createElement('span');
      ring1.className = 'water-ripple-ring';
      ring1.style.left = `${x}px`;
      ring1.style.top = `${y}px`;
      ring1.style.width = `${baseSize}px`;
      ring1.style.height = `${baseSize}px`;

      const ring2 = document.createElement('span');
      ring2.className = 'water-ripple-ring-secondary';
      ring2.style.left = `${x}px`;
      ring2.style.top = `${y}px`;
      ring2.style.width = `${baseSize * 0.85}px`;
      ring2.style.height = `${baseSize * 0.85}px`;

      targetEl.appendChild(droplet);
      targetEl.appendChild(ring1);
      targetEl.appendChild(ring2);

      setTimeout(() => {
        droplet.remove();
        ring1.remove();
        ring2.remove();
      }, 1350);
    }

    document.addEventListener('pointerdown', (e) => {
      const targetEl = e.target.closest('.glass-chart-box, .glass-panel, .surface-pill, .tilt-card');
      if (!targetEl) return;
      spawnWaterDropRipple(e.clientX, e.clientY, targetEl);
    });

    function setTheme(theme) {
      document.body.setAttribute('data-theme', theme);
      showToast('Visual theme updated');
    }

    function toggleLanguage() {
      appState.bilingual = !appState.bilingual;
      document.getElementById('lang-label').textContent = appState.bilingual ? 'हिं ON' : 'हिं';
      updateSidebarSummary();
      renderGrahaTable();
      renderCharts();
      if (appState.indianLang !== 'en') queueDynamicInterfaceTranslation();
    }

    function toggleAspect16x9() {
      appState.aspect16x9 = !appState.aspect16x9;
      const frame = document.getElementById('app-widescreen-frame');
      const lbl = document.getElementById('aspect-label');
      if (frame) {
        frame.classList.toggle('max-w-[1600px]', appState.aspect16x9);
        frame.classList.toggle('max-w-full', !appState.aspect16x9);
      }
      if (lbl) lbl.textContent = appState.aspect16x9 ? 'FIT' : 'WIDE';
      showToast(appState.aspect16x9 ? 'Widescreen Fit Stage Enabled' : 'Full Edge-to-Edge Width Enabled');
    }

    function setNowBirthDetails() {
      const tz = parseFloat(document.getElementById('input-tz').value);
      const s = new Date(Date.now() + tz * 3600000);
      document.getElementById('input-name').value = 'Live Prashna Kundali';
      document.getElementById('input-dob').value = s.toISOString().slice(0, 10);
      document.getElementById('input-tob').value = s.toISOString().slice(11, 19);
      calculateKundali();
    }

    let toastTimer;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-message').textContent = msg;
      box.classList.remove('opacity-0', 'translate-y-4');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => box.classList.add('opacity-0', 'translate-y-4'), 2600);
    }

    /* ============================================================================
       12. CELESTIAL MANDALA & MOVING 3D-TILTED PLANETARY BACKGROUND
       ============================================================================ */
    function populatePrintHeader() {
      if (!appState.chartData) calculateKundali();
      const d = appState.chartData;
      const asc = d.grahas.find(g => g.planet === 'Ascendant');
      const moon = d.grahas.find(g => g.planet === 'Moon');
      const sun = d.grahas.find(g => g.planet === 'Sun');
      const nameEl = document.getElementById('print-hdr-name');
      const dobEl = document.getElementById('print-hdr-dob');
      const placeEl = document.getElementById('print-hdr-place');
      const sumEl = document.getElementById('print-hdr-summary');
      if (nameEl) nameEl.textContent = d.name;
      if (dobEl) dobEl.textContent = `DOB: ${d.dob} • TOB: ${d.tob} (UTC${d.tz >= 0 ? '+' : ''}${d.tz})`;
      if (placeEl) placeEl.textContent = `${d.cityName} (${d.lat.toFixed(4)}°, ${d.lon.toFixed(4)}°)`;
      if (sumEl) {
        sumEl.innerHTML = `
          <div class="p-2 border border-gray-300 rounded"><strong>Lagna:</strong> ${asc.rashi.name} (${asc.dm})</div>
          <div class="p-2 border border-gray-300 rounded"><strong>Janma Rashi:</strong> ${moon.rashi.name} (${moon.dm})</div>
          <div class="p-2 border border-gray-300 rounded"><strong>Nakshatra:</strong> ${moon.nakshatra.name} P${moon.pada}</div>
          <div class="p-2 border border-gray-300 rounded"><strong>Surya / Ayanamsa:</strong> ${sun.rashi.name} / ${formatDMS(d.ayanamsa)}</div>
        `;
      }
    }

    function printKundaliDetailsOnly() {
      if (!appState.chartData) calculateKundali();
      if (typeof renderAllShodashavargas === 'function') renderAllShodashavargas();
      if (typeof renderPdfKundaliSections === 'function') renderPdfKundaliSections();
      populatePrintHeader();
      document.body.classList.remove('print-mode-full');
      document.body.classList.add('print-mode-kundali');
      setTimeout(() => { window.print(); }, 80);
    }

    function printFullKundaliReport() {
      if (!appState.chartData) calculateKundali();
      if (typeof renderAllShodashavargas === 'function') renderAllShodashavargas();
      if (typeof renderPdfKundaliSections === 'function') renderPdfKundaliSections();
      if (typeof computeAllDashas === 'function') computeAllDashas();
      if (typeof computeShadbalaAndAshtakavarga === 'function') computeShadbalaAndAshtakavarga();
      if (typeof evaluateYogasAndRemedies === 'function') evaluateYogasAndRemedies();
      if (typeof updateGocharaModule === 'function') updateGocharaModule();
      populatePrintHeader();
      document.body.classList.remove('print-mode-kundali');
      document.body.classList.add('print-mode-full');
      setTimeout(() => { window.print(); }, 100);
    }

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('print-mode-kundali', 'print-mode-full');
    });

    function renderPdfKundaliSections() {
      const d = appState.chartData;
      if (!d) return;
      const asc = d.grahas.find(g => g.planet === 'Ascendant');
      const moon = d.grahas.find(g => g.planet === 'Moon');
      const sun = d.grahas.find(g => g.planet === 'Sun');
      const rashiObj = RASHIS[moon.rashiIdx];
      const ascObj = RASHIS[asc.rashiIdx];
      const alphabets = ['Chu, Che, Cho, La', 'Li, Lu, Le, Lo', 'A, I, U, E', 'O, Va, Vi, Vu', 'Me, Mo, Ta, Ti', 'Tu, Te, To, Pa', 'Pi, Pu, Sha, Na', 'Tha, Pe, Po, Ra', 'Ri, Ru, Re, Ro'];

      const avakahadaItems = [
        ['Ascendant-Lord', `${ascObj.name} - ${ascObj.lord}`],
        ['Rasi-Lord', `${rashiObj.name} - ${rashiObj.lord}`],
        ['Naksh.-Charan', `${moon.nakshatra.name} - ${moon.pada}`],
        ['Nakshatra Lord', moon.nakshatra.lord],
        ['Gana', moon.nakshatra.gana],
        ['Yoni', moon.nakshatra.yoni],
        ['Nadi', moon.nakshatra.nadi],
        ['Varna', ['Brahmin', 'Kshatriya', 'Vaishya', 'Shudra'][(rashiObj.varna - 1) % 4]],
        ['Vashya', rashiObj.vashya],
        ['Varga', rashiObj.sanskrit],
        ['Name Alphabet', alphabets[moon.nakIdx % alphabets.length]],
        ['Paya (Rasi-Nak)', `${rashiObj.varna <= 2 ? 'Silver' : 'Copper'} - ${moon.nakIdx % 3 === 0 ? 'Gold' : 'Silver'}`]
      ];
      const avGrid = document.getElementById('pdf-avakahada-grid');
      if (avGrid) {
        avGrid.innerHTML = avakahadaItems.map(([k, v]) =>
          `<div class="flex justify-between gap-2 py-0.5 border-b border-black/5"><span class="muted-text">${k}</span><span class="font-bold text-right">${v}</span></div>`
        ).join('');
      }

      const ghatakMonths = ['Asadha', 'Kartika', 'Margshirsha', 'Pausha', 'Magha', 'Phalguna', 'Chaitra', 'Vaishakha', 'Jyeshtha', 'Shravana', 'Bhadrapada', 'Ashwin'];
      const ghatakDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const ghatakItems = [
        ['Month', ghatakMonths[moon.rashiIdx % 12]],
        ['Tithi', ['2, 7, 12', '1, 6, 11', '4, 9, 14', '3, 8, 13', '5, 10, 15'][moon.rashiIdx % 5]],
        ['Day', ghatakDays[(moon.rashiIdx + 2) % 7]],
        ['Nakshatra', NAKSHATRAS[(moon.nakIdx + 6) % 27].name],
        ['Prahar', `${((moon.rashiIdx % 4) + 1)}`],
        ['Varga', RASHIS[(moon.rashiIdx + 4) % 12].sanskrit]
      ];
      const ghGrid = document.getElementById('pdf-ghatak-grid');
      if (ghGrid) {
        ghGrid.innerHTML = ghatakItems.map(([k, v]) =>
          `<div class="flex justify-between gap-2 py-0.5 border-b border-black/5"><span class="muted-text">${k}</span><span class="font-bold text-right">${v}</span></div>`
        ).join('');
      }

      const [y, m, day] = d.dob.split('-').map(Number);
      const reduce9 = (n) => { while (n > 9) n = String(n).split('').reduce((a, b) => a + Number(b), 0); return n; };
      const radNo = reduce9(day);
      const luckNo = reduce9(`${y}${m}${day}`.split('').reduce((a, b) => a + Number(b), 0));
      const favItems = [
        ['Radical No.', String(radNo)],
        ['Lucky No.', String(luckNo)],
        ['Fav. Signs', `${RASHIS[(asc.rashiIdx + 4) % 12].name}, ${RASHIS[(asc.rashiIdx + 8) % 12].name}`],
        ['Fav. Direction', ['East', 'North-West', 'North', 'North-East', 'East', 'South-East', 'West', 'North', 'North-East', 'South', 'West', 'North-East'][asc.rashiIdx]]
      ];
      const favGrid = document.getElementById('pdf-favourable-grid');
      if (favGrid) {
        favGrid.innerHTML = favItems.map(([k, v]) =>
          `<div class="flex justify-between gap-2 py-0.5 border-b border-black/5"><span class="muted-text">${k}</span><span class="font-bold accent-text text-right">${v}</span></div>`
        ).join('');
      }

      const taraBody = document.getElementById('pdf-tara-tbody');
      if (taraBody) {
        const rows = [0, 1, 2].map(rowIdx => {
          const cells = Array.from({ length: 9 }, (_, colIdx) => {
            const nIdx = (moon.nakIdx + rowIdx * 9 + colIdx) % 27;
            return `<td class="py-1.5 px-2">${NAKSHATRAS[nIdx].name}</td>`;
          }).join('');
          return `<tr>${cells}</tr>`;
        }).join('');
        taraBody.innerHTML = rows;
      }

      const chalitBody = document.getElementById('pdf-chalit-tbody');
      if (chalitBody) {
        chalitBody.innerHTML = Array.from({ length: 12 }, (_, idx) => {
          const hNum = idx + 1;
          const cuspLon = norm360(asc.siderealLon + idx * 30);
          const startLon = norm360(cuspLon - 15);
          const rIdx = Math.floor(cuspLon / 30);
          const degIn = cuspLon % 30;
          return `
            <tr class="hover:bg-black/5">
              <td class="py-1.5 px-2 font-bold">Bhava ${hNum}</td>
              <td class="py-1.5 px-2">${RASHIS[Math.floor(startLon / 30)].name} ${formatDM(startLon % 30)}</td>
              <td class="py-1.5 px-2">${RASHIS[rIdx].name} ${formatDM(degIn)}</td>
              <td class="py-1.5 px-2 font-sans font-bold accent-text">${RASHIS[rIdx].name}</td>
              <td class="py-1.5 px-2">${formatDMS(degIn)}</td>
            </tr>
          `;
        }).join('');
      }

      const karakaBody = document.getElementById('pdf-karaka-tbody');
      const planets7 = d.grahas.filter(g => !['Ascendant', 'Rahu', 'Ketu'].includes(g.planet));
      const sortedChar = [...planets7].sort((a, b) => b.degInSign - a.degInSign);
      const charNames = ['Atmakaraka (AK)', 'Amatyakaraka (AmK)', 'Bhratrukaraka (BK)', 'Matrukaraka (MK)', 'Putrakaraka (PK)', 'Gnatikaraka (GK)', 'Darakaraka (DK)'];
      const charMap = {};
      sortedChar.forEach((g, idx) => { charMap[g.planet] = charNames[idx] || '—'; });
      const deeptadiList = ['Deepta', 'Swastha', 'Mudita', 'Shanta', 'Deena', 'Dukhkita', 'Vikala', 'Khala', 'Kopa'];
      if (karakaBody) {
        karakaBody.innerHTML = d.grahas.filter(g => g.planet !== 'Ascendant').map(g => `
          <tr class="hover:bg-black/5">
            <td class="py-1.5 px-2 font-sans font-bold">${GRAHA_META[g.planet].symbol} ${g.planet}</td>
            <td class="py-1.5 px-2 accent-text">${charMap[g.planet] || 'Chhaya Graha'}</td>
            <td class="py-1.5 px-2">${g.avastha}</td>
            <td class="py-1.5 px-2">${deeptadiList[(g.nakIdx + g.houseNum) % deeptadiList.length]}</td>
            <td class="py-1.5 px-2 font-bold">${((g.degInSign / 30) * 7 + 1).toFixed(2)}</td>
          </tr>
        `).join('');
      }

      const kpHousesEl = document.getElementById('pdf-kp-houses');
      if (kpHousesEl) {
        kpHousesEl.innerHTML = Array.from({ length: 12 }, (_, idx) => {
          const hNum = idx + 1;
          const rIdx = (asc.rashiIdx + idx) % 12;
          const hLord = RASHIS[rIdx].lord;
          const occs = d.grahas.filter(g => g.planet !== 'Ascendant' && g.rashiIdx === rIdx).map(g => GRAHA_META[g.planet].abbr);
          const sigs = [...new Set([hLord, ...occs.map(ab => Object.keys(GRAHA_META).find(k => GRAHA_META[k].abbr === ab)).filter(Boolean)])];
          return `<div class="p-2 rounded-xl bg-black/5 flex justify-between gap-2"><span class="font-bold">H-${hNum} (${RASHIS[rIdx].sanskrit.slice(0,3)}):</span><span class="accent-text font-bold text-right">${sigs.join(', ')}</span></div>`;
        }).join('');
      }

      const kpRulingEl = document.getElementById('pdf-kp-ruling');
      if (kpRulingEl) {
        const subLords = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
        const kpItems = [
          ['Asc Nakshatra Lord', asc.nakshatra.lord],
          ['Asc Rasi Lord', ascObj.lord],
          ['Rasi Nakshatra Lord', moon.nakshatra.lord],
          ['Rasi Lord', rashiObj.lord],
          ['Asc Sub Lord', subLords[Math.floor((asc.siderealLon % (360 / 27)) / ((360 / 27) / 9)) % 9]],
          ['Rasi Sub Lord', subLords[Math.floor((moon.siderealLon % (360 / 27)) / ((360 / 27) / 9)) % 9]]
        ];
        kpRulingEl.innerHTML = kpItems.map(([k, v]) =>
          `<div class="flex justify-between gap-2 py-0.5 border-b border-black/5"><span class="muted-text">${k}</span><span class="font-bold accent-text text-right">${v}</span></div>`
        ).join('');
      }
    }

    function downloadKundaliReport() {
      try {
        if (!appState.chartData && typeof calculateKundali === 'function') {
          calculateKundali();
        }
        if (typeof renderAllShodashavargas === 'function') {
          try { renderAllShodashavargas(); } catch (e) {}
        }
        if (typeof renderPdfKundaliSections === 'function') {
          try { renderPdfKundaliSections(); } catch (e) {}
        }

        const d = appState.chartData || {
          name: document.getElementById('input-name')?.value || 'Sangam anil sutar',
          dob: document.getElementById('input-dob')?.value || '1991-11-25',
          tob: document.getElementById('input-tob')?.value || '03:20:00',
          lat: parseFloat(document.getElementById('input-lat')?.value) || 15.8497,
          lon: parseFloat(document.getElementById('input-lon')?.value) || 74.4977,
          tz: parseFloat(document.getElementById('input-tz')?.value) || 5.5,
          cityName: document.getElementById('city-search-input')?.value || 'Belagavi, Karnataka, India',
          ayanamsa: 23.75,
          sidereal: { Ascendant: 171.13, Moon: 78.76, Sun: 218.37, MC: 80.4 },
          grahas: []
        };

        const safeFmtDeg = (val) => {
          if (typeof formatDMS === 'function') {
            try { return formatDMS(val); } catch (e) {}
          }
          const n = Number(val) || 0;
          const deg = Math.floor(n % 30);
          const min = Math.floor(((n % 30) - deg) * 60);
          return `${deg}°${String(min).padStart(2, '0')}'`;
        };

        const safeVargaRashi = (sidLon, code) => {
          if (typeof getVargaRashi === 'function') {
            try {
              return getVargaRashi(sidLon, code, d.sidereal?.Ascendant || 0, d.sidereal?.Moon || 0, d.sidereal?.Sun || 0, d.sidereal?.MC || 0);
            } catch (e) {}
          }
          return Math.floor(((Number(sidLon) || 0) % 360) / 30);
        };

        const asc = (d.grahas || []).find(g => g.planet === 'Ascendant') || { rashi: RASHIS[5], dm: safeFmtDeg(d.sidereal?.Ascendant) };
        const moon = (d.grahas || []).find(g => g.planet === 'Moon') || { rashi: RASHIS[2], dm: safeFmtDeg(d.sidereal?.Moon), nakshatra: { name: 'Ardra' }, pada: 4 };
        const sun = (d.grahas || []).find(g => g.planet === 'Sun') || { rashi: RASHIS[7], dm: safeFmtDeg(d.sidereal?.Sun) };

        const vargaPurposeMap = {
          D1: 'For Body Structure and Health',
          D2: 'For Wealth',
          D3: 'For Coborns',
          D4: 'For Fortunes',
          D7: 'For Children',
          D9: 'For Spouse',
          D10: 'For Power and Position',
          D12: 'For Parents',
          D16: 'For Conveyance',
          D20: 'For Prayer and Worship',
          D24: 'For Education and Study',
          D27: 'For Strength and Stamina',
          D30: 'For Evil Effects',
          D40: 'For Well Being',
          D45: 'For All Positions',
          D60: 'For All Positions'
        };

        const fallbackChartSvg = (code, ascRashiIdx) => {
          const rStart = ((Number(ascRashiIdx) || 0) % 12 + 12) % 12;
          const cells = Array.from({ length: 12 }, (_, idx) => {
            const hNum = idx + 1;
            const rIdx = (rStart + idx) % 12;
            const rName = RASHIS[rIdx]?.sanskrit || RASHIS[rIdx]?.name || '';
            const grahasHere = (d.grahas || [])
              .filter(g => g.planet !== 'Ascendant' && safeVargaRashi(g.siderealLon, code) === rIdx)
              .map(g => GRAHA_META[g.planet]?.abbr || g.planet.slice(0, 2));
            return { hNum, rIdx: rIdx + 1, rName, grahasHere };
          });
          // South Indian 4x4 grid mapping for the 12 signs (1..12)
          const southMap = [
            { r: 0, c: 1, sign: 12 }, { r: 0, c: 2, sign: 1 },  { r: 0, c: 3, sign: 2 },
            { r: 1, c: 0, sign: 11 },                                                 { r: 1, c: 3, sign: 3 },
            { r: 2, c: 0, sign: 10 },                                                 { r: 2, c: 3, sign: 4 },
            { r: 3, c: 0, sign: 9 },  { r: 3, c: 1, sign: 8 },  { r: 3, c: 2, sign: 7 }, { r: 3, c: 3, sign: 6 }
          ];
          const cellW = 60, cellH = 48, padX = 10, padY = 10;
          let boxes = '';
          southMap.forEach(m => {
            const x = padX + m.c * cellW;
            const y = padY + m.r * cellH;
            const found = cells.find(item => item.rIdx === m.sign);
            const isAsc = (m.sign - 1) === rStart;
            boxes += `
              <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" fill="${isAsc ? '#fef3c7' : '#fffdf7'}" stroke="#881337" stroke-width="1.2"/>
              <text x="${x + 5}" y="${y + 13}" font-size="9.5" font-weight="700" fill="#881337">${m.sign}${isAsc ? ' • ASC' : ''}</text>
              <text x="${x + cellW - 5}" y="${y + 13}" text-anchor="end" font-size="8.5" fill="#5c4033">${found?.rName || ''}</text>
              <text x="${x + cellW / 2}" y="${y + 33}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e1b18">${(found?.grahasHere || []).join(' ')}</text>
            `;
          });
          return `<svg viewBox="0 0 260 212" style="width:100%;max-width:265px;height:auto;display:block;margin:0 auto;">
            ${boxes}
            <rect x="${padX + cellW}" y="${padY + cellH}" width="${cellW * 2}" height="${cellH * 2}" fill="#fdf3e3" stroke="#881337" stroke-width="1.4"/>
            <text x="${padX + cellW * 2}" y="${padY + cellH * 1.9}" text-anchor="middle" font-size="12" font-weight="800" fill="#881337">${code}</text>
            <text x="${padX + cellW * 2}" y="${padY + cellH * 2.25}" text-anchor="middle" font-size="9.5" fill="#5c4033">Asc: ${RASHIS[rStart]?.name || ''}</text>
          </svg>`;
        };

        const vargaCardsHtml = (typeof SHODASHAVARGA_DEFS !== 'undefined' ? SHODASHAVARGA_DEFS : []).map(v => {
          const ascVargaRashi = safeVargaRashi(d.sidereal?.Ascendant || 0, v.code);
          let svgMarkup = '';
          const svgEl = document.getElementById(`mini-varga-svg-${v.code}`);
          if (svgEl && svgEl.outerHTML) {
            svgMarkup = svgEl.outerHTML.replace(/class="[^"]*"/g, 'style="width:100%;max-width:270px;height:auto;display:block;margin:0 auto;"');
          } else {
            svgMarkup = fallbackChartSvg(v.code, ascVargaRashi);
          }
          const purposeTxt = vargaPurposeMap[v.code] || v.domain || '';
          return `
            <div class="chart-card">
              <div class="chart-heading">${v.sanskrit} Chart (${v.code})</div>
              <div class="chart-sub">Lagna: ${RASHIS[ascVargaRashi]?.name || ''} (${RASHIS[ascVargaRashi]?.sanskrit || ''})</div>
              <div class="chart-svg-wrap">${svgMarkup}</div>
              <div class="chart-purpose">${purposeTxt}</div>
            </div>
          `;
        }).join('');

        const leftSvgEl = document.getElementById('chart-svg-left');
        const rightSvgEl = document.getElementById('chart-svg-right');
        const leftChartMarkup = leftSvgEl
          ? leftSvgEl.outerHTML.replace(/class="[^"]*"/g, 'style="width:100%;max-width:275px;height:auto;display:block;margin:0 auto;"')
          : fallbackChartSvg('D1', asc.rashi?.id ?? 0);
        const rightChartMarkup = rightSvgEl
          ? rightSvgEl.outerHTML.replace(/class="[^"]*"/g, 'style="width:100%;max-width:275px;height:auto;display:block;margin:0 auto;"')
          : fallbackChartSvg('D9', safeVargaRashi(d.sidereal?.Ascendant || 0, 'D9'));

        const masterTbodyHtml = document.getElementById('shodashavarga-master-tbody')?.innerHTML || '';
        const grahaTbodyHtml = document.getElementById('graha-table-body')?.innerHTML || '';
        const panchadhaTbodyHtml = document.getElementById('panchadha-tbody')?.innerHTML || '';
        const avakahadaHtml = document.getElementById('pdf-avakahada-grid')?.innerHTML || '';
        const ghatakHtml = document.getElementById('pdf-ghatak-grid')?.innerHTML || '';
        const favourableHtml = document.getElementById('pdf-favourable-grid')?.innerHTML || '';
        const taraTbodyHtml = document.getElementById('pdf-tara-tbody')?.innerHTML || '';
        const chalitTbodyHtml = document.getElementById('pdf-chalit-tbody')?.innerHTML || '';
        const karakaTbodyHtml = document.getElementById('pdf-karaka-tbody')?.innerHTML || '';
        const kpHousesHtml = document.getElementById('pdf-kp-houses')?.innerHTML || '';
        const kpRulingHtml = document.getElementById('pdf-kp-ruling')?.innerHTML || '';

        const reportDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${d.name} — Kundali Report (D1 to D60)</title>
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Plus Jakarta Sans", "Noto Sans Devanagari", Arial, sans-serif;
      color: #2b141c;
      background: #fffdf7;
      margin: 0;
      padding: 12px;
      font-size: 12px;
      line-height: 1.45;
    }
    .patrika-banner {
      border: 2px solid #881337;
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 16px;
      background: linear-gradient(180deg, #fffdf7 0%, #fdf3e3 100%);
    }
    .patrika-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1.5px solid #d97706;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .patrika-title {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 21px;
      font-weight: 800;
      color: #881337;
      margin: 2px 0 0;
    }
    .patrika-meta {
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      color: #3f232c;
      text-align: right;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
    }
    .summary-cell {
      border: 1px solid #e2c799;
      border-radius: 6px;
      padding: 6px 8px;
      background: #ffffff;
    }
    .section-title {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 16px;
      font-weight: 800;
      color: #881337;
      border-bottom: 2px solid #881337;
      padding-bottom: 4px;
      margin: 18px 0 10px;
      page-break-after: avoid;
      break-after: avoid;
    }
    .dual-charts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 14px;
    }
    .varga-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    .chart-card {
      border: 1.5px solid #d4b483;
      border-radius: 10px;
      padding: 8px 10px;
      background: #fffef9;
      text-align: center;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .chart-heading {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 14px;
      font-weight: 800;
      color: #881337;
    }
    .chart-sub {
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #5c4033;
      margin-bottom: 4px;
    }
    .chart-purpose {
      font-family: "Playfair Display", Georgia, serif;
      font-size: 12px;
      font-weight: 700;
      color: #881337;
      margin-top: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 12px;
      font-size: 11px;
      background: #ffffff;
    }
    th, td {
      border: 1px solid #d1c0a8;
      padding: 4px 6px;
      text-align: left;
    }
    th {
      background: #881337;
      color: #fffdf7;
      font-weight: 700;
    }
    tr {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .info-box {
      border: 1px solid #d4b483;
      border-radius: 8px;
      padding: 10px;
      background: #ffffff;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .print-toolbar {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-bottom: 10px;
    }
    .btn-print {
      background: #881337;
      color: #ffffff;
      border: none;
      border-radius: 999px;
      padding: 7px 16px;
      font-weight: 700;
      cursor: pointer;
    }
    @media print {
      .print-toolbar { display: none; }
      body { padding: 0; background: #ffffff; }
    }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <button class="btn-print" onclick="window.print()">🖨️ Print / Save Kundali PDF</button>
  </div>

  <div class="patrika-banner">
    <div class="patrika-top">
      <div>
        <div style="font-size:10px;font-weight:700;letter-spacing:1px;color:#881337;text-transform:uppercase;">ॐ श्री गणेशाय नमः • Drik Siddhanta &amp; Parashari Kundali Report</div>
        <h1 class="patrika-title">${d.name}</h1>
      </div>
      <div class="patrika-meta">
        <div><strong>DOB:</strong> ${d.dob} | <strong>TOB:</strong> ${d.tob} (UTC${d.tz >= 0 ? '+' : ''}${d.tz})</div>
        <div><strong>Place:</strong> ${d.cityName} (${Number(d.lat).toFixed(4)}°, ${Number(d.lon).toFixed(4)}°)</div>
      </div>
    </div>
    <div class="summary-grid">
      <div class="summary-cell"><strong>Lagna:</strong> ${asc.rashi?.name || ''} (${asc.dm || safeFmtDeg(d.sidereal?.Ascendant)})</div>
      <div class="summary-cell"><strong>Janma Rashi:</strong> ${moon.rashi?.name || ''} (${moon.dm || safeFmtDeg(d.sidereal?.Moon)})</div>
      <div class="summary-cell"><strong>Nakshatra:</strong> ${moon.nakshatra?.name || ''} P${moon.pada || 1}</div>
      <div class="summary-cell"><strong>Surya / Ayanamsa:</strong> ${sun.rashi?.name || ''} / ${safeFmtDeg(d.ayanamsa)}</div>
    </div>
  </div>

  <div class="section-title">Primary Kundali Charts (Lagna &amp; Divisional Comparison)</div>
  <div class="dual-charts">
    <div class="chart-card">
      <div class="chart-heading">${document.getElementById('left-chart-title')?.textContent || 'Lagna Chart (D1)'}</div>
      <div class="chart-sub">${document.getElementById('left-chart-sub')?.textContent || ''}</div>
      <div>${leftChartMarkup}</div>
    </div>
    <div class="chart-card">
      <div class="chart-heading">${document.getElementById('right-chart-title')?.textContent || 'Navamsa Chart (D9)'}</div>
      <div class="chart-sub">${document.getElementById('right-chart-sub')?.textContent || ''}</div>
      <div>${rightChartMarkup}</div>
    </div>
  </div>

  <div class="section-title">Planetary Degrees &amp; Positions (Graha Spashta, D60 &amp; Avastha)</div>
  <table>
    <thead>
      <tr>
        <th>Graha</th><th>D1 Rashi</th><th>Sidereal Deg</th><th>Nakshatra (Pada)</th>
        <th>Bhava</th><th>D9 Sign</th><th>D60 Shashtiamsa</th><th>Avastha</th><th>Dignity</th>
      </tr>
    </thead>
    <tbody>${grahaTbodyHtml}</tbody>
  </table>

  <div class="section-title">ShodashVarga Charts (All Divisional Charts D1 to D60)</div>
  <div class="varga-grid">${vargaCardsHtml}</div>

  <div class="section-title">ShodashVarga Table (D1 to D60 Planetary Rashi Positions)</div>
  <table>
    <thead>
      <tr>
        <th>Divisional Chart</th><th>Domain</th><th>Asc</th><th>Sun</th><th>Moon</th>
        <th>Mars</th><th>Merc</th><th>Jup</th><th>Ven</th><th>Sat</th><th>Rahu</th><th>Ketu</th>
      </tr>
    </thead>
    <tbody>${masterTbodyHtml}</tbody>
  </table>

  <div class="section-title">Avakahada Chakra, Ghatak Chakra &amp; Favourable Points</div>
  <div class="two-col">
    <div class="info-box">
      <div class="chart-heading" style="text-align:left;margin-bottom:6px;">Avakahada Chakra</div>
      <div>${avakahadaHtml}</div>
    </div>
    <div class="info-box">
      <div class="chart-heading" style="text-align:left;margin-bottom:6px;">Ghatak Chakra &amp; Favourable Points</div>
      <div>${ghatakHtml}</div>
      <div style="margin-top:8px;font-weight:700;color:#881337;">Favourable Points</div>
      <div>${favourableHtml}</div>
    </div>
  </div>

  <div class="section-title">Tara Chakra (9-Tara Nakshatra Matrix)</div>
  <table>
    <thead>
      <tr><th>Janma</th><th>Sampat</th><th>Vipat</th><th>Kshem</th><th>Pratyari</th><th>Saadhak</th><th>Vadha</th><th>Mitra</th><th>Atimitra</th></tr>
    </thead>
    <tbody>${taraTbodyHtml}</tbody>
  </table>

  <div class="section-title">Nirayana Bhava Chalit (Cusps &amp; Midpoints)</div>
  <table>
    <thead>
      <tr><th>Bhava</th><th>Bhava Start</th><th>Bhava Middle</th><th>Cusp Rasi</th><th>Degree</th></tr>
    </thead>
    <tbody>${chalitTbodyHtml}</tbody>
  </table>

  <div class="section-title">Karaka, Avastha &amp; Rashmi</div>
  <table>
    <thead>
      <tr><th>Planet</th><th>Char Karaka</th><th>Baladi Avastha</th><th>Deeptadi</th><th>Rashmi</th></tr>
    </thead>
    <tbody>${karakaTbodyHtml}</tbody>
  </table>

  <div class="section-title">Panchadha Maitri (5-Fold Planetary Friendship)</div>
  <table>
    <thead>
      <tr><th>Planet \ To</th><th>Sun</th><th>Moon</th><th>Mars</th><th>Merc</th><th>Jup</th><th>Ven</th><th>Sat</th></tr>
    </thead>
    <tbody>${panchadhaTbodyHtml}</tbody>
  </table>

  <div class="section-title">K.P. System — Significators &amp; Ruling Planets</div>
  <div class="two-col">
    <div class="info-box">
      <div class="chart-heading" style="text-align:left;margin-bottom:6px;">Significators of Houses (1–12)</div>
      <div>${kpHousesHtml}</div>
    </div>
    <div class="info-box">
      <div class="chart-heading" style="text-align:left;margin-bottom:6px;">Ruling Planets &amp; Summary</div>
      <div>${kpRulingHtml}</div>
    </div>
  </div>
</body>
</html>`;

        const fileName = `${String(d.name || 'Kundali').replace(/[^a-z0-9]+/gi, '_')}_Kundali_D1_to_D60.html`;
        const blob = new Blob([reportDoc], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 300);

        const printWin = window.open('', '_blank', 'width=980,height=800');
        if (printWin && printWin.document) {
          printWin.document.open();
          printWin.document.write(reportDoc);
          printWin.document.close();
          printWin.focus();
          printWin.onload = () => setTimeout(() => { try { printWin.print(); } catch (e) {} }, 150);
          setTimeout(() => { try { printWin.print(); } catch (e) {} }, 450);
        } else {
          // If popup was blocked, open blob URL in current/new tab fallback
          window.open(url, '_blank') || (window.location.href = url);
        }

        setTimeout(() => URL.revokeObjectURL(url), 4000);
        if (typeof showToast === 'function') {
          showToast('Kundali report (D1–D60) downloaded & print view opened');
        }
      } catch (err) {
        console.error('downloadKundaliReport error:', err);
        if (typeof showToast === 'function') {
          showToast('Report fallback triggered — opening print view');
        }
        try { window.print(); } catch (e) {}
      }
    }
    function initMandalaGeometry() {
      const g = document.getElementById('mandala-spokes');
      let svg = '';
      for (let i = 0; i < 27; i++) {
        const ang = (i * (360 / 27)) * Math.PI / 180;
        svg += `<line x1="${350 + 245 * Math.cos(ang)}" y1="${350 + 245 * Math.sin(ang)}" x2="${350 + 338 * Math.cos(ang)}" y2="${350 + 338 * Math.sin(ang)}" stroke-opacity="0.45" />`;
      }
      for (let i = 0; i < 12; i++) {
        const ang = (i * 30) * Math.PI / 180;
        svg += `<line x1="${350 + 170 * Math.cos(ang)}" y1="${350 + 170 * Math.sin(ang)}" x2="${350 + 338 * Math.cos(ang)}" y2="${350 + 338 * Math.sin(ang)}" stroke-width="1.1" />`;
      }
      svg += `<polygon points="350,80 584,485 116,485" /><polygon points="350,620 584,215 116,215" />`;
      g.innerHTML = svg;
    }

    function initCelestialMotionCanvas() {
      const canvas = document.getElementById('celestial-canvas');
      const ctx = canvas.getContext('2d');
      let w, h;
      let pointerX = 0, pointerY = 0, smoothPX = 0, smoothPY = 0;

      const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', (e) => {
        pointerX = (e.clientX / Math.max(1, w) - 0.5) * 2;
        pointerY = (e.clientY / Math.max(1, h) - 0.5) * 2;
      });
      resize();

      const stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.8 + 0.4,
        phase: Math.random() * Math.PI * 2
      }));

      const beltParticles = Array.from({ length: 100 }, (_, i) => ({
        angle: (i / 100) * Math.PI * 2 + Math.random() * 0.2,
        radOffset: (Math.random() - 0.5) * 20,
        size: Math.random() * 1.4 + 0.5,
        speed: 0.00018 + Math.random() * 0.00012
      }));

      const solarBodies = [
        { name: 'Budha',   aFrac: 0.13, r: 4.5, speed: 0.00085, angle: 0.4, c1: '#10b981', c2: '#047857' },
        { name: 'Shukra',  aFrac: 0.19, r: 6.5, speed: 0.00062, angle: 2.1, c1: '#f472b6', c2: '#be185d' },
        { name: 'Prithvi', aFrac: 0.26, r: 7.2, speed: 0.00046, angle: 3.9, c1: '#38bdf8', c2: '#0369a1', hasMoon: true },
        { name: 'Mangala', aFrac: 0.33, r: 5.8, speed: 0.00035, angle: 5.2, c1: '#f87171', c2: '#b91c1c' },
        { name: 'Guru',    aFrac: 0.43, r: 13.0,speed: 0.00021, angle: 1.3, c1: '#fbbf24', c2: '#b45309', banded: true },
        { name: 'Shani',   aFrac: 0.53, r: 11.0,speed: 0.00014, angle: 4.5, c1: '#60a5fa', c2: '#1d4ed8', ringed: true },
        { name: 'Rahu',    aFrac: 0.61, r: 5.0, speed: -0.00019,angle: 0.9, c1: '#a78bfa', c2: '#5b21b6', node: true },
        { name: 'Ketu',    aFrac: 0.61, r: 4.8, speed: -0.00019,angle: 0.9 + Math.PI, c1: '#94a3b8', c2: '#334155', node: true }
      ];

      let lastTime = performance.now();

      function loop(now) {
        const dt = Math.min(50, now - lastTime);
        lastTime = now;
        ctx.clearRect(0, 0, w, h);

        const speedMult = appState.motionLevel;
        smoothPX += (pointerX - smoothPX) * 0.05;
        smoothPY += (pointerY - smoothPY) * 0.05;

        const styles = getComputedStyle(document.body);
        const accent = styles.getPropertyValue('--accent-primary').trim() || '#c2410c';
        const nebA = styles.getPropertyValue('--nebula-a').trim() || 'rgba(217, 107, 39, 0.10)';
        const nebB = styles.getPropertyValue('--nebula-b').trim() || 'rgba(180, 83, 9, 0.08)';
        const orbitAlpha = parseFloat(styles.getPropertyValue('--planet-orbit-alpha')) || 0.3;

        // Ambient Radial Warmth
        const g1 = ctx.createRadialGradient(w * 0.25 + smoothPX * 30, h * 0.28 + smoothPY * 30, 10, w * 0.25, h * 0.28, w * 0.55);
        g1.addColorStop(0, nebA);
        g1.addColorStop(1, 'transparent');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        const g2 = ctx.createRadialGradient(w * 0.78 - smoothPX * 30, h * 0.72 - smoothPY * 30, 10, w * 0.78, h * 0.72, w * 0.6);
        g2.addColorStop(0, nebB);
        g2.addColorStop(1, 'transparent');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);

        // Starfield
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.phase += 0.002 * dt * (speedMult === 0 ? 0.25 : 1);
          const sx = (s.x + smoothPX * 24 * s.z + w) % w;
          const sy = (s.y + smoothPY * 24 * s.z + h) % h;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.globalAlpha = (0.25 + 0.45 * Math.sin(s.phase)) * orbitAlpha;
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 3D-Tilted Solar System & Moving Navagrahas
        const cx = w * 0.56 + smoothPX * 22;
        const cy = h * 0.52 + smoothPY * 18;
        const maxDim = Math.max(w, h);
        const tiltY = 0.44 + smoothPY * 0.05;
        const rot = -0.14;
        const cosR = Math.cos(rot), sinR = Math.sin(rot);

        solarBodies.forEach(b => {
          if (b.name === 'Ketu') return;
          const rx = maxDim * b.aFrac;
          const ry = rx * tiltY;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.16 * orbitAlpha;
          ctx.setLineDash(b.node ? [4, 6] : []);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        });
        ctx.globalAlpha = 1;

        const beltRx = maxDim * 0.38;
        const beltRy = beltRx * tiltY;
        beltParticles.forEach(bp => {
          bp.angle += bp.speed * dt * speedMult;
          const lx = (beltRx + bp.radOffset) * Math.cos(bp.angle);
          const ly = (beltRy + bp.radOffset * tiltY) * Math.sin(bp.angle);
          const px = cx + lx * cosR - ly * sinR;
          const py = cy + lx * sinR + ly * cosR;
          ctx.beginPath();
          ctx.arc(px, py, bp.size, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.25 * orbitAlpha;
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        const renderQueue = [];
        solarBodies.forEach(b => {
          b.angle += b.speed * dt * speedMult;
          const rx = maxDim * b.aFrac;
          const ry = rx * tiltY;
          const lx = rx * Math.cos(b.angle);
          const ly = ry * Math.sin(b.angle);
          const px = cx + lx * cosR - ly * sinR;
          const py = cy + lx * sinR + ly * cosR;
          const depth = Math.sin(b.angle);
          renderQueue.push({ body: b, px, py, depth });
        });

        renderQueue.push({ isSun: true, px: cx, py: cy, depth: 0 });
        renderQueue.sort((a, b) => a.depth - b.depth);

        renderQueue.forEach(item => {
          if (item.isSun) {
            const sunPulse = 22 + Math.sin(now * 0.003) * 2;
            const corona = ctx.createRadialGradient(cx, cy, 4, cx, cy, sunPulse * 3.2);
            corona.addColorStop(0, '#fbbf24');
            corona.addColorStop(0.35, 'rgba(217, 119, 6, 0.28)');
            corona.addColorStop(1, 'transparent');
            ctx.globalAlpha = Math.max(0.35, orbitAlpha);
            ctx.fillStyle = corona;
            ctx.beginPath();
            ctx.arc(cx, cy, sunPulse * 3.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(cx, cy, 15, 0, Math.PI * 2);
            ctx.fillStyle = '#f59e0b';
            ctx.fill();
            ctx.globalAlpha = 1;
            return;
          }

          const { body: b, px, py, depth } = item;
          const scale = 0.85 + (depth + 1) * 0.15;
          const rad = b.r * scale;

          ctx.globalAlpha = Math.max(0.45, orbitAlpha);
          if (b.ringed) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(-0.32);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 2.4, rad * 0.7, 0, Math.PI, Math.PI * 2);
            ctx.strokeStyle = b.c1;
            ctx.lineWidth = 2.8;
            ctx.stroke();
            ctx.restore();
          }

          const sphereGrad = ctx.createRadialGradient(px - rad * 0.3, py - rad * 0.3, rad * 0.1, px, py, rad);
          sphereGrad.addColorStop(0, b.c1);
          sphereGrad.addColorStop(0.8, b.c2);
          sphereGrad.addColorStop(1, '#1e1b18');
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fillStyle = sphereGrad;
          ctx.fill();

          if (b.ringed) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(-0.32);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 2.4, rad * 0.7, 0, 0, Math.PI);
            ctx.strokeStyle = b.c1;
            ctx.lineWidth = 2.8;
            ctx.stroke();
            ctx.restore();
          }

          if (b.hasMoon) {
            const mAng = b.angle * 9.5;
            const mx = px + Math.cos(mAng) * (rad * 2.3);
            const my = py + Math.sin(mAng) * (rad * 1.3);
            ctx.beginPath();
            ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = '#94a3b8';
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        });

        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    }


    // Curated public-figure dataset. Unknown birth times are never represented as verified.
    const CELEBRITY_CHARTS = [
      // India: film, television and music
      {n:'Amitabh Bachchan',d:'1942-10-11',c:'Prayagraj, India',lat:25.4358,lon:81.8463,tz:5.5,k:'Bollywood'},
      {n:'Shah Rukh Khan',d:'1965-11-02',t:'06:25:00',status:'Reported (publicly attributed to the person)',c:'New Delhi, India',lat:28.6139,lon:77.2090,tz:5.5,k:'Bollywood'},
      {n:'Aamir Khan',d:'1965-03-14',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Salman Khan',d:'1965-12-27',c:'Indore, India',lat:22.7196,lon:75.8577,tz:5.5,k:'Bollywood'},
      {n:'Rajinikanth',d:'1950-12-12',c:'Bengaluru, India',lat:12.9716,lon:77.5946,tz:5.5,k:'Bollywood'},
      {n:'Aishwarya Rai Bachchan',d:'1973-11-01',c:'Mangaluru, India',lat:12.9141,lon:74.856,tz:5.5,k:'Bollywood'},
      {n:'Hrithik Roshan',d:'1974-01-10',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Akshay Kumar',d:'1967-09-09',c:'Amritsar, India',lat:31.634,lon:74.8723,tz:5.5,k:'Bollywood'},
      {n:'Deepika Padukone',d:'1986-01-05',c:'Copenhagen, Denmark',lat:55.6761,lon:12.5683,tz:1,k:'Bollywood'},
      {n:'Priyanka Chopra',d:'1982-07-18',c:'Jamshedpur, India',lat:22.8046,lon:86.2029,tz:5.5,k:'Bollywood'},
      {n:'Ranbir Kapoor',d:'1982-09-28',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Alia Bhatt',d:'1993-03-15',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Kareena Kapoor Khan',d:'1980-09-21',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Anushka Sharma',d:'1988-05-01',c:'Ayodhya, India',lat:26.7922,lon:82.1998,tz:5.5,k:'Bollywood'},
      {n:'Katrina Kaif',d:'1983-07-16',c:'Hong Kong',lat:22.3193,lon:114.1694,tz:8,k:'Bollywood'},
      {n:'Madhuri Dixit',d:'1967-05-15',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Bollywood'},
      {n:'Rekha',d:'1954-10-10',c:'Chennai, India',lat:13.0827,lon:80.2707,tz:5.5,k:'Bollywood'},
      {n:'Sushant Singh Rajput',d:'1986-01-21',c:'Patna, India',lat:25.5941,lon:85.1376,tz:5.5,k:'Bollywood'},
      {n:'Lata Mangeshkar',d:'1929-09-28',c:'Indore, India',lat:22.7196,lon:75.8577,tz:5.5,k:'Music & Arts'},
      {n:'Kishore Kumar',d:'1929-08-04',c:'Khandwa, India',lat:21.8245,lon:76.3526,tz:5.5,k:'Music & Arts'},
      {n:'A. R. Rahman',d:'1967-01-06',c:'Chennai, India',lat:13.0827,lon:80.2707,tz:5.5,k:'Music & Arts'},
      {n:'Arijit Singh',d:'1987-04-25',c:'Jiaganj, India',lat:24.2345,lon:88.2667,tz:5.5,k:'Music & Arts'},
      // India: sport
      {n:'Sachin Tendulkar',d:'1973-04-24',t:'16:35:00',status:'Reported (commonly published birth time)',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Cricket & Sports'},
      {n:'Virat Kohli',d:'1988-11-05',c:'New Delhi, India',lat:28.6139,lon:77.209,tz:5.5,k:'Cricket & Sports'},
      {n:'M. S. Dhoni',d:'1981-07-07',c:'Ranchi, India',lat:23.3441,lon:85.3096,tz:5.5,k:'Cricket & Sports'},
      {n:'Rohit Sharma',d:'1987-04-30',c:'Nagpur, India',lat:21.1458,lon:79.0882,tz:5.5,k:'Cricket & Sports'},
      {n:'Yuvraj Singh',d:'1981-12-12',c:'Chandigarh, India',lat:30.7333,lon:76.7794,tz:5.5,k:'Cricket & Sports'},
      {n:'Kapil Dev',d:'1959-01-06',c:'Chandigarh, India',lat:30.7333,lon:76.7794,tz:5.5,k:'Cricket & Sports'},
      {n:'Saina Nehwal',d:'1990-03-17',c:'Hisar, India',lat:29.1492,lon:75.7217,tz:5.5,k:'Cricket & Sports'},
      {n:'P. V. Sindhu',d:'1995-07-05',c:'Hyderabad, India',lat:17.385,lon:78.4867,tz:5.5,k:'Cricket & Sports'},
      {n:'Neeraj Chopra',d:'1997-12-24',c:'Panipat, India',lat:29.3909,lon:76.9635,tz:5.5,k:'Cricket & Sports'},
      // India: public life, history, business and science
      {n:'Narendra Modi',d:'1950-09-17',c:'Vadnagar, India',lat:23.785,lon:72.638,tz:5.5,k:'Politics & History'},
      {n:'Mahatma Gandhi',d:'1869-10-02',c:'Porbandar, India',lat:21.6417,lon:69.6293,tz:5.5,k:'Politics & History'},
      {n:'Indira Gandhi',d:'1917-11-19',c:'Prayagraj, India',lat:25.4358,lon:81.8463,tz:5.5,k:'Politics & History'},
      {n:'A. P. J. Abdul Kalam',d:'1931-10-15',c:'Rameswaram, India',lat:9.2876,lon:79.3129,tz:5.5,k:'Business & Science'},
      {n:'Subhas Chandra Bose',d:'1897-01-23',c:'Cuttack, India',lat:20.4625,lon:85.883,tz:5.5,k:'Politics & History'},
      {n:'Sardar Vallabhbhai Patel',d:'1875-10-31',c:'Nadiad, India',lat:22.6916,lon:72.8634,tz:5.5,k:'Politics & History'},
      {n:'Rabindranath Tagore',d:'1861-05-07',c:'Kolkata, India',lat:22.5726,lon:88.3639,tz:5.5,k:'Music & Arts'},
      {n:'Swami Vivekananda',d:'1863-01-12',c:'Kolkata, India',lat:22.5726,lon:88.3639,tz:5.5,k:'Politics & History'},
      {n:'Ratan Tata',d:'1937-12-28',c:'Mumbai, India',lat:19.076,lon:72.8777,tz:5.5,k:'Business & Science'},
      {n:'Mukesh Ambani',d:'1957-04-19',c:'Aden, Yemen',lat:12.7855,lon:45.0187,tz:3,k:'Business & Science'},
      // International public figures with published dates; noon is explicitly a placeholder
      {n:'Albert Einstein',d:'1879-03-14',c:'Ulm, Germany',lat:48.4011,lon:9.9876,tz:1,k:'International'},
      {n:'Alan Turing',d:'1912-06-23',c:'London, United Kingdom',lat:51.5072,lon:-0.1276,tz:0,k:'International'},
      {n:'Angelina Jolie',d:'1975-06-04',c:'Los Angeles, USA',lat:34.0522,lon:-118.2437,tz:-8,k:'International'},
      {n:'Audrey Hepburn',d:'1929-05-04',c:'Ixelles, Belgium',lat:50.8333,lon:4.3667,tz:1,k:'International'},
      {n:'Barack Obama',d:'1961-08-04',c:'Honolulu, USA',lat:21.3069,lon:-157.8583,tz:-10,k:'International'},
      {n:'Bill Gates',d:'1955-10-28',c:'Seattle, USA',lat:47.6062,lon:-122.3321,tz:-8,k:'International'},
      {n:'Brad Pitt',d:'1963-12-18',c:'Shawnee, USA',lat:35.3273,lon:-96.9253,tz:-6,k:'International'},
      {n:'David Bowie',d:'1947-01-08',c:'Brixton, United Kingdom',lat:51.4627,lon:-0.1145,tz:0,k:'International'},
      {n:'Diana, Princess of Wales',d:'1961-07-01',c:'Sandringham, United Kingdom',lat:52.8328,lon:0.514,k: 'International',tz:0},
      {n:'Dolly Parton',d:'1946-01-19',c:'Sevierville, USA',lat:35.8681,lon:-83.5618,tz:-5,k:'International'},
      {n:'Donald Trump',d:'1946-06-14',c:'Queens, USA',lat:40.7282,lon:-73.7949,tz:-5,k:'International'},
      {n:'Elon Musk',d:'1971-06-28',c:'Pretoria, South Africa',lat:-25.7479,lon:28.2293,tz:2,k:'International'},
      {n:'Elvis Presley',d:'1935-01-08',c:'Tupelo, USA',lat:34.2576,lon:-88.7034,tz:-6,k:'International'},
      {n:'Frank Sinatra',d:'1915-12-12',c:'Hoboken, USA',lat:40.7439,lon:-74.0324,tz:-5,k:'International'},
      {n:'John F. Kennedy',d:'1917-05-29',c:'Brookline, USA',lat:42.3318,lon:-71.1212,tz:-5,k:'International'},
      {n:'Kim Kardashian',d:'1980-10-21',c:'Los Angeles, USA',lat:34.0522,lon:-118.2437,tz:-8,k:'International'},
      {n:'Madonna',d:'1958-08-16',c:'Bay City, USA',lat:43.5945,lon:-83.8889,tz:-5,k:'International'},
      {n:'Marilyn Monroe',d:'1926-06-01',c:'Los Angeles, USA',lat:34.0522,lon:-118.2437,tz:-8,k:'International'},
      {n:'Michael Jackson',d:'1958-08-29',c:'Gary, USA',lat:41.5934,lon:-87.3464,tz:-6,k:'International'},
      {n:'Miley Cyrus',d:'1992-11-23',c:'Nashville, USA',lat:36.1627,lon:-86.7816,tz:-6,k:'International'},
      {n:'Muhammad Ali',d:'1942-01-17',c:'Louisville, USA',lat:38.2527,lon:-85.7585,tz:-5,k:'International'},
      {n:'Oprah Winfrey',d:'1954-01-29',c:'Kosciusko, USA',lat:33.0576,lon:-89.5876,tz:-6,k:'International'},
      {n:'Pablo Picasso',d:'1881-10-25',c:'Málaga, Spain',lat:36.7213,lon:-4.4214,tz:1,k:'International'},
      {n:'Paul McCartney',d:'1942-06-18',c:'Liverpool, United Kingdom',lat:53.4084,lon:-2.9916,tz:0,k:'International'},
      {n:'Robin Williams',d:'1951-07-21',c:'Chicago, USA',lat:41.8781,lon:-87.6298,tz:-6,k:'International'},
      {n:'Serena Williams',d:'1981-09-26',c:'Saginaw, USA',lat:43.4195,lon:-83.9508,tz:-5,k:'International'},
      {n:'Sigmund Freud',d:'1856-05-06',c:'Příbor, Czechia',lat:49.6401,lon:18.1445,tz:1,k:'International'},
      {n:'Steve Jobs',d:'1955-02-24',c:'San Francisco, USA',lat:37.7749,lon:-122.4194,tz:-8,k:'International'},
      {n:'Tom Hanks',d:'1956-07-09',c:'Concord, USA',lat:37.978,lon:-122.0311,tz:-8,k:'International'},
      {n:'Warren Buffett',d:'1930-08-30',c:'Omaha, USA',lat:41.2565,lon:-95.9345,tz:-6,k:'International'},
      {n:'Whitney Houston',d:'1963-08-09',c:'Newark, USA',lat:40.7357,lon:-74.1724,tz:-5,k:'International'},
      {n:'Will Smith',d:'1968-09-25',c:'Philadelphia, USA',lat:39.9526,lon:-75.1652,tz:-5,k:'International'},
      {n:'Winston Churchill',d:'1874-11-30',c:'Woodstock, United Kingdom',lat:51.8485,lon:-1.3508,tz:0,k:'International'}
    ];

    // Portraits are retrieved from Wikimedia Commons at runtime. Only files with
    // an explicit reusable licence are displayed; otherwise the initials placeholder remains.
    const CELEBRITY_PHOTO_CACHE_KEY = 'parashara-celebrity-portrait-cache-v1';
    const CELEBRITY_PHOTO_CACHE = (() => {
      try { return JSON.parse(localStorage.getItem(CELEBRITY_PHOTO_CACHE_KEY) || '{}'); }
      catch (_) { return {}; }
    })();
    const CELEBRITY_PHOTO_PENDING = new Set();

    function celebrityInitials(name) {
      return name.split(/\s+/).filter(Boolean).slice(0,2).map(x => x[0]).join('').toUpperCase();
    }
    function celebrityPhotoCacheSave() {
      try { localStorage.setItem(CELEBRITY_PHOTO_CACHE_KEY, JSON.stringify(CELEBRITY_PHOTO_CACHE)); } catch (_) {}
    }
    function celebrityPhotoLicenseAllowed(label) {
      return /^(CC BY(-SA)?(\s|$)|CC0|Public domain|PD-)/i.test(String(label || '').trim());
    }
    async function fetchCelebrityPortrait(person, index) {
      if (person.photoUrl) return;
      const cached = CELEBRITY_PHOTO_CACHE[person.n];
      const img = document.getElementById(`celebrity-photo-${index}`);
      const credit = document.getElementById(`celebrity-photo-credit-${index}`);
      if (cached && cached.url && img) {
        person.photoUrl = cached.url; person.photoPage = cached.page; person.photoCredit = cached.credit;
        img.src = cached.url; img.classList.remove('hidden');
        const initials = document.getElementById(`celebrity-initials-${index}`);
        if (initials) initials.classList.add('hidden');
        if (credit) { credit.href = cached.page; credit.textContent = cached.credit || 'Photo source & licence'; credit.classList.remove('hidden'); }
        return;
      }
      if (CELEBRITY_PHOTO_PENDING.has(person.n)) return;
      CELEBRITY_PHOTO_PENDING.add(person.n);
      try {
        const params = new URLSearchParams({
          action:'query', generator:'search',
          gsrsearch:`filetype:bitmap "${person.n}"`,
          gsrnamespace:'6', gsrlimit:'8',
          prop:'imageinfo', iiprop:'url|extmetadata', iiurlwidth:'360',
          format:'json', origin:'*'
        });
        const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
        if (!response.ok) throw new Error('Commons request failed');
        const data = await response.json();
        const pages = Object.values(data.query?.pages || {});
        const normalize = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
        const name = normalize(person.n);
        const tokens = name.split(' ').filter(Boolean);
        const candidate = pages.find(page => {
          const title = normalize(page.title.replace(/^File:/i,''));
          const info = page.imageinfo?.[0];
          const license = info?.extmetadata?.LicenseShortName?.value || '';
          const titleMatch = title.includes(name) || (tokens.length > 1 && tokens.every(t => title.includes(t)));
          return titleMatch && celebrityPhotoLicenseAllowed(license) && (info?.thumburl || info?.url);
        });
        if (candidate) {
          const info = candidate.imageinfo[0];
          const url = info.thumburl || info.url;
          const page = `https://commons.wikimedia.org/wiki/${encodeURIComponent(candidate.title.replace(/ /g,'_'))}`;
          const author = (info.extmetadata?.Artist?.value || '').replace(/<[^>]*>/g,'').trim();
          const license = (info.extmetadata?.LicenseShortName?.value || '').trim();
          const creditText = [author, license].filter(Boolean).join(' · ') || 'Wikimedia Commons · licence details';
          const record = {url, page, credit:creditText};
          CELEBRITY_PHOTO_CACHE[person.n] = record; celebrityPhotoCacheSave();
          person.photoUrl = url; person.photoPage = page; person.photoCredit = creditText;
          const target = document.getElementById(`celebrity-photo-${index}`);
          if (target) {
            target.src = url; target.classList.remove('hidden');
            const initials = document.getElementById(`celebrity-initials-${index}`);
            if (initials) initials.classList.add('hidden');
            const link = document.getElementById(`celebrity-photo-credit-${index}`);
            if (link) { link.href = page; link.textContent = creditText; link.classList.remove('hidden'); }
          }
        }
      } catch (error) {
        // Keep the initials placeholder when the app is offline or no reusable portrait is found.
      } finally {
        CELEBRITY_PHOTO_PENDING.delete(person.n);
      }
    }
    function loadCelebrityPortraits(profiles) {
      // Small batches reduce load on Commons and keep the desktop app responsive.
      profiles.forEach((person, i) => {
        const index = CELEBRITY_CHARTS.indexOf(person);
        if (index >= 0) setTimeout(() => fetchCelebrityPortrait(person, index), i * 180);
      });
    }

    function importCelebrityCardsFromFile(event) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        const raw = String(e.target?.result || '');
        if (!raw) return;
        const added = [];
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(raw, 'text/html');
          const scriptTags = Array.from(doc.querySelectorAll('script'));
          for (const sc of scriptTags) {
            const match = sc.textContent.match(/const\s+CELEBRITY_CHARTS\s*=\s*(\[[\s\S]*?\]);/);
            if (match) {
              const parsedList = new Function('return ' + match[1])();
              if (Array.isArray(parsedList)) {
                parsedList.forEach(item => {
                  if (item && item.n && !CELEBRITY_CHARTS.some(existing => existing.n === item.n)) {
                    CELEBRITY_CHARTS.push(item);
                    added.push(item.n);
                  }
                });
              }
            }
          }
          if (!added.length) {
            const articles = Array.from(doc.querySelectorAll('article'));
            articles.forEach(art => {
              const nameEl = art.querySelector('.font-serif.font-bold');
              const name = nameEl ? nameEl.textContent.trim() : '';
              if (name && !CELEBRITY_CHARTS.some(existing => existing.n === name)) {
                const newEntry = {
                  n: name,
                  d: '1990-01-01',
                  c: 'India',
                  lat: 15.8497,
                  lon: 74.4977,
                  tz: 5.5,
                  k: 'Bollywood',
                  status: 'Imported from Parashara_Jyotish_Celebrity_Charts.html'
                };
                CELEBRITY_CHARTS.push(newEntry);
                added.push(name);
              }
            });
          }
        } catch (err) {
          showToast('Could not parse selected HTML file.');
          return;
        }
        renderCelebrityList();
        showToast(added.length ? `Imported ${added.length} celebrity cards from ${file.name}` : `Loaded ${file.name} (no new cards to add)`);
      };
      reader.readAsText(file);
    }

    function renderCelebrityList() {
      const q = (document.getElementById('celebrity-search')?.value || '').trim().toLowerCase();
      const cat = document.getElementById('celebrity-category')?.value || 'all';
      const matches = CELEBRITY_CHARTS.filter(p => (cat === 'all' || p.k === cat) && `${p.n} ${p.c} ${p.k}`.toLowerCase().includes(q));
      const count = document.getElementById('celebrity-count');
      const list = document.getElementById('celebrity-list');
      if (count) count.textContent = `${matches.length} of ${CELEBRITY_CHARTS.length} profiles`;
      if (!list) return;
      list.innerHTML = matches.map(p => {
        const known = !!p.t;
        const safeName = p.n.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
        const index = CELEBRITY_CHARTS.indexOf(p);
        const initials = celebrityInitials(p.n);
        const cached = CELEBRITY_PHOTO_CACHE[p.n];
        const imageUrl = p.photoUrl || cached?.url || '';
        const imagePage = p.photoPage || cached?.page || '#';
        const imageCredit = p.photoCredit || cached?.credit || '';
        return `<article class="glass-panel rounded-2xl p-4 flex flex-col gap-2">
          <div class="flex items-start gap-3">
            <div class="relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden surface-pill border border-white/10">
              <div id="celebrity-initials-${index}" class="${imageUrl?'hidden':''} absolute inset-0 grid place-items-center text-xl font-serif font-bold accent-text">${initials}</div>
              <img id="celebrity-photo-${index}" class="${imageUrl?'':'hidden'} w-full h-full object-cover" src="${imageUrl}" alt="Portrait of ${p.n}" loading="lazy" referrerpolicy="no-referrer" onerror="this.classList.add('hidden');document.getElementById('celebrity-initials-${index}')?.classList.remove('hidden')" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-2"><div class="font-serif font-bold text-base accent-text">${p.n}</div><span class="shrink-0 text-[10px] rounded-full px-2 py-1 ${known?'accent-soft-bg accent-text':'surface-pill muted-text'}">${known?'Time reported':'Time unknown'}</span></div>
              <div class="text-[11px] muted-text">${p.k}</div>
              <div class="text-xs leading-relaxed mt-2">${p.d} · ${p.c}</div>
            </div>
          </div>
          <a id="celebrity-photo-credit-${index}" href="${imagePage}" target="_blank" rel="noopener" class="text-[10px] muted-text ${imageUrl?'':'hidden'} underline">${imageCredit || 'Photo source & licence'}</a>
          <div class="text-[11px] muted-text">${known ? `Birth time: ${p.t.slice(0,5)} (${p.status || 'reported'})` : 'Birth time not established — noon placeholder only'}</div>
          <button type="button" onclick="loadCelebrityChart('${safeName}')" class="mt-1 rounded-xl px-3 py-2.5 text-xs font-bold accent-gradient-bg text-white hover:brightness-110">Load in Kundali Calculator →</button>
        </article>`;
      }).join('') || '<div class="glass-panel rounded-2xl p-5 text-sm muted-text md:col-span-2 xl:col-span-3">No matching profiles. Try another name or category.</div>';
      loadCelebrityPortraits(matches);
    }

    function loadCelebrityChart(name) {
      const p = CELEBRITY_CHARTS.find(x => x.n === name);
      if (!p) return;
      document.getElementById('input-name').value = p.n;
      document.getElementById('input-dob').value = p.d;
      document.getElementById('input-tob').value = p.t || '12:00:00';
      document.getElementById('city-search-input').value = p.c;
      document.getElementById('input-lat').value = p.lat;
      document.getElementById('input-lon').value = p.lon;
      document.getElementById('input-tz').value = p.tz;
      const notice = document.getElementById('celebrity-time-notice');
      if (!p.t) {
        notice.classList.remove('hidden');
        notice.innerHTML = `<strong>Birth time unavailable for ${p.n}.</strong> The calculator has loaded 12:00 noon as a placeholder, not as their actual birth time. Ascendant, houses, D-charts and other time-dependent results are therefore illustrative only. Replace the time if you obtain a reliable source.`;
      } else {
        notice.classList.add('hidden');
        notice.textContent = '';
      }
      switchModule('kundali');
      calculateKundali();
      window.scrollTo({top:0,behavior:'smooth'});
      if (typeof showToast === 'function') showToast(`${p.n} loaded in Kundali calculator.`);
    }


    /* ============================================================================
       DOWNLOAD KUNDALI (standalone HTML report + JSON data)
       ============================================================================ */
    function toggleDownloadMenu(force) {
      const m = document.getElementById('download-menu');
      if (!m) return;
      const open = typeof force === 'boolean' ? force : m.classList.contains('hidden');
      m.classList.toggle('hidden', !open);
    }
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#download-menu-wrap')) toggleDownloadMenu(false);
    });

    function triggerFileDownload(filename, mime, content) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
    function kundaliFileBase() {
      const d = appState.chartData;
      const safe = String(d.name || 'Kundali').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().replace(/\s+/g, '_') || 'Kundali';
      return `Kundali_${safe}_${d.dob}`;
    }

    function downloadKundaliJSON() {
      toggleDownloadMenu(false);
      const d = appState.chartData;
      if (!d) { showToast('Cast a Kundali first'); return; }
      const data = {
        generatedBy: 'Astro Sangam Pro Maha-Kendra',
        name: d.name, dateOfBirth: d.dob, timeOfBirth: d.tob, place: d.cityName,
        latitude: d.lat, longitude: d.lon, utcOffset: d.tz,
        ayanamsaDegrees: Number(d.ayanamsa.toFixed(6)),
        grahas: d.grahas.map(g => ({
          planet: g.planet, rashi: g.rashi.name, siderealLongitude: Number(g.siderealLon.toFixed(4)),
          degreeInSign: g.dms, nakshatra: g.nakshatra.name, pada: g.pada, house: g.houseNum,
          navamsaRashi: RASHIS[g.d9Rashi].name, dignity: g.dignity.label, avastha: g.avastha,
          retrograde: !!g.isRetro, combust: !!g.isCombust, vargottama: !!g.isVargottama
        })),
        vimshottariMahadashas: (d.mahadashas || []).map(m => ({
          lord: m.planet, start: m.start.toISOString().slice(0, 10), end: m.end.toISOString().slice(0, 10),
          antardashas: m.antardashas.map(a => ({ lord: a.lord, start: a.start.toISOString().slice(0, 10), end: a.end.toISOString().slice(0, 10) }))
        }))
      };
      triggerFileDownload(kundaliFileBase() + '.json', 'application/json', JSON.stringify(data, null, 2));
      showToast('Kundali data (JSON) downloaded');
    }

    function downloadKundaliReport() {
      toggleDownloadMenu(false);
      const d = appState.chartData;
      if (!d) { showToast('Cast a Kundali first'); return; }
      const esc = oracleEsc;
      const asc = d.grahas.find(g => g.planet === 'Ascendant');
      const moon = d.grahas.find(g => g.planet === 'Moon');

      const cleanSvg = (id) => {
        const src = document.getElementById(id);
        if (!src) return '';
        const c = src.cloneNode(true);
        c.querySelectorAll('[id^="drishti-overlay"]').forEach(n => n.remove());
        c.querySelectorAll('*').forEach(n => {
          [...n.attributes].forEach(a => { if (/^on/i.test(a.name)) n.removeAttribute(a.name); });
          if (n.classList) n.classList.remove('kundali-draw-anim', 'planet-glyph-anim', 'lagna-badge-glow');
        });
        c.removeAttribute('id'); c.setAttribute('width', '420'); c.setAttribute('height', '420');
        return c.outerHTML;
      };
      const leftTitle = document.getElementById('left-chart-title')?.textContent || 'D1 — Rashi';
      const rightTitle = document.getElementById('right-chart-title')?.textContent || 'D9 — Navamsa';

      const grahaRows = d.grahas.map(g => `<tr>
        <td><b>${esc(g.planet)}</b>${g.isRetro && !['Rahu', 'Ketu', 'Ascendant'].includes(g.planet) ? ' (R)' : ''}${g.isCombust ? ' (C)' : ''}${g.isVargottama ? ' (V)' : ''}</td>
        <td>${esc(g.rashi.name)}</td><td class="mono">${esc(g.dms)}</td>
        <td>${esc(g.nakshatra.name)} (P${g.pada})</td><td>H-${g.houseNum}</td>
        <td>${esc(RASHIS[g.d9Rashi].name)}</td><td>${esc(g.dignity.label)}</td><td>${esc(g.avastha)}</td></tr>`).join('');

      const fd = (dt) => dt.toISOString().slice(0, 10);
      const dashaSections = (d.mahadashas || []).map(m => `
  <h3 class="mh">${esc(m.planet)} Mahadasha — ${m.years} yrs · ${fd(m.start)} → ${fd(m.end)}${m.isCurrent ? ' ● running' : ''}</h3>
  <table><thead><tr><th style="width:18%">Antardasha</th><th style="width:15%">Start</th><th style="width:15%">End</th><th>Pratyantardashas (lord start → end)</th></tr></thead><tbody>
  ${m.antardashas.map(a => `<tr${a.isCurrent ? ' class="cur"' : ''}>
    <td><b>${esc(m.planet)} / ${esc(a.lord)}</b>${a.isCurrent ? ' ●' : ''}</td><td class="mono">${fd(a.start)}</td><td class="mono">${fd(a.end)}</td>
    <td class="pd">${a.pratyantars.map(pd => `<span${pd.isCurrent ? ' class="cp"' : ''}>${esc(pd.lord)} ${fd(pd.start)}→${fd(pd.end)}</span>`).join(' ')}</td></tr>`).join('')}
  </tbody></table>`).join('');
      const yoginiRows = (d.yogini || []).map(y => `<tr${y.isCurrent ? ' class="cur"' : ''}>
        <td><b>${esc(y.name)}</b> (${esc(y.lord)})${y.isCurrent ? ' ●' : ''}</td><td>${y.years} yrs</td><td class="mono">${fd(y.start)}</td><td class="mono">${fd(y.end)}</td></tr>`).join('');

      /* ---- All divisional charts D1 → D60 (Shodashavarga) with placement details ---- */
      const vDefs = (typeof SHODASHAVARGA_DEFS !== 'undefined') ? SHODASHAVARGA_DEFS : [];
      const aL = d.sidereal.Ascendant, mL = d.sidereal.Moon, sL = d.sidereal.Sun, cL = d.sidereal.MC;
      const vOrder = ['Ascendant', 'Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
      const vRashi = (lon, code) => { try { return getVargaRashi(lon, code, aL, mL, sL, cL); } catch (e) { return Math.floor(lon / 30); } };
      const vSvg = (code, ascV, occ) => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('id', 'rpt-varga-' + code); svg.setAttribute('viewBox', '0 0 440 440');
        try {
          if (appState.chartStyle === 'north') drawNorthIndianSVG(svg, ascV, occ);
          else if (appState.chartStyle === 'south') drawSouthIndianSVG(svg, ascV, occ, code);
          else drawEastIndianSVG(svg, ascV, occ, code);
        } catch (e) { return ''; }
        svg.querySelectorAll('[id^="drishti-overlay"]').forEach(n => n.remove());
        svg.querySelectorAll('*').forEach(n => {
          [...n.attributes].forEach(a => { if (/^on/i.test(a.name)) n.removeAttribute(a.name); });
          if (n.classList) n.classList.remove('kundali-draw-anim', 'planet-glyph-anim', 'lagna-badge-glow');
        });
        svg.setAttribute('width', '300'); svg.setAttribute('height', '300');
        return svg.outerHTML;
      };
      const vargaSummaryRows = vDefs.map(v => {
        const cells = vOrder.map(pn => {
          const lon = d.sidereal[pn]; const r = vRashi(lon, v.code);
          const vg = v.code !== 'D1' && r === Math.floor(lon / 30);
          return `<td${vg ? ' class="vg"' : ''}>${esc(RASHIS[r].name.slice(0, 3))}</td>`;
        }).join('');
        return `<tr><td class="l"><b>${esc(v.code)}</b> ${esc(v.sanskrit)}</td>${cells}</tr>`;
      }).join('');
      const vargaCardsHtml2 = vDefs.map(v => {
        const ascV = vRashi(aL, v.code);
        const occ = Array.from({ length: 12 }, () => []);
        const rows = [];
        d.grahas.forEach(g => {
          const vr = vRashi(g.siderealLon, v.code);
          const vg = v.code !== 'D1' && vr === Math.floor(g.siderealLon / 30);
          if (g.planet !== 'Ascendant') {
            const retro = (g.isRetro && !['Rahu', 'Ketu'].includes(g.planet)) ? '(R)' : '';
            const dig = v.code === 'D1' && g.dignity ? g.dignity.code : '';
            occ[vr].push(translateGrahaShort(g.planet) + retro + dig);
          }
          rows.push(`<tr><td><b>${esc(g.planet)}</b>${g.isRetro && !['Rahu', 'Ketu', 'Ascendant'].includes(g.planet) ? ' (R)' : ''}</td><td>${esc(RASHIS[vr].name)}</td><td>H-${((vr - ascV + 12) % 12) + 1}</td><td>${vg ? '<b class="vgt">Vargottama</b>' : ''}</td></tr>`);
        });
        return `<div class="vcard">
          <div class="vh">${esc(v.code)} — ${esc(v.sanskrit)} Chart</div>
          <div class="vs">Lagna: ${esc(RASHIS[ascV].name)} · ${esc(v.domain)}</div>
          <div class="vsvg">${vSvg(v.code, ascV, occ)}</div>
          <table class="vt"><thead><tr><th>Graha</th><th>Rashi</th><th>Bhava</th><th>Note</th></tr></thead><tbody>${rows.join('')}</tbody></table>
        </div>`;
      }).join('');
      const vargaSection = vDefs.length ? `
  <h2 style="page-break-before:always">Divisional Charts (D1 to D60) — Shodashavarga Summary</h2>
  <table class="vm"><thead><tr><th class="l">Varga</th>${vOrder.map(n => `<th>${esc(n.slice(0, 3))}</th>`).join('')}</tr></thead><tbody>${vargaSummaryRows}</tbody></table>
  <div class="vnote">Highlighted cells = Vargottama (same rashi as in D1).</div>
  <h2>All Divisional Charts with Graha Placement Details</h2>
  <div class="vgrid">${vargaCardsHtml2}</div>` : '';

      const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kundali — ${esc(d.name)}</title>
<style>
  :root{--accent-primary:#c2410c;--accent-secondary:#b45309;--text-main:#14100d;--text-muted:#443a31;--chart-fill:rgba(217,119,6,.05);--accent-soft:rgba(194,65,12,.12);--accent-glow:rgba(217,107,39,.2);--bg-primary:#fff}
  *{box-sizing:border-box} body{font-family:"Segoe UI",Arial,sans-serif;color:#14100d;background:#fbf8f3;margin:0;padding:24px;line-height:1.5}
  .wrap{max-width:1000px;margin:0 auto;background:#fff;border:1px solid #e7d9c4;border-radius:14px;padding:28px}
  h1{margin:0;font-family:Georgia,serif;color:#c2410c;font-size:26px} h2{font-family:Georgia,serif;color:#b45309;font-size:18px;margin:26px 0 8px;border-bottom:2px solid #f3e3c7;padding-bottom:4px}
  .sub{color:#443a31;font-size:13px;margin-top:4px}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}
  .box{background:#fbf3e6;border:1px solid #ecd9b8;border-radius:10px;padding:10px 12px;font-size:13px}.box small{display:block;color:#6b5b4a;font-size:11px}
  .charts{display:grid;grid-template-columns:1fr 1fr;gap:18px} .charts div{text-align:center} .charts h3{font-size:14px;margin:6px 0;color:#c2410c}
  svg{max-width:100%;height:auto} svg text{font-family:Segoe UI,Arial,sans-serif}
  .kundali-line{stroke:#b45309} .house-polygon{fill:rgba(217,119,6,.05)} .accent-text{fill:#c2410c}
  table{width:100%;border-collapse:collapse;font-size:12px} th,td{border-bottom:1px solid #eee2cf;padding:6px 6px;text-align:left} th{background:#f7ecd9;font-size:11px;text-transform:uppercase;letter-spacing:.04em}
  .mono{font-family:Consolas,monospace} tr.cur td{background:#e6f6ea}
  h3.mh{font-family:Georgia,serif;font-size:14px;color:#c2410c;margin:18px 0 6px}
  td.pd{font-size:10.5px;line-height:1.7} td.pd span{display:inline-block;margin:0 8px 0 0;white-space:nowrap} td.pd span.cp{background:#cfeeda;border-radius:4px;padding:0 3px;font-weight:700}
  table{page-break-inside:auto} tr{page-break-inside:avoid}
  .vm th,.vm td{text-align:center;padding:5px 4px;font-size:11px}.vm td.l,.vm th.l{text-align:left;white-space:nowrap}.vm td.vg{background:#fde7c8;font-weight:700;color:#c2410c}
  .vnote{font-size:11px;color:#6b5b4a;margin:6px 0 4px}
  .vgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .vcard{border:1px solid #ecd9b8;border-radius:12px;padding:10px;background:#fffdf9;page-break-inside:avoid;break-inside:avoid}
  .vh{font-family:Georgia,serif;font-weight:700;color:#c2410c;font-size:14px}.vs{font-size:11px;color:#6b5b4a;margin-bottom:4px}
  .vsvg{text-align:center}.vsvg svg{width:100%;max-width:260px;height:auto}
  .vt th,.vt td{font-size:10.5px;padding:3px 5px}.vgt{color:#c2410c}
  @media (max-width:700px){.vgrid{grid-template-columns:1fr}}
  .foot{margin-top:22px;font-size:11px;color:#6b5b4a;text-align:center}
  @media (max-width:700px){.grid{grid-template-columns:repeat(2,1fr)}.charts{grid-template-columns:1fr}}
  @media print{body{background:#fff;padding:0}.wrap{border:none;padding:0}}
</style></head><body><div class="wrap">
  <h1>Janma Kundali — ${esc(d.name)}</h1>
  <div class="sub">Born ${esc(d.dob)} at ${esc(d.tob)} (UTC${d.tz >= 0 ? '+' : ''}${d.tz}) · ${esc(d.cityName)} · ${d.lat.toFixed(4)}°, ${d.lon.toFixed(4)}°</div>
  <div class="grid">
    <div class="box"><small>Lagna (Ascendant)</small><b>${esc(asc.rashi.name)} ${esc(asc.dm)}</b></div>
    <div class="box"><small>Janma Rashi (Moon)</small><b>${esc(moon.rashi.name)} ${esc(moon.dm)}</b></div>
    <div class="box"><small>Nakshatra</small><b>${esc(moon.nakshatra.name)} (Pada ${moon.pada})</b></div>
    <div class="box"><small>Ayanamsa</small><b>${esc(formatDMS(d.ayanamsa))}</b></div>
  </div>
  <h2>Charts</h2>
  <div class="charts">
    <div><h3>${esc(leftTitle)}</h3>${cleanSvg('chart-svg-left')}</div>
    <div><h3>${esc(rightTitle)}</h3>${cleanSvg('chart-svg-right')}</div>
  </div>
  <h2>Graha Positions</h2>
  <table><thead><tr><th>Graha</th><th>Rashi</th><th>Degree</th><th>Nakshatra</th><th>Bhava</th><th>D9</th><th>Dignity</th><th>Avastha</th></tr></thead><tbody>${grahaRows}</tbody></table>
  ${vargaSection}
  <h2>Vimshottari Dasha — All Mahadasha, Antardasha &amp; Pratyantardasha</h2>
  ${dashaSections}
  <h2>Yogini Dasha</h2>
  <table><thead><tr><th>Yogini</th><th>Length</th><th>Start</th><th>End</th></tr></thead><tbody>${yoginiRows}</tbody></table>
  <div class="foot">Generated ${new Date().toISOString().slice(0, 10)} by Astro Sangam Pro Maha-Kendra · Lahiri/Drik-style calculations for reference</div>
</div></body></html>`;
      triggerFileDownload(kundaliFileBase() + '.html', 'text/html', html);
      showToast('Kundali report downloaded');
    }


    /* ============================================================================
       VEDIC NUMEROLOGY MODULE (MULANK, BHAGYANK, NAMANK & 3x3 GRID)
       ============================================================================ */
    const VEDIC_ANK_GRAHA = {
      1: { graha: 'Sun (Surya)', traits: 'Leadership, authority, willpower, clarity & self-reliance.' },
      2: { graha: 'Moon (Chandra)', traits: 'Intuition, emotion, adaptability, care & public connect.' },
      3: { graha: 'Jupiter (Guru)', traits: 'Wisdom, teaching, ethics, expansion & counsel.' },
      4: { graha: 'Rahu', traits: 'Unconventional drive, systems, strategy & breaking norms.' },
      5: { graha: 'Mercury (Budha)', traits: 'Intellect, communication, commerce, versatility & craft.' },
      6: { graha: 'Venus (Shukra)', traits: 'Harmony, aesthetics, luxury, relationships & balance.' },
      7: { graha: 'Ketu', traits: 'Analysis, spirituality, research, depth & introspection.' },
      8: { graha: 'Saturn (Shani)', traits: 'Discipline, endurance, karma, structure & long-term grit.' },
      9: { graha: 'Mars (Mangala)', traits: 'Courage, action, initiative, decisiveness & drive.' }
    };

    function reduceToSingleDigit(num) {
      let n = Math.abs(parseInt(num, 10) || 0);
      if (n === 0) return 9;
      while (n > 9) {
        n = String(n).split('').reduce((acc, d) => acc + parseInt(d, 10), 0);
      }
      return n;
    }

    function calcNameNumber(nameStr) {
      const clean = String(nameStr || '').toUpperCase().replace(/[^A-Z]/g, '');
      let sum = 0;
      const pairs = [];
      for (const ch of clean) {
        const val = ((ch.charCodeAt(0) - 65) % 9) + 1;
        sum += val;
        pairs.push(`${ch}:${val}`);
      }
      return {
        rawSum: sum,
        ank: clean ? reduceToSingleDigit(sum) : 0,
        pairs
      };
    }

    function syncNumerologyFromActiveChart() {
      const nameEl = document.getElementById('num-name-input');
      const dobEl = document.getElementById('num-dob-input');
      const activeName = appState.chartData?.name || document.getElementById('input-name')?.value || '';
      const activeDob = appState.chartData?.dob || document.getElementById('input-dob')?.value || '';
      if (nameEl) nameEl.value = activeName;
      if (dobEl) dobEl.value = activeDob;
      calculateVedicNumerology();
    }

    // Mahadasha (45-year cycle starting at Mulank) active x years after birth -> number, or 0
    function numMahaAt(mulank, x) {
      const t = ((x % 45) + 45) % 45;
      let c = 0;
      for (let i = 0; i < 9; i++) {
        const n = ((mulank - 1 + i) % 9) + 1;
        if (t < c + n) return n;
        c += n;
      }
      return 0;
    }

    function renderNumYearGrids() {
      const box = document.getElementById('num-yearwise-grids');
      const selF = document.getElementById('nyw-from');
      const selT = document.getElementById('nyw-to');
      if (!box || !selF || !selT) return;
      const dobVal = document.getElementById('num-dob-input')?.value || '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dobVal)) {
        box.innerHTML = '<p class="text-xs muted-text">Enter a valid date of birth to see year-wise grids.</p>';
        selF.innerHTML = ''; selT.innerHTML = ''; selF.dataset.dob = '';
        return;
      }
      const [by, bm, bd] = dobVal.split('-').map(Number);
      const mulank = reduceToSingleDigit(bd);
      const counts = appState.numGridCounts || {};
      const now = new Date();
      const curY = now.getFullYear();
      if (selF.dataset.dob !== dobVal) {
        const optsY = [];
        for (let y = by + 1; y <= by + 100; y++) optsY.push(y);
        selF.innerHTML = optsY.map(y => `<option value="${y}">${y}</option>`).join('');
        selT.innerHTML = optsY.map(y => `<option value="${y}">${y}</option>`).join('');
        const from = Math.min(Math.max(by + 1, curY - 2), by + 100);
        selF.value = String(from);
        selT.value = String(Math.min(by + 100, from + 19));
        selF.dataset.dob = dobVal;
      }
      let yFrom = parseInt(selF.value, 10), yTo = parseInt(selT.value, 10);
      if (yTo < yFrom) { const tmp = yFrom; yFrom = yTo; yTo = tmp; }
      const order = [3, 1, 9, 6, 7, 5, 2, 8, 4];
      const fmt = (dt) => `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()}`;
      const cards = [];
      for (let y = yFrom; y <= yTo; y++) {
        const start = new Date(y, bm - 1, bd);
        const end = new Date(y + 1, bm - 1, bd);
        const shownStart = new Date(start.getTime() + (y === yFrom ? 0 : 86400000));
        const maha = numMahaAt(mulank, (y - by) + 0.001);
        // Antardasha: same birthday-year formula as the Antar Dasha timeline (Mulank + month + year + weekday)
        const wd = start.getDay();
        const antar = reduceToSingleDigit(mulank + bm + y + (wd === 0 ? 7 : wd));
        const isCur = now >= start && now < end;
        const cells = order.map(d => {
          const c = counts[d] || 0;
          const cls = d === 7 && c ? 'has7' : (d === 2 && c ? 'has2' : '');
          return `<div class="nyw-cell ${cls}">${c ? String(d).repeat(c) : ''}${d === maha ? `<span class="nyw-dot nyw-m">${d}</span>` : ''}${d === antar ? `<span class="nyw-dot nyw-a">${d}</span>` : ''}</div>`;
        }).join('');
        cards.push(`<div class="nyw-card ${isCur ? 'nyw-cur' : ''}"><div class="nyw-head">${fmt(shownStart)}-${fmt(end)}<br>(${y - by + 1} Yrs.)</div><div class="nyw-body">${cells}</div></div>`);
      }
      box.innerHTML = cards.join('');
    }

        function calculateVedicNumerology() {
      const nameVal = document.getElementById('num-name-input')?.value ?? document.getElementById('input-name')?.value ?? '';
      const dobVal = document.getElementById('num-dob-input')?.value ?? document.getElementById('input-dob')?.value ?? '';
      const mobileVal = document.getElementById('num-mobile-input')?.value ?? '';

      let mulank = 0;
      let bhagyank = 0;
      let dayNum = 0;
      const dobDigits = [];

      if (dobVal && /^\d{4}-\d{2}-\d{2}$/.test(dobVal)) {
        const [yyyy, mm, dd] = dobVal.split('-');
        mulank = reduceToSingleDigit(parseInt(dd, 10));
        dayNum = parseInt(dd, 10);
        const allDigits = (yyyy.slice(-2) + mm + dd).split('').map(d => parseInt(d, 10)).filter(d => d >= 1 && d <= 9);
        const totalSum = (yyyy + mm + dd).split('').reduce((a, b) => a + (parseInt(b, 10) || 0), 0);
        bhagyank = reduceToSingleDigit(totalSum);
        dobDigits.push(...allDigits);
      }

      const namankInfo = calcNameNumber(nameVal);

      const sidebarNum = document.getElementById('sidebar-numerology');
      if (sidebarNum && mulank && bhagyank) {
        sidebarNum.textContent = `${mulank} / ${bhagyank}${namankInfo.ank ? ` (${namankInfo.ank})` : ''}`;
      }

      const cardsEl = document.getElementById('numerology-summary-cards');
      if (cardsEl) {
        const items = [
          { label: 'Mulank (Janma Ank)', val: mulank || '—', info: mulank ? VEDIC_ANK_GRAHA[mulank] : null },
          { label: 'Bhagyank (Destiny Ank)', val: bhagyank || '—', info: bhagyank ? VEDIC_ANK_GRAHA[bhagyank] : null },
          { label: 'Namank (Name Ank)', val: namankInfo.ank || '—', sub: namankInfo.rawSum ? `Sum: ${namankInfo.rawSum}` : '', info: namankInfo.ank ? VEDIC_ANK_GRAHA[namankInfo.ank] : null }
        ];
        cardsEl.innerHTML = items.map(it => `
          <div class="p-4 rounded-2xl surface-pill">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold muted-text">${it.label}</span>
              ${it.sub ? `<span class="text-[10px] font-mono accent-text">${it.sub}</span>` : ''}
            </div>
            <div class="font-serif text-3xl font-extrabold accent-text mt-1">${it.val}</div>
            ${it.info ? `
              <div class="text-xs font-bold mt-1">${it.info.graha}</div>
              <p class="text-[11px] muted-text mt-0.5 leading-relaxed">${it.info.traits}</p>
            ` : `<p class="text-[11px] muted-text mt-1">Enter a valid date or name to compute.</p>`}
          </div>
        `).join('');
      }

      const gridEl = document.getElementById('numerology-grid-3x3');
      if (gridEl) {
        const gridOrder = [3, 1, 9, 6, 7, 5, 2, 8, 4];
        const pool = [...dobDigits];
        if (mulank && dayNum >= 10) pool.push(mulank); // single-digit day: Mulank is already in the date digits
        if (bhagyank) pool.push(bhagyank);

        const gc = {}; pool.forEach(d => { gc[d] = (gc[d] || 0) + 1; }); appState.numGridCounts = gc;
        gridEl.innerHTML = gridOrder.map(digit => {
          const count = pool.filter(d => d === digit).length;
          const gName = VEDIC_ANK_GRAHA[digit]?.graha.split(' ')[0] || '';
          return `
            <div class="p-3 rounded-2xl text-center border ${count > 0 ? 'accent-soft-bg border-amber-600/40' : 'bg-black/5 border-black/10 opacity-75'}">
              <div class="text-[10px] font-mono muted-text">${digit} • ${gName}</div>
              <div class="font-mono text-lg font-extrabold ${count > 0 ? 'accent-text' : ''}">${count > 0 ? String(digit).repeat(count) : '—'}</div>
              <div class="text-[10px] font-mono muted-text">${count}×</div>
            </div>
          `;
        }).join('');
      }

      const lettersEl = document.getElementById('numerology-letter-breakdown');
      if (lettersEl) {
        lettersEl.innerHTML = namankInfo.pairs.length
          ? `<div>Total Letter Sum: <strong>${namankInfo.rawSum}</strong> → Reduced Namank: <strong class="accent-text">${namankInfo.ank}</strong></div>
             <div class="flex flex-wrap gap-1.5 pt-1">${namankInfo.pairs.map(p => `<span class="px-2 py-0.5 rounded-lg bg-black/5">${p}</span>`).join('')}</div>`
          : `<span class="muted-text">Type a name above to inspect individual letter values.</span>`;
      }

      renderNumerologyDashaSystem(dobVal, mulank);
      renderNumYearGrids();
      renderNameAndMobileCompatibility(nameVal, dobVal, mobileVal, mulank, bhagyank);
    }

/* ============================================================================
       VEDIC NUMEROLOGY DASHA SYSTEM (MAHA, ANTAR, PRATYANTAR) & COMPATIBILITY
       ============================================================================ */
    const GRAHA_ANK_FRIENDS = {
      1: [1, 2, 3, 5, 9],
      2: [1, 2, 3, 5],
      3: [1, 2, 3, 9],
      4: [5, 6, 7, 8],
      5: [1, 2, 4, 5, 6],
      6: [4, 5, 6, 8],
      7: [3, 4, 6, 7],
      8: [4, 5, 6, 7, 8],
      9: [1, 3, 5, 9]
    };

    if (!appState.numDasha) {
      appState.numDasha = { selectedMahaIdx: 0, selectedAntarIdx: 0 };
    }

    function formatDateISO(dObj) {
      const y = dObj.getFullYear();
      const m = String(dObj.getMonth() + 1).padStart(2, '0');
      const day = String(dObj.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function getAnkCompatibility(ankA, ankB) {
      if (!ankA || !ankB) return { status: 'N/A', label: 'N/A', pts: 0, max: 3.33, note: 'Missing birth or name data' };
      if (ankA === ankB) return { status: 'friendly', label: 'Identical Resonance', pts: 3.33, max: 3.33, note: 'Shared core vibration & instincts' };
      const aLikesB = (GRAHA_ANK_FRIENDS[ankA] || []).includes(ankB);
      const bLikesA = (GRAHA_ANK_FRIENDS[ankB] || []).includes(ankA);
      if (aLikesB && bLikesA) return { status: 'friendly', label: 'Mutual Friends', pts: 3.33, max: 3.33, note: 'Supportive planetary alignment' };
      if (aLikesB || bLikesA) return { status: 'neutral', label: 'One-Way Friendly', pts: 2.2, max: 3.33, note: 'Constructive with mutual adjustment' };
      return { status: 'challenge', label: 'Contrasting / Neutral', pts: 1.0, max: 3.33, note: 'Different priorities; balance via communication' };
    }

    function addYearsExact(baseDate, yearsFloat) {
      const wholeYears = Math.floor(yearsFloat);
      const fracYear = yearsFloat - wholeYears;
      const d = new Date(baseDate.getFullYear() + wholeYears, baseDate.getMonth(), baseDate.getDate());
      return new Date(d.getTime() + fracYear * 365.2425 * 86400 * 1000);
    }

    function buildNumerologyDashaHierarchy(dobVal, mulank) {
      const [yyyy, mm, dd] = dobVal.split('-').map(Number);
      const baseStart = new Date(yyyy, (mm || 1) - 1, dd || 1);
      const mahaList = [];
      let mCursorYears = 0;

      for (let i = 0; i < 9; i++) {
        const mAnk = ((mulank - 1 + i) % 9) + 1;
        const mDurationYears = mAnk; // Each number n (1..9) rules n years; sum(1..9) = 45 years
        const mStart = addYearsExact(baseStart, mCursorYears);
        const mEnd = addYearsExact(baseStart, mCursorYears + mDurationYears);
        const mInfo = VEDIC_ANK_GRAHA[mAnk] || { graha: 'Graha', traits: '' };

        const antarList = [];
        let aCursorYears = 0;
        for (let j = 0; j < 9; j++) {
          const aAnk = ((mAnk - 1 + j) % 9) + 1;
          // Proportional share of Mahadasha across 45-year total: (mDurationYears * aAnk) / 45
          const aDurationYears = (mDurationYears * aAnk) / 45;
          const aStart = addYearsExact(mStart, aCursorYears);
          const aEnd = addYearsExact(mStart, aCursorYears + aDurationYears);
          const aInfo = VEDIC_ANK_GRAHA[aAnk] || { graha: 'Graha' };

          const pratyantarList = [];
          let pCursorYears = 0;
          for (let k = 0; k < 9; k++) {
            const pAnk = ((aAnk - 1 + k) % 9) + 1;
            const pDurationYears = (aDurationYears * pAnk) / 45;
            const pStart = addYearsExact(aStart, pCursorYears);
            const pEnd = addYearsExact(aStart, pCursorYears + pDurationYears);
            const pInfo = VEDIC_ANK_GRAHA[pAnk] || { graha: 'Graha' };
            pratyantarList.push({
              idx: k,
              ank: pAnk,
              graha: pInfo.graha.split(' ')[0],
              startStr: formatDateISO(pStart),
              endStr: formatDateISO(pEnd)
            });
            pCursorYears += pDurationYears;
          }

          antarList.push({
            idx: j,
            ank: aAnk,
            graha: aInfo.graha.split(' ')[0],
            startStr: formatDateISO(aStart),
            endStr: formatDateISO(aEnd),
            pratyantars: pratyantarList
          });
          aCursorYears += aDurationYears;
        }

        mahaList.push({
          idx: i,
          ank: mAnk,
          durationYears: mDurationYears,
          graha: mInfo.graha,
          traits: mInfo.traits,
          startStr: formatDateISO(mStart),
          endStr: formatDateISO(mEnd),
          startYear: mStart.getFullYear(),
          endYear: mEnd.getFullYear(),
          antars: antarList
        });

        mCursorYears += mDurationYears;
      }

      return mahaList;
    }

    function selectNumMahaDasha(idx) {
      appState.numDasha.selectedMahaIdx = idx;
      appState.numDasha.selectedAntarIdx = 0;
      calculateVedicNumerology();
    }

    function selectNumAntarDasha(idx) {
      appState.numDasha.selectedAntarIdx = idx;
      calculateVedicNumerology();
    }

    function renderNumerologyDashaSystem(dobVal, mulank) {
      const gridEl = document.getElementById('numerology-dasha-grid');
      const antarTbody = document.getElementById('num-antar-tbody');
      const pratyTbody = document.getElementById('num-pratyantar-tbody');
      const antarHdr = document.getElementById('num-antar-header');
      const pratyHdr = document.getElementById('num-pratyantar-header');
      const activeBadge = document.getElementById('num-active-personal-year');
      if (!gridEl) return;

      if (!dobVal || !/^\d{4}-\d{2}-\d{2}$/.test(dobVal) || !mulank) {
        if (activeBadge) activeBadge.textContent = 'Active Period: —';
        gridEl.innerHTML = '<div class="p-3 rounded-xl bg-black/5 muted-text col-span-full">Enter a valid Date of Birth to view Maha Dasha, Antar Dasha &amp; Pratyantar Dasha.</div>';
        if (antarTbody) antarTbody.innerHTML = '';
        if (pratyTbody) pratyTbody.innerHTML = '';
        return;
      }

      const [yyyy, mm] = dobVal.split('-').map(Number);
      const mahaList = buildNumerologyDashaHierarchy(dobVal, mulank);
      const now = new Date();
      const nowIso = formatDateISO(now);

      let currentMaha = mahaList.find(m => nowIso >= m.startStr && nowIso < m.endStr) || mahaList[0];
      let currentAntar = currentMaha.antars.find(a => nowIso >= a.startStr && nowIso < a.endStr) || currentMaha.antars[0];
      let currentPraty = currentAntar.pratyantars.find(p => nowIso >= p.startStr && nowIso < p.endStr) || currentAntar.pratyantars[0];

      const mIdx = Math.min(8, Math.max(0, appState.numDasha.selectedMahaIdx || 0));
      const selMaha = mahaList[mIdx];
      const aIdx = Math.min(8, Math.max(0, appState.numDasha.selectedAntarIdx || 0));
      const selAntar = selMaha.antars[aIdx];

      const personalYearAnk = reduceToSingleDigit(
        String(now.getFullYear()).split('').reduce((acc, ch) => acc + (parseInt(ch, 10) || 0), 0) +
        reduceToSingleDigit(mm || 1) +
        mulank
      );

      if (activeBadge) {
        activeBadge.textContent = `Now: M#${currentMaha.ank} (${currentMaha.graha.split(' ')[0]}) → A#${currentAntar.ank} (${currentAntar.graha}) → P#${currentPraty.ank} (${currentPraty.graha}) • PY:${personalYearAnk}`;
      }

      gridEl.innerHTML = mahaList.map(m => {
        const isSelected = m.idx === mIdx;
        const isNow = m.idx === currentMaha.idx;
        return `
          <button type="button" onclick="selectNumMahaDasha(${m.idx})" class="text-left p-3.5 rounded-2xl border transition cursor-pointer ${
            isSelected
              ? 'accent-soft-bg border-amber-600 ring-2 ring-amber-500/40'
              : 'bg-black/5 border-black/10 hover:border-amber-500/40'
          }">
            <div class="flex items-center justify-between gap-1">
              <span class="font-mono font-bold accent-text">Maha Dasha #${m.idx + 1} • Ank ${m.ank}</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded-full ${isNow ? 'accent-gradient-bg text-white font-bold' : 'surface-pill muted-text'}">${m.durationYears}y (${m.startYear}–${m.endYear})${isNow ? ' • NOW' : ''}</span>
            </div>
            <div class="font-bold text-xs mt-1">${m.graha}</div>
            <p class="text-[11px] muted-text mt-1 leading-relaxed">${m.traits}</p>
          </button>
        `;
      }).join('');

      if (antarHdr) {
        antarHdr.textContent = `Antar Dasha under Maha #${selMaha.ank} (${selMaha.graha.split(' ')[0]} • ${selMaha.startStr} to ${selMaha.endStr})`;
      }
      if (antarTbody) {
        antarTbody.innerHTML = selMaha.antars.map(a => {
          const isSelA = a.idx === aIdx;
          const isNowA = nowIso >= a.startStr && nowIso < a.endStr;
          return `
            <tr onclick="selectNumAntarDasha(${a.idx})" class="cursor-pointer transition ${isSelA ? 'accent-soft-bg font-bold' : 'hover:bg-black/5'}">
              <td class="py-1.5 px-2 accent-text">Antar #${a.ank}${isNowA ? ' ●' : ''}</td>
              <td class="py-1.5 px-2">${a.graha}</td>
              <td class="py-1.5 px-2">${a.startStr}</td>
              <td class="py-1.5 px-2">${a.endStr}</td>
            </tr>
          `;
        }).join('');
      }

      if (pratyHdr) {
        pratyHdr.textContent = `Pratyantar Dasha under Antar #${selAntar.ank} (${selAntar.graha} • ${selAntar.startStr} to ${selAntar.endStr})`;
      }
      if (pratyTbody) {
        pratyTbody.innerHTML = selAntar.pratyantars.map(p => {
          const isNowP = nowIso >= p.startStr && nowIso < p.endStr;
          return `
            <tr class="${isNowP ? 'accent-soft-bg font-bold' : ''}">
              <td class="py-1.5 px-2 accent-text">Pratyantar #${p.ank}${isNowP ? ' ●' : ''}</td>
              <td class="py-1.5 px-2">${p.graha}</td>
              <td class="py-1.5 px-2">${p.startStr}</td>
              <td class="py-1.5 px-2">${p.endStr}</td>
            </tr>
          `;
        }).join('');
      }

      const bdayStrip = document.getElementById('num-bday-antar-strip');
      const bdaySum = document.getElementById('num-bday-antar-summary');
      if (bdayStrip) {
        const curYr = now.getFullYear();
        const bItems = [];
        for (let offset = -2; offset <= 7; offset++) {
          const yr = curYr + offset;
          const bdayDate = new Date(yr, (mm || 1) - 1, (dobVal.split('-')[2] || 1));
          const wd = bdayDate.getDay(); // Sun=0..Sat=6 -> Vedic weekday 1..7 (Sun=1, Mon=2 ... Sat=7)
          const vedicWd = wd === 0 ? 7 : wd;
          const antarNum = reduceToSingleDigit(mulank + (mm || 1) + yr + vedicWd);
          const gShort = (VEDIC_ANK_GRAHA[antarNum]?.graha || '').split(' ')[0];
          const isCurYr = yr === curYr;
          bItems.push(`
            <div class="p-2 rounded-xl border ${isCurYr ? 'accent-soft-bg border-amber-600 font-bold' : 'surface-pill border-black/10'}">
              <div class="flex items-center justify-between text-[10px]">
                <span>${yr}</span>
                <span class="accent-text">Ank ${antarNum}</span>
              </div>
              <div class="text-[11px] mt-0.5">${gShort} <span class="muted-text text-[10px]">(WD:${vedicWd})</span></div>
            </div>
          `);
        }
        bdayStrip.innerHTML = bItems.join('');
        if (bdaySum) {
          const curWd = new Date(curYr, (mm || 1) - 1, (dobVal.split('-')[2] || 1)).getDay();
          const curVedicWd = curWd === 0 ? 7 : curWd;
          const curAntar = reduceToSingleDigit(mulank + (mm || 1) + curYr + curVedicWd);
          bdaySum.textContent = `Current Birthday Year (${curYr}) Antar: Ank ${curAntar} (${(VEDIC_ANK_GRAHA[curAntar]?.graha || '').split(' ')[0]})`;
        }
      }
    }

    function suggestNameCorrections(rawName, mulank, bhagyank) {
      const clean = String(rawName || '').trim();
      if (!clean) return { currentAnk: 0, currentSum: 0, targetAnks: [], suggestions: [] };
      const currentInfo = calcNameNumber(clean);
      const targets = [...new Set([mulank, bhagyank].filter(Boolean))];
      const matchedTarget = targets.find(t => t === currentInfo.ank);

      const candidates = [];
      const suffixes = ['A', 'AA', 'I', 'EE', 'H', 'N', 'S', 'R', 'M'];
      for (const suf of suffixes) {
        const trial = clean + suf;
        const info = calcNameNumber(trial);
        if (targets.includes(info.ank)) {
          candidates.push({
            spelling: trial,
            ank: info.ank,
            sum: info.rawSum,
            reason: info.ank === bhagyank ? 'Matches Bhagyank (Destiny)' : 'Matches Mulank (Janma Ank)'
          });
        }
      }

      // Also check friendly target numbers if no suffix hit
      if (!candidates.length && targets.length) {
        for (const t of targets) {
          const diff = ((t - currentInfo.ank + 9) % 9);
          const addVal = diff === 0 ? 9 : diff;
          const letterCode = 64 + addVal;
          const ch = String.fromCharCode(letterCode);
          const trial = clean + ch;
          const info = calcNameNumber(trial);
          candidates.push({
            spelling: trial,
            ank: info.ank,
            sum: info.rawSum,
            reason: `Aligns toward Ank ${t} (${VEDIC_ANK_GRAHA[t]?.graha.split(' ')[0] || ''})`
          });
        }
      }

      return {
        currentAnk: currentInfo.ank,
        currentSum: currentInfo.rawSum,
        isAligned: Boolean(matchedTarget),
        suggestions: candidates.slice(0, 4)
      };
    }

    function analyzeMobileNumberWithDob(mobileRaw, mulank, bhagyank) {
      const digitsOnly = String(mobileRaw || '').replace(/\D/g, '');
      if (!digitsOnly) {
        return {
          hasValue: false,
          badgeText: 'Mobile Ank: —',
          html: '<p class="muted-text">Enter a mobile number above to check its Vedic Ank and compatibility with your Mulank &amp; Bhagyank.</p>'
        };
      }

      const digitSum = digitsOnly.split('').reduce((acc, d) => acc + parseInt(d, 10), 0);
      const mobileAnk = reduceToSingleDigit(digitSum);
      const compMulank = getAnkCompatibility(mobileAnk, mulank);
      const compBhagyank = getAnkCompatibility(mobileAnk, bhagyank);
      const gInfo = VEDIC_ANK_GRAHA[mobileAnk];

      const avgPts = mulank && bhagyank ? ((compMulank.pts + compBhagyank.pts) / (compMulank.max + compBhagyank.max)) * 10 : 0;
      const verdict = avgPts >= 7.5 ? 'Favourable Mobile Vibration' : avgPts >= 5.0 ? 'Moderately Supportive' : 'Contrasting / Watchful';

      return {
        hasValue: true,
        mobileAnk,
        badgeText: `Mobile Ank: ${mobileAnk} (${gInfo?.graha.split(' ')[0] || ''})`,
        html: `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span>Digits: <strong>${digitsOnly}</strong> (Sum: <strong>${digitSum}</strong>)</span>
            <span class="px-2.5 py-0.5 rounded-full accent-soft-bg accent-text font-mono font-bold">Ank ${mobileAnk} • ${gInfo?.graha || ''}</span>
          </div>
          <div class="text-xs font-bold accent-text">${verdict}</div>
          <ul class="space-y-1 text-[11px] muted-text list-disc pl-4">
            <li><strong>vs. Mulank (${mulank || '—'}):</strong> ${compMulank.label} — ${compMulank.note}</li>
            <li><strong>vs. Bhagyank (${bhagyank || '—'}):</strong> ${compBhagyank.label} — ${compBhagyank.note}</li>
          </ul>
          <p class="text-[11px] muted-text">${gInfo?.traits || ''}</p>
        `
      };
    }

    function renderNameAndMobileCompatibility(nameVal, dobVal, mobileVal, mulank, bhagyank) {
      const nameBox = document.getElementById('num-name-compat-body');
      const corrBox = document.getElementById('num-name-correction-box');
      const mobBox = document.getElementById('num-mobile-compat-body');
      const mobBadge = document.getElementById('num-mobile-score-badge');

      const nameInfo = calcNameNumber(nameVal);
      if (nameBox) {
        if (!nameInfo.ank) {
          nameBox.innerHTML = '<p class="muted-text">Enter a full name above to evaluate Name compatibility with your Date of Birth.</p>';
        } else {
          const cM = getAnkCompatibility(nameInfo.ank, mulank);
          const cB = getAnkCompatibility(nameInfo.ank, bhagyank);
          nameBox.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span>Name: <strong>${nameVal}</strong> (Sum: <strong>${nameInfo.rawSum}</strong>)</span>
              <span class="px-2.5 py-0.5 rounded-full accent-soft-bg accent-text font-mono font-bold">Namank ${nameInfo.ank} • ${VEDIC_ANK_GRAHA[nameInfo.ank]?.graha.split(' ')[0] || ''}</span>
            </div>
            <ul class="space-y-1 text-[11px] muted-text list-disc pl-4">
              <li><strong>With Mulank (${mulank || '—'}):</strong> ${cM.label} (${cM.note})</li>
              <li><strong>With Bhagyank (${bhagyank || '—'}):</strong> ${cB.label} (${cB.note})</li>
            </ul>
          `;
        }
      }

      if (corrBox) {
        const corr = suggestNameCorrections(nameVal, mulank, bhagyank);
        if (!corr.currentAnk) {
          corrBox.innerHTML = '<div class="text-[11px] muted-text">Name correction suggestions appear once a name and DOB are provided.</div>';
        } else if (corr.isAligned) {
          corrBox.innerHTML = `<div class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">✓ Current spelling "${nameVal}" already aligns directly with your core birth Ank (${corr.currentAnk}).</div>`;
        } else {
          corrBox.innerHTML = `
            <div class="text-[11px] font-bold accent-text">Suggested Spelling Adjustments (toward Mulank ${mulank || '—'} / Bhagyank ${bhagyank || '—'}):</div>
            <div class="flex flex-wrap gap-1.5 mt-1">
              ${corr.suggestions.map(s => `
                <span class="px-2.5 py-1 rounded-xl surface-pill font-mono text-[11px]">
                  <strong>${s.spelling}</strong> → Ank ${s.ank} <span class="muted-text">(${s.reason})</span>
                </span>
              `).join('')}
            </div>
          `;
        }
      }

      const mobRes = analyzeMobileNumberWithDob(mobileVal, mulank, bhagyank);
      if (mobBox) mobBox.innerHTML = mobRes.html;
      if (mobBadge) mobBadge.textContent = mobRes.badgeText;
    }

    function calculateMilanNumerology(chartA, chartB) {
      const tbody = document.getElementById('milan-num-tbody');
      const summaryEl = document.getElementById('milan-num-summary');
      const badgeEl = document.getElementById('milan-num-score-badge');
      const extraNotesEl = document.getElementById('milan-num-extra-notes');
      if (!tbody) return;

      const nameA = document.getElementById('milan-a-name')?.value || 'Partner A';
      const nameB = document.getElementById('milan-b-name')?.value || 'Partner B';
      const dobA = document.getElementById('milan-a-dob')?.value || '';
      const dobB = document.getElementById('milan-b-dob')?.value || '';
      const mobileVal = document.getElementById('num-mobile-input')?.value || '';

      const extractNums = (dobStr, nmStr) => {
        let m = 0, b = 0;
        if (dobStr && /^\d{4}-\d{2}-\d{2}$/.test(dobStr)) {
          const [y, mo, da] = dobStr.split('-');
          m = reduceToSingleDigit(parseInt(da, 10));
          b = reduceToSingleDigit((y + mo + da).split('').reduce((s, d) => s + (parseInt(d, 10) || 0), 0));
        }
        const n = calcNameNumber(nmStr).ank;
        return { m, b, n };
      };

      const pA = extractNums(dobA, nameA);
      const pB = extractNums(dobB, nameB);

      const cMulank = getAnkCompatibility(pA.m, pB.m);
      const cBhagyank = getAnkCompatibility(pA.b, pB.b);
      const cNamank = getAnkCompatibility(pA.n, pB.n);

      const rawPts = cMulank.pts + cBhagyank.pts + cNamank.pts;
      const scaled10 = Math.min(10, Math.round((rawPts / 10) * 100) / 10);

      if (badgeEl) badgeEl.textContent = `Numerology Score: ${scaled10.toFixed(1)} / 10`;
      if (summaryEl) {
        summaryEl.innerHTML = `<strong>${nameA}</strong> (Mulank ${pA.m || '—'} / Bhagyank ${pA.b || '—'} / Namank ${pA.n || '—'}) vs. <strong>${nameB}</strong> (Mulank ${pB.m || '—'} / Bhagyank ${pB.b || '—'} / Namank ${pB.n || '—'}) — ${
          scaled10 >= 7.5 ? 'Strong numerological harmony across core numbers.' :
          scaled10 >= 5.0 ? 'Balanced numerological match with complementary strengths.' :
          'Mixed number vibrations; mindful communication strengthens alignment.'
        }`;
      }

      const rows = [
        { aspect: 'Mulank (Janma Ank)', aVal: pA.m ? `${pA.m} (${VEDIC_ANK_GRAHA[pA.m].graha.split(' ')[0]})` : '—', bVal: pB.m ? `${pB.m} (${VEDIC_ANK_GRAHA[pB.m].graha.split(' ')[0]})` : '—', comp: cMulank },
        { aspect: 'Bhagyank (Destiny Ank)', aVal: pA.b ? `${pA.b} (${VEDIC_ANK_GRAHA[pA.b].graha.split(' ')[0]})` : '—', bVal: pB.b ? `${pB.b} (${VEDIC_ANK_GRAHA[pB.b].graha.split(' ')[0]})` : '—', comp: cBhagyank },
        { aspect: 'Namank (Name Ank)', aVal: pA.n ? `${pA.n} (${VEDIC_ANK_GRAHA[pA.n].graha.split(' ')[0]})` : '—', bVal: pB.n ? `${pB.n} (${VEDIC_ANK_GRAHA[pB.n].graha.split(' ')[0]})` : '—', comp: cNamank }
      ];

      tbody.innerHTML = rows.map(r => `
        <tr>
          <td class="py-2 px-2 font-sans font-bold">${r.aspect}</td>
          <td class="py-2 px-2">${r.aVal}</td>
          <td class="py-2 px-2">${r.bVal}</td>
          <td class="py-2 px-2 font-sans">${r.comp.label}</td>
          <td class="py-2 px-2 font-bold accent-text">${r.comp.pts.toFixed(1)}</td>
        </tr>
      `).join('');

      if (extraNotesEl) {
        const corrA = suggestNameCorrections(nameA, pA.m, pA.b);
        const corrB = suggestNameCorrections(nameB, pB.m, pB.b);
        const mobA = analyzeMobileNumberWithDob(mobileVal, pA.m, pA.b);
        extraNotesEl.innerHTML = `
          <div class="p-3 rounded-xl bg-black/5">
            <div class="font-bold accent-text mb-1">Name Alignment &amp; Correction Notes</div>
            <div class="text-[11px] muted-text"><strong>${nameA}:</strong> ${corrA.isAligned ? 'Aligned with DOB numbers.' : (corrA.suggestions[0] ? `Try "${corrA.suggestions[0].spelling}" (Ank ${corrA.suggestions[0].ank})` : '—')}</div>
            <div class="text-[11px] muted-text mt-1"><strong>${nameB}:</strong> ${corrB.isAligned ? 'Aligned with DOB numbers.' : (corrB.suggestions[0] ? `Try "${corrB.suggestions[0].spelling}" (Ank ${corrB.suggestions[0].ank})` : '—')}</div>
          </div>
          <div class="p-3 rounded-xl bg-black/5">
            <div class="font-bold accent-text mb-1">Mobile Number Check (with ${nameA} DOB)</div>
            <div class="text-[11px] muted-text">${mobA.hasValue ? `${mobA.badgeText} — ${mobA.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140)}…` : 'Enter a mobile number in the Vedic Numerology tab to check compatibility.'}</div>
          </div>
        `;
      }
    }

    window.onload = function () {
      renderCelebrityList();
      initMandalaGeometry();
      initCelestialMotionCanvas();
      loadSavedProfiles();
      calculateKundali();
      calculateKundaliMilan();
      drawTarotSpread(false);
      resolveTarotRealImages().then(() => { if (typeof renderTarotCodexGrid === 'function') renderTarotCodexGrid(); });
      syncVargaSelectLabels();
      triggerCardMotionGraphics(document);
      setInterval(tickLiveHora, 1000);
    };
  