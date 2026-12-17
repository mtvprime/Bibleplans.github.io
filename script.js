/* ============================================
   BIBLE PLANS & DEVOTIONS - script.js
   ============================================ */

/* ---------- 1. BIBLE BOOKS DATA (66 books) ---------- */
const BIBLE_BOOKS = [
    { name: "Genesis", chapters: 50, testament: "OT" },
    { name: "Exodus", chapters: 40, testament: "OT" },
    { name: "Leviticus", chapters: 27, testament: "OT" },
    { name: "Numbers", chapters: 36, testament: "OT" },
    { name: "Deuteronomy", chapters: 34, testament: "OT" },
    { name: "Joshua", chapters: 24, testament: "OT" },
    { name: "Judges", chapters: 21, testament: "OT" },
    { name: "Ruth", chapters: 4, testament: "OT" },
    { name: "1 Samuel", chapters: 31, testament: "OT" },
    { name: "2 Samuel", chapters: 24, testament: "OT" },
    { name: "1 Kings", chapters: 22, testament: "OT" },
    { name: "2 Kings", chapters: 25, testament: "OT" },
    { name: "1 Chronicles", chapters: 29, testament: "OT" },
    { name: "2 Chronicles", chapters: 36, testament: "OT" },
    { name: "Ezra", chapters: 10, testament: "OT" },
    { name: "Nehemiah", chapters: 13, testament: "OT" },
    { name: "Esther", chapters: 10, testament: "OT" },
    { name: "Job", chapters: 42, testament: "OT" },
    { name: "Psalms", chapters: 150, testament: "OT" },
    { name: "Proverbs", chapters: 31, testament: "OT" },
    { name: "Ecclesiastes", chapters: 12, testament: "OT" },
    { name: "Song of Solomon", chapters: 8, testament: "OT" },
    { name: "Isaiah", chapters: 66, testament: "OT" },
    { name: "Jeremiah", chapters: 52, testament: "OT" },
    { name: "Lamentations", chapters: 5, testament: "OT" },
    { name: "Ezekiel", chapters: 48, testament: "OT" },
    { name: "Daniel", chapters: 12, testament: "OT" },
    { name: "Hosea", chapters: 14, testament: "OT" },
    { name: "Joel", chapters: 3, testament: "OT" },
    { name: "Amos", chapters: 9, testament: "OT" },
    { name: "Obadiah", chapters: 1, testament: "OT" },
    { name: "Jonah", chapters: 4, testament: "OT" },
    { name: "Micah", chapters: 7, testament: "OT" },
    { name: "Nahum", chapters: 3, testament: "OT" },
    { name: "Habakkuk", chapters: 3, testament: "OT" },
    { name: "Zephaniah", chapters: 3, testament: "OT" },
    { name: "Haggai", chapters: 2, testament: "OT" },
    { name: "Zechariah", chapters: 14, testament: "OT" },
    { name: "Malachi", chapters: 4, testament: "OT" },
    { name: "Matthew", chapters: 28, testament: "NT" },
    { name: "Mark", chapters: 16, testament: "NT" },
    { name: "Luke", chapters: 24, testament: "NT" },
    { name: "John", chapters: 21, testament: "NT" },
    { name: "Acts", chapters: 28, testament: "NT" },
    { name: "Romans", chapters: 16, testament: "NT" },
    { name: "1 Corinthians", chapters: 16, testament: "NT" },
    { name: "2 Corinthians", chapters: 13, testament: "NT" },
    { name: "Galatians", chapters: 6, testament: "NT" },
    { name: "Ephesians", chapters: 6, testament: "NT" },
    { name: "Philippians", chapters: 4, testament: "NT" },
    { name: "Colossians", chapters: 4, testament: "NT" },
    { name: "1 Thessalonians", chapters: 5, testament: "NT" },
    { name: "2 Thessalonians", chapters: 3, testament: "NT" },
    { name: "1 Timothy", chapters: 6, testament: "NT" },
    { name: "2 Timothy", chapters: 4, testament: "NT" },
    { name: "Titus", chapters: 3, testament: "NT" },
    { name: "Philemon", chapters: 1, testament: "NT" },
    { name: "Hebrews", chapters: 13, testament: "NT" },
    { name: "James", chapters: 5, testament: "NT" },
    { name: "1 Peter", chapters: 5, testament: "NT" },
    { name: "2 Peter", chapters: 3, testament: "NT" },
    { name: "1 John", chapters: 5, testament: "NT" },
    { name: "2 John", chapters: 1, testament: "NT" },
    { name: "3 John", chapters: 1, testament: "NT" },
    { name: "Jude", chapters: 1, testament: "NT" },
    { name: "Revelation", chapters: 22, testament: "NT" }
];
/* END_OF_BIBLE_BOOKS */

/* ---------- 2. SAMPLE VERSES for the reader (curated) ---------- */
const SAMPLE_VERSES = {
    "Genesis 1:1": "In the beginning God created the heavens and the earth.",
    "Genesis 1:2": "Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.",
    "Genesis 1:3": "And God said, \"Let there be light,\" and there was light.",
    "Genesis 1:4": "God saw that the light was good, and he separated the light from the darkness.",
    "Genesis 1:5": "God called the light \"day,\" and the darkness he called \"night.\" And there was evening, and there was morning—the first day.",
    "Psalms 23:1": "The LORD is my shepherd, I lack nothing.",
    "Psalms 23:2": "He makes me lie down in green pastures, he leads me beside quiet waters,",
    "Psalms 23:3": "he refreshes my soul. He guides me along the right paths for his name's sake.",
    "Psalms 23:4": "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",
    "Psalms 23:5": "You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows.",
    "Psalms 23:6": "Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the LORD forever.",
    "Psalms 119:105": "Your word is a lamp for my feet, a light on my path.",
    "Psalms 46:1": "God is our refuge and strength, an ever-present help in trouble.",
    "Psalms 46:10": "Be still, and know that I am God.",
    "Proverbs 3:5": "Trust in the LORD with all your heart and lean not on your own understanding;",
    "Proverbs 3:6": "in all your ways submit to him, and he will make your paths straight.",
    "Isaiah 40:31": "But those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    "Isaiah 41:10": "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    "Jeremiah 29:11": "For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, plans to give you hope and a future.",
    "Matthew 11:28": "Come to me, all you who are weary and burdened, and I will give you rest.",
    "Matthew 11:29": "Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls.",
    "John 3:16": "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    "John 14:6": "Jesus answered, \"I am the way and the truth and the life. No one comes to the Father except through me.\"",
    "John 14:27": "Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid.",
    "Romans 8:28": "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    "1 Corinthians 13:4": "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
    "Philippians 4:6": "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    "Philippians 4:13": "I can do all this through him who gives me strength.",
    "Hebrews 11:1": "Now faith is confidence in what we hope for and assurance about what we do not see.",
    "James 1:5": "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
    "1 Peter 5:7": "Cast all your anxiety on him because he cares for you.",
    "Revelation 21:4": "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away."
};
/* END_OF_SAMPLE_VERSES */

/* ---------- 3. EMOTIONS & FEELINGS DATA (part 1) ---------- */
const EMOTIONS = [
    {
        title: "Love",
        icon: "❤️",
        description: "God's unconditional love for you, and how to love others deeply.",
        verses: [
            { ref: "John 3:16", text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
            { ref: "1 Corinthians 13:4-5", text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud." },
            { ref: "1 John 4:19", text: "We love because he first loved us." },
            { ref: "Romans 5:8", text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us." }
        ]
    },
    {
        title: "Patience",
        icon: "⏳",
        description: "Waiting on God's timing with a calm and trusting heart.",
        verses: [
            { ref: "Romans 12:12", text: "Be joyful in hope, patient in affliction, faithful in prayer." },
            { ref: "Psalm 37:7", text: "Be still before the LORD and wait patiently for him." },
            { ref: "Ecclesiastes 7:8", text: "The end of a matter is better than its beginning, and patience is better than pride." },
            { ref: "James 5:7", text: "Be patient, then, brothers and sisters, until the Lord's coming." }
        ]
    },
    {
        title: "Endurance",
        icon: "🏃",
        description: "Running your race with perseverance, never giving up.",
        verses: [
            { ref: "Hebrews 12:1", text: "Let us throw off everything that hinders and run with perseverance the race marked out for us." },
            { ref: "James 1:12", text: "Blessed is the one who perseveres under trial because, having stood the test, that person will receive the crown of life." },
            { ref: "Galatians 6:9", text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up." },
            { ref: "2 Timothy 2:12", text: "If we endure, we will also reign with him." }
        ]
    },
    {
        title: "Anxiety",
        icon: "🌊",
        description: "Trading worry for God's perfect peace that guards your heart.",
        verses: [
            { ref: "Philippians 4:6-7", text: "Do not be anxious about anything, but in every situation, by prayer and petition, present your requests to God." },
            { ref: "1 Peter 5:7", text: "Cast all your anxiety on him because he cares for you." },
            { ref: "Matthew 6:34", text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself." },
            { ref: "Psalm 94:19", text: "When anxiety was great within me, your consolation brought me joy." }
        ]
    },
    {
        title: "Fear",
        icon: "🛡️",
        description: "Courage and assurance — God is with you in every battle.",
        verses: [
            { ref: "Isaiah 41:10", text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you." },
            { ref: "2 Timothy 1:7", text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline." },
            { ref: "Psalm 27:1", text: "The LORD is my light and my salvation—whom shall I fear?" },
            { ref: "1 John 4:18", text: "There is no fear in love. But perfect love drives out fear." }
        ]
    },
    {
        title: "Hope",
        icon: "🌅",
        description: "An anchor for the soul — God's promises never fail.",
        verses: [
            { ref: "Jeremiah 29:11", text: "For I know the plans I have for you, declares the LORD, plans to give you hope and a future." },
            { ref: "Romans 15:13", text: "May the God of hope fill you with all joy and peace as you trust in him." },
            { ref: "Lamentations 3:22-23", text: "His compassions never fail. They are new every morning; great is your faithfulness." },
            { ref: "Hebrews 11:1", text: "Now faith is confidence in what we hope for and assurance about what we do not see." }
        ]
    },
    {
        title: "Strength",
        icon: "💪",
        description: "Renewed strength when you feel weak and worn out.",
        verses: [
            { ref: "Isaiah 40:31", text: "But those who hope in the LORD will renew their strength. They will soar on wings like eagles." },
            { ref: "Philippians 4:13", text: "I can do all this through him who gives me strength." },
            { ref: "Psalm 46:1", text: "God is our refuge and strength, an ever-present help in trouble." },
            { ref: "2 Corinthians 12:9", text: "My grace is sufficient for you, for my power is made perfect in weakness." }
        ]
    }
];
/* END_OF_EMOTIONS_PART1 */

/* ---------- 3b. EMOTIONS & FEELINGS DATA (part 2) ---------- */
EMOTIONS.push(
    {
        title: "Grief",
        icon: "🕊️",
        description: "Comfort in loss — the God of all compassion is near.",
        verses: [
            { ref: "Matthew 5:4", text: "Blessed are those who mourn, for they will be comforted." },
            { ref: "Psalm 34:18", text: "The LORD is close to the brokenhearted and saves those who are crushed in spirit." },
            { ref: "Revelation 21:4", text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain." },
            { ref: "John 11:25", text: "I am the resurrection and the life. The one who believes in me will live, even though they die." }
        ]
    },
    {
        title: "Joy",
        icon: "😊",
        description: "Deep, lasting gladness that doesn't depend on circumstances.",
        verses: [
            { ref: "Nehemiah 8:10", text: "Do not grieve, for the joy of the LORD is your strength." },
            { ref: "Psalm 16:11", text: "You make known to me the path of life; you will fill me with joy in your presence." },
            { ref: "James 1:2", text: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds." },
            { ref: "John 15:11", text: "I have told you this so that my joy may be in you and that your joy may be complete." }
        ]
    },
    {
        title: "Forgiveness",
        icon: "🤲",
        description: "Receiving God's forgiveness and extending it to others.",
        verses: [
            { ref: "1 John 1:9", text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness." },
            { ref: "Colossians 3:13", text: "Forgive as the Lord forgave you." },
            { ref: "Ephesians 4:32", text: "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you." },
            { ref: "Matthew 6:14", text: "If you forgive other people when they sin against you, your heavenly Father will also forgive you." }
        ]
    },
    {
        title: "Peace",
        icon: "🌿",
        description: "Still waters for a troubled soul — rest in Christ.",
        verses: [
            { ref: "John 14:27", text: "Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid." },
            { ref: "Isaiah 26:3", text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you." },
            { ref: "Philippians 4:7", text: "The peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus." },
            { ref: "Psalm 23:2", text: "He makes me lie down in green pastures, he leads me beside quiet waters." }
        ]
    },
    {
        title: "Wisdom",
        icon: "📖",
        description: "Seeking godly counsel for life's important decisions.",
        verses: [
            { ref: "James 1:5", text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault." },
            { ref: "Proverbs 3:5-6", text: "Trust in the LORD with all your heart and lean not on your own understanding; in all your ways submit to him." },
            { ref: "Proverbs 2:6", text: "For the LORD gives wisdom; from his mouth come knowledge and understanding." },
            { ref: "Psalm 119:105", text: "Your word is a lamp for my feet, a light on my path." }
        ]
    },
    {
        title: "Loneliness",
        icon: "🌙",
        description: "You are never alone — God's presence is always with you.",
        verses: [
            { ref: "Deuteronomy 31:6", text: "The LORD your God goes with you; he will never leave you nor forsake you." },
            { ref: "Psalm 68:6", text: "God sets the lonely in families." },
            { ref: "Joshua 1:9", text: "Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go." },
            { ref: "Matthew 28:20", text: "And surely I am with you always, to the very end of the age." }
        ]
    },
    {
        title: "Thankfulness",
        icon: "🙏",
        description: "A grateful heart opens the door to God's presence.",
        verses: [
            { ref: "1 Thessalonians 5:18", text: "Give thanks in all circumstances; for this is God's will for you in Christ Jesus." },
            { ref: "Psalm 100:4", text: "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name." },
            { ref: "Colossians 3:15", text: "Let the peace of Christ rule in your hearts. And be thankful." },
            { ref: "Psalm 107:1", text: "Give thanks to the LORD, for he is good; his love endures forever." }
        ]
    }
);
/* END_OF_EMOTIONS_PART2 */

/* ---------- 4. VERSE OF THE DAY POOL (rotates daily) ---------- */
const VERSE_OF_DAY_POOL = [
    { ref: "Psalm 23:1", text: "The LORD is my shepherd, I lack nothing." },
    { ref: "John 3:16", text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
    { ref: "Philippians 4:13", text: "I can do all this through him who gives me strength." },
    { ref: "Proverbs 3:5", text: "Trust in the LORD with all your heart and lean not on your own understanding." },
    { ref: "Isaiah 40:31", text: "But those who hope in the LORD will renew their strength. They will soar on wings like eagles." },
    { ref: "Jeremiah 29:11", text: "For I know the plans I have for you, declares the LORD, plans to give you hope and a future." },
    { ref: "Romans 8:28", text: "And we know that in all things God works for the good of those who love him." },
    { ref: "Psalm 46:1", text: "God is our refuge and strength, an ever-present help in trouble." },
    { ref: "Matthew 11:28", text: "Come to me, all you who are weary and burdened, and I will give you rest." },
    { ref: "1 Corinthians 13:4", text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud." },
    { ref: "Philippians 4:6", text: "Do not be anxious about anything, but in every situation, by prayer and petition, present your requests to God." },
    { ref: "Joshua 1:9", text: "Be strong and courageous. Do not be afraid; for the LORD your God will be with you wherever you go." },
    { ref: "Psalm 119:105", text: "Your word is a lamp for my feet, a light on my path." },
    { ref: "Hebrews 11:1", text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
    { ref: "Isaiah 41:10", text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you." },
    { ref: "1 Peter 5:7", text: "Cast all your anxiety on him because he cares for you." },
    { ref: "James 1:5", text: "If any of you lacks wisdom, you should ask God, who gives generously to all." },
    { ref: "Psalm 34:18", text: "The LORD is close to the brokenhearted and saves those who are crushed in spirit." },
    { ref: "Galatians 5:22-23", text: "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control." },
    { ref: "Matthew 6:33", text: "But seek first his kingdom and his righteousness, and all these things will be given to you as well." },
    { ref: "Lamentations 3:22-23", text: "His compassions never fail. They are new every morning; great is your faithfulness." },
    { ref: "Romans 12:12", text: "Be joyful in hope, patient in affliction, faithful in prayer." },
    { ref: "Ephesians 2:8", text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God." },
    { ref: "Psalm 27:1", text: "The LORD is my light and my salvation—whom shall I fear?" },
    { ref: "John 14:27", text: "Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid." },
    { ref: "Nehemiah 8:10", text: "Do not grieve, for the joy of the LORD is your strength." },
    { ref: "2 Timothy 1:7", text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline." },
    { ref: "Romans 8:31", text: "If God is for us, who can be against us?" },
    { ref: "Deuteronomy 31:6", text: "The LORD your God goes with you; he will never leave you nor forsake you." },
    { ref: "1 John 4:19", text: "We love because he first loved us." },
    { ref: "Hebrews 12:1", text: "Let us throw off everything that hinders and run with perseverance the race marked out for us." },
    { ref: "Galatians 6:9", text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up." },
    { ref: "Psalm 37:7", text: "Be still before the LORD and wait patiently for him." },
    { ref: "Isaiah 26:3", text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you." },
    { ref: "Colossians 3:23", text: "Whatever you do, work at it with all your heart, as working for the Lord." }
];
/* END_OF_VERSE_POOL_A */

/* Verse pool continued */
VERSE_OF_DAY_POOL.push(
    { ref: "1 Thessalonians 5:16-18", text: "Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus." },
    { ref: "2 Corinthians 5:17", text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!" },
    { ref: "Psalm 121:1-2", text: "I lift up my eyes to the mountains—where does my help come from? My help comes from the LORD, the Maker of heaven and earth." },
    { ref: "Proverbs 16:3", text: "Commit to the LORD whatever you do, and he will establish your plans." },
    { ref: "Micah 6:8", text: "Act justly, love mercy, and walk humbly with your God." },
    { ref: "Zephaniah 3:17", text: "The LORD your God is with you, the Mighty Warrior who saves. He will take great delight in you." },
    { ref: "Romans 15:13", text: "May the God of hope fill you with all joy and peace as you trust in him." },
    { ref: "Psalm 118:24", text: "The LORD has done it this very day; let us rejoice today and be glad." },
    { ref: "Matthew 5:14", text: "You are the light of the world. Let your light shine before others." },
    { ref: "1 John 1:9", text: "If we confess our sins, he is faithful and just and will forgive us our sins." },
    { ref: "Ecclesiastes 3:1", text: "There is a time for everything, and a season for every activity under the heavens." },
    { ref: "Psalm 139:14", text: "I praise you because I am fearfully and wonderfully made; your works are wonderful." },
    { ref: "Jeremiah 33:3", text: "Call to me and I will answer you and tell you great and unsearchable things you do not know." },
    { ref: "Isaiah 43:2", text: "When you pass through the waters, I will be with you; and the rivers will not sweep over you." },
    { ref: "Habakkuk 3:19", text: "The Sovereign LORD is my strength; he makes my feet like the feet of a deer." },
    { ref: "Psalm 62:1", text: "Truly my soul finds rest in God; my salvation comes from him." },
    { ref: "James 5:16", text: "The prayer of a righteous person is powerful and effective." },
    { ref: "Matthew 28:20", text: "And surely I am with you always, to the very end of the age." },
    { ref: "Psalm 147:3", text: "He heals the brokenhearted and binds up their wounds." },
    { ref: "Isaiah 54:10", text: "Though the mountains be shaken, my unfailing love for you will not be shaken." },
    { ref: "2 Corinthians 12:9", text: "My grace is sufficient for you, for my power is made perfect in weakness." },
    { ref: "Psalm 30:5", text: "Weeping may stay for the night, but rejoicing comes in the morning." },
    { ref: "John 16:33", text: "In this world you will have trouble. But take heart! I have overcome the world." },
    { ref: "Romans 12:2", text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind." },
    { ref: "Psalm 100:5", text: "For the LORD is good and his love endures forever; his faithfulness continues through all generations." },
    { ref: "Revelation 21:4", text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain." },
    { ref: "Proverbs 18:10", text: "The name of the LORD is a fortified tower; the righteous run to it and are safe." },
    { ref: "Genesis 28:15", text: "I am with you and will watch over you wherever you go." },
    { ref: "Exodus 14:14", text: "The LORD will fight for you; you need only to be still." },
    { ref: "1 Chronicles 16:34", text: "Give thanks to the LORD, for he is good; his love endures forever." },
    { ref: "Job 19:25", text: "I know that my redeemer lives, and in the end he will stand on the earth." },
    { ref: "Psalm 51:10", text: "Create in me a pure heart, O God, and renew a steadfast spirit within me." },
    { ref: "Isaiah 53:5", text: "By his wounds we are healed." },
    { ref: "Matthew 5:16", text: "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven." }
);
/* END_OF_VERSE_POOL_B */

/* ---------- 5. 365-DAY BIBLE READING PLAN (generated from chapter counts) ---------- */
/* 1189 chapters ÷ 365 days ≈ 3-4 chapters/day. Orders supported:
   chronological (canonical Genesis→Revelation), new-testament (NT first),
   old-testament (OT first), alternating (OT/NT weekly interleave),
   mixed ( Gospel→Epistles→OT blend ). */

function buildBookOrder(order) {
    const ot = BIBLE_BOOKS.filter(b => b.testament === "OT");
    const nt = BIBLE_BOOKS.filter(b => b.testament === "NT");
    switch (order) {
        case "new-testament":   return [...nt, ...ot];
        case "old-testament":   return [...ot, ...nt];
        case "alternating": {
            const seq = [];
            let otIdx = 0, ntIdx = 0;
            while (otIdx < ot.length || ntIdx < nt.length) {
                for (let k = 0; k < 3 && otIdx < ot.length; k++) seq.push(ot[otIdx++]);
                for (let k = 0; k < 1 && ntIdx < nt.length; k++) seq.push(nt[ntIdx++]);
            }
            return seq;
        }
        case "mixed": {
            const seq = [];
            let otIdx = 0, ntIdx = 0;
            while (otIdx < ot.length || ntIdx < nt.length) {
                for (let k = 0; k < 2 && ntIdx < nt.length; k++) seq.push(nt[ntIdx++]);
                for (let k = 0; k < 2 && otIdx < ot.length; k++) seq.push(ot[otIdx++]);
            }
            return seq;
        }
        default: /* chronological = canonical order */
            return [...ot, ...nt];
    }
}

/* Returns 365-day plan: array of { day, readings: [{book, chapters}] } */
function build365Plan(order) {
    const bookOrder = buildBookOrder(order);
    /* Flatten every chapter of the Bible in the chosen order */
    const chapters = [];
    bookOrder.forEach(book => {
        for (let c = 1; c <= book.chapters; c++) {
            chapters.push({ book: book.name, chapter: c });
        }
    });
    /* Distribute across 365 days: 3 chapters/day = 1095; remaining 94 days get a 4th */
    const plan = [];
    let idx = 0;
    for (let day = 1; day <= 365; day++) {
        const count = day <= 94 ? 4 : 3;
        const readings = [];
        for (let k = 0; k < count && idx < chapters.length; k++, idx++) {
            const cur = chapters[idx];
            const prev = readings[readings.length - 1];
            if (prev && prev.book === cur.book && prev.end === cur.chapter - 1) {
                prev.end = cur.chapter;              /* extend range */
                prev.label = `${cur.book} ${prev.start}-${prev.end}`;
            } else {
                readings.push({ book: cur.book, start: cur.chapter, end: cur.chapter, label: `${cur.book} ${cur.chapter}` });
            }
        }
        plan.push({ day, readings });
    }
    return plan;
}
/* END_OF_PLAN_BUILDER */

/* ---------- 6. HELPERS (Nigerian time = WAT, UTC+1) ---------- */
const NIGERIAN_TZ_OFFSET = 1;

function getNigerianNow() {
    const now = new Date();
    return new Date(now.getTime() + (NIGERIAN_TZ_OFFSET * 60 + now.getTimezoneOffset()) * 60000);
}

function getDayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
}

function formatNigerianNow(d) {
    return d.toLocaleDateString("en-NG", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

/* ---------- 7. VERSE OF THE DAY (changes at 12am WAT) ---------- */
function updateVerseOfDay() {
    const nowNaija = getNigerianNow();
    const dayIdx = getDayOfYear(nowNaija) % VERSE_OF_DAY_POOL.length;
    const v = VERSE_OF_DAY_POOL[dayIdx];
    document.getElementById("verse-text").textContent = "\u201C" + v.text + "\u201D";
    document.getElementById("verse-reference").textContent = "— " + v.ref + " (NIV)";
    document.getElementById("verse-date").textContent = formatNigerianNow(nowNaija);
}

function updateCountdown() {
    const nowNaija = getNigerianNow();
    const nextMidnight = new Date(nowNaija);
    nextMidnight.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((nextMidnight - nowNaija) / 1000));
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    document.getElementById("timer-display").textContent = `New verse in ${h}:${m}:${sec} (WAT)`;
}
/* END_OF_VOTD */

/* ---------- 7b. SERMON OF THE DAY (changes at 12am WAT) ---------- */
/* Maps a day-of-year (1-365) to a SERMON_PLAN entry { month, entry, dayInMonth } or null */
function getSermonForDay(dayOfYear) {
    if (typeof SERMON_PLAN === "undefined" || !Array.isArray(SERMON_PLAN)) return null;
    let cumulative = 0;
    for (const month of SERMON_PLAN) {
        cumulative += month.days || 0;
        if (dayOfYear <= cumulative) {
            const dayInMonth = dayOfYear - (cumulative - (month.days || 0));
            const entry = month.entries && Array.isArray(month.entries)
                ? month.entries.find(e => e.day === dayInMonth)
                : undefined;
            return { month, entry, dayInMonth };
        }
    }
    return null;
}

function updateSermonOfDay() {
    const nowNaija = getNigerianNow();
    const dayOfYear = getDayOfYear(nowNaija);
    const info = getSermonForDay(dayOfYear);

    const dateEl = document.getElementById("sermon-date");
    const themeEl = document.getElementById("sermon-month-theme");
    const titleEl = document.getElementById("sermon-title");
    const anchorEl = document.getElementById("sermon-anchor");
    const refEl = document.getElementById("sermon-reference");
    const furtherEl = document.getElementById("sermon-further");
    const bodyEl = document.getElementById("sermon-body");

    if (dateEl) dateEl.textContent = formatNigerianNow(nowNaija);

    if (!info || !info.entry) {
        if (themeEl) themeEl.textContent = "";
        if (titleEl) titleEl.textContent = "No sermon scheduled for today.";
        if (anchorEl) anchorEl.textContent = "";
        if (refEl) refEl.textContent = "";
        if (furtherEl) furtherEl.textContent = "";
        if (bodyEl) bodyEl.textContent = "Come back tomorrow for a fresh word from God. Be blessed!";
        return;
    }

    const { month, entry, dayInMonth } = info;
    if (themeEl) themeEl.textContent = month.theme;
    if (titleEl) titleEl.textContent = entry.title;
    if (anchorEl) anchorEl.textContent = "\u201C" + entry.anchorText + "\u201D";
    if (refEl) refEl.textContent = entry.anchorRef ? "\u2014 " + entry.anchorRef : "";
    if (furtherEl) furtherEl.textContent = entry.furtherReading ? "Further reading: " + entry.furtherReading : "";
    if (bodyEl) bodyEl.textContent = entry.sermon;
}
/* END_OF_SERMON */

/* ---------- 8. DRAGGABLE BIBLE READER ---------- */
const reader = document.getElementById("bibleReader");
const dragHandle = document.getElementById("dragHandle");
let isDragging = false, dragOffsetX = 0, dragOffsetY = 0;

function startDrag(e) {
    isDragging = true;
    reader.classList.add("dragging");
    const rect = reader.getBoundingClientRect();
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;
    dragOffsetX = clientX - rect.left;
    dragOffsetY = clientY - rect.top;
    e.preventDefault();
}

function onDrag(e) {
    if (!isDragging) return;
    e.preventDefault();
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;
    reader.style.position = "fixed";
    reader.style.left = Math.max(0, clientX - dragOffsetX) + "px";
    reader.style.top = Math.max(0, clientY - dragOffsetY) + "px";
    reader.style.zIndex = 500;
}

function stopDrag() {
    isDragging = false;
    reader.classList.remove("dragging");
}
/* END_OF_DRAG */

/* ---------- 9. BIBLE READER LOGIC ---------- */
const bookSelect = document.getElementById("bookSelect");
const chapterSelect = document.getElementById("chapterSelect");
const verseSelect = document.getElementById("verseSelect");
const verseDisplay = document.getElementById("verseDisplay");
const currentRef = document.getElementById("currentRef");

function populateBooks() {
    BIBLE_BOOKS.forEach((b, i) => {
        const opt = document.createElement("option");
        opt.value = i;
        opt.textContent = `${b.name} (${b.chapters} ch)`;
        bookSelect.appendChild(opt);
    });
}

function populateChapters(bookIdx) {
    chapterSelect.innerHTML = "";
    const book = BIBLE_BOOKS[bookIdx];
    for (let c = 1; c <= book.chapters; c++) {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        chapterSelect.appendChild(opt);
    }
}

function populateVerses() {
    verseSelect.innerHTML = "";
    for (let v = 1; v <= 40; v++) {
        const opt = document.createElement("option");
        opt.value = v;
        opt.textContent = v;
        verseSelect.appendChild(opt);
    }
}

function showVerse() {
    const bookIdx = parseInt(bookSelect.value) || 0;
    const chapter = parseInt(chapterSelect.value) || 1;
    const verse = parseInt(verseSelect.value) || 1;
    const book = BIBLE_BOOKS[bookIdx];
    const key = `${book.name} ${chapter}:${verse}`;
    currentRef.textContent = key;
    if (SAMPLE_VERSES[key]) {
        verseDisplay.innerHTML = `<strong class="v-num">${verse}</strong> ${SAMPLE_VERSES[key]}`;
    } else {
        verseDisplay.innerHTML = `<div class="verse-loading"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading ${key}…</div>`;
        fetchChapterAPI(book.name, chapter).then(data => {
            const v = data.verses.find(x => x.verse === verse);
            verseDisplay.innerHTML = v
                ? `<strong class="v-num">${verse}</strong> ${v.text.trim()}`
                : `<em>Verse not found in this chapter.</em>`;
        }).catch(() => {
            verseDisplay.innerHTML = `<em>Couldn't load ${key} — please check your internet connection and try again.</em>`;
        });
    }
}


let fullChapterAbort = null; /* cancel in-flight requests when selection changes */

async function fetchChapterAPI(bookName, chapter) {
    /* Free public KJV API — no key required */
    const url = `https://bible-api.com/${encodeURIComponent(bookName)}+${chapter}?translation=kjv`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API responded ${res.status}`);
    const data = await res.json();
    if (!data.verses || !data.verses.length) throw new Error("No verses returned");
    return data;
}

function renderChapterVerses(list, verses, bookName, chapter) {
    list.innerHTML = "";
    const heading = document.createElement("div");
    heading.className = "chapter-heading";
    heading.innerHTML = `<h4>${bookName} ${chapter} <small>(King James Version)</small></h4>`;
    list.appendChild(heading);
    verses.forEach(v => {
        const item = document.createElement("div");
        item.className = "verse-item";
        item.innerHTML = `<strong>${v.verse}</strong> ${v.text.trim()}`;
        list.appendChild(item);
    });
}

function renderChapterError(list, bookName, chapter) {
    /* Fallback: show whatever curated verses exist locally */
    let found = false;
    let html = `<div class="verse-item offline-notice"><em>⚠️ Couldn't reach the online Bible (check your internet connection). Showing curated verses for this chapter, if any:</em></div>`;
    for (let v = 1; v <= 60; v++) {
        const key = `${bookName} ${chapter}:${v}`;
        if (SAMPLE_VERSES[key]) {
            found = true;
            html += `<div class="verse-item"><strong>${v}</strong> ${SAMPLE_VERSES[key]}</div>`;
        }
    }
    if (!found) {
        html += `<div class="verse-item"><em>No curated verses for ${bookName} ${chapter} available offline. Reconnect to the internet to read the full chapter.</em></div>`;
    }
    list.innerHTML = html;
}

async function showFullChapter() {
    const panel = document.getElementById("fullChapterContent");
    const list = document.getElementById("chapterVerseList");
    const btn = document.getElementById("showFullChapter");

    /* Toggle closed if already open */
    if (panel.classList.contains("show")) {
        panel.classList.remove("show");
        btn.classList.remove("active");
        if (fullChapterAbort) fullChapterAbort.abort();
        return;
    }

    panel.classList.add("show");
    btn.classList.add("active");
    list.innerHTML = `<div class="verse-item loading"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading ${BIBLE_BOOKS[parseInt(bookSelect.value) || 0].name} ${parseInt(chapterSelect.value) || 1}…</div>`;

    const bookIdx = parseInt(bookSelect.value) || 0;
    const chapter = parseInt(chapterSelect.value) || 1;
    const book = BIBLE_BOOKS[bookIdx];

    /* Cancel any previous fetch */
    if (fullChapterAbort) fullChapterAbort.abort();
    fullChapterAbort = new AbortController();

    try {
        const data = await fetchChapterAPI(book.name, chapter);
        /* Ignore the result if the user changed selection while loading */
        if (parseInt(chapterSelect.value) !== chapter || BIBLE_BOOKS[parseInt(bookSelect.value) || 0].name !== book.name) return;
        renderChapterVerses(list, data.verses, book.name, chapter);
    } catch (err) {
        if (err.name === "AbortError") return;
        renderChapterError(list, book.name, chapter);
    }
}


function navigateChapter(dir) {
    let bookIdx = parseInt(bookSelect.value) || 0;
    let ch = (parseInt(chapterSelect.value) || 1) + dir;
    if (ch < 1) { bookIdx = Math.max(0, bookIdx - 1); ch = BIBLE_BOOKS[bookIdx].chapters; }
    if (ch > BIBLE_BOOKS[bookIdx].chapters) { bookIdx = Math.min(BIBLE_BOOKS.length - 1, bookIdx + 1); ch = 1; }
    bookSelect.value = bookIdx;
    populateChapters(bookIdx);
    chapterSelect.value = ch;
    verseSelect.value = 1;
    showVerse();
}
/* END_OF_READER */

/* ---------- 10. EMOTIONS SLIDER ---------- */
let currentEmotion = 0;

function renderEmotionDots() {
    const dots = document.getElementById("emotionDots");
    dots.innerHTML = "";
    EMOTIONS.forEach((e, i) => {
        const dot = document.createElement("button");
        dot.className = "emotion-dot" + (i === currentEmotion ? " active" : "");
        dot.setAttribute("aria-label", e.title);
        dot.addEventListener("click", () => setEmotion(i));
        dots.appendChild(dot);
    });
}

function renderEmotionSlider() {
    const track = document.getElementById("sliderTrack");
    track.innerHTML = "";
    EMOTIONS.forEach((e, i) => {
        const item = document.createElement("div");
        item.className = "slider-item" + (i === currentEmotion ? " active" : "");
        item.innerHTML = `<span class="slider-item-icon">${e.icon}</span><span class="slider-item-title">${e.title}</span>`;
        item.addEventListener("click", () => setEmotion(i));
        track.appendChild(item);
    });
    updateSliderTransform();
}

function updateSliderTransform() {
    const track = document.getElementById("sliderTrack");
    const item = track.children[0];
    const itemWidth = item.offsetWidth + 12;
    track.style.transform = `translateX(-${currentEmotion * itemWidth}px)`;
}

function renderEmotion() {
    const e = EMOTIONS[currentEmotion];
    document.getElementById("emotionIcon").textContent = e.icon;
    document.getElementById("emotionTitle").textContent = e.title;
    document.getElementById("emotionDesc").textContent = e.description;
    const versesEl = document.getElementById("emotionVerses");
    versesEl.innerHTML = "<h4>Scriptures for you</h4>";
    e.verses.forEach(v => {
        const div = document.createElement("div");
        div.className = "emotion-verse";
        div.innerHTML = `<blockquote>\u201C${v.text}\u201D</blockquote><cite>\u2014 ${v.ref}</cite>`;
        versesEl.appendChild(div);
    });
    renderEmotionDots();
    renderEmotionSlider();
}

function setEmotion(i) {
    currentEmotion = (i + EMOTIONS.length) % EMOTIONS.length;
    renderEmotion();
}

/* Reposition slider on window resize so the transform stays aligned */
window.addEventListener("resize", () => {
    clearTimeout(window._emotionSliderResizeTimer);
    window._emotionSliderResizeTimer = setTimeout(updateSliderTransform, 150);
});

/* ---------- 11. BIBLE PLAN UI ---------- */
let currentOrder = localStorage.getItem("planOrder") || "chronological";
let currentDay = parseInt(localStorage.getItem("planDay")) || 1;
let planCache = {};
let completedDays = JSON.parse(localStorage.getItem("planCompleted")) || [];

function getPlan(order) {
    if (!planCache[order]) planCache[order] = build365Plan(order);
    return planCache[order];
}

function renderPlan() {
    const plan = getPlan(currentOrder);
    const day = plan[currentDay - 1];
    document.getElementById("displayDay").textContent = currentDay;
    document.getElementById("planDayLabel").textContent = `Day ${currentDay}`;
    document.getElementById("progressPercent").textContent = Math.round((currentDay / 365) * 100);
    document.getElementById("progressFill").style.width = ((currentDay / 365) * 100) + "%";
    document.getElementById("currentDay").textContent = currentDay;

    const nowNaija = getNigerianNow();
    const startOfYear = new Date(nowNaija.getFullYear(), 0, 1);
    const todayNum = Math.min(365, getDayOfYear(nowNaija));
    document.getElementById("planDate").textContent = formatNigerianNow(nowNaija);

    /* Sync plan day with today by default on first load each day */
    if (!localStorage.getItem("planDateSynced") || localStorage.getItem("planDateSynced") !== nowNaija.toDateString()) {
        currentDay = todayNum;
        localStorage.setItem("planDay", currentDay);
        localStorage.setItem("planDateSynced", nowNaija.toDateString());
        document.getElementById("displayDay").textContent = currentDay;
    }

    /* Readings */
    const readingsEl = document.getElementById("planReadings");
    readingsEl.innerHTML = "";
    day.readings.forEach(r => {
        const item = document.createElement("div");
        item.className = "reading-item";
        item.innerHTML = `
            <div class="reading-icon"><i class="fa-solid fa-book-open"></i></div>
            <div class="reading-text">
                <strong>${r.label}</strong><br>
                <span>${r.end > r.start ? `${r.end - r.start + 1} chapters` : "1 chapter"} • ${BIBLE_BOOKS.find(b => b.name === r.book)?.testament || ""}</span>
            </div>`;
        readingsEl.appendChild(item);
    });

    /* Reflection */
    document.getElementById("reflectionText").textContent =
        `As you read today's passages, ask: What does this reveal about God's character? Is there a promise to trust, a command to obey, or an example to follow? Write down one verse that stands out and carry it with you through the day.`;

    localStorage.setItem("planDay", currentDay);
}
/* END_OF_PLAN_UI */

/* ---------- 12. PRAYER FORM (FormSubmit) ---------- */
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/victormoses2015@gmail.com";

function initPrayerForm() {
    const form = document.getElementById("prayerForm");
    form.addEventListener("submit", async (e) => {
        e.preventDefault(); /* we send via FormSubmit's AJAX endpoint ourselves */
        const name = document.getElementById("name").value;
        const type = document.getElementById("prayer-type").value;
        const btn = form.querySelector(".submit-btn");
        const original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

        try {
            const res = await fetch(FORMSUBMIT_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    _subject: "New Prayer Request — BiblePlans Website",
                    _template: "table",
                    name: name,
                    email: document.getElementById("email").value,
                    "Type of Prayer": type,
                    "Prayer Request": document.getElementById("prayer-request").value
                })
            });
            if (!res.ok) throw new Error("Send failed");
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Request Received!';
            alert(`Thank you, ${name}! Your ${type} prayer request has been received. Our team will pray for you. God bless you.`);
            form.reset();
        } catch (err) {
            btn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Network error — try again';
            alert("Sorry, your request could not be sent right now. Please check your internet connection and try again.");
        } finally {
            btn.disabled = false;
            setTimeout(() => { btn.innerHTML = original; }, 3000);
        }
    });
}

/* ---------- 12b. DONATE MODAL ---------- */
function initDonateModal() {
    const btn = document.getElementById("donateBtn");
    const modal = document.getElementById("donateModal");
    const closeBtn = document.getElementById("closeDonate");
    if (!btn || !modal) return;

    const open = () => modal.classList.add("open");
    const close = () => modal.classList.remove("open");
    btn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    /* click on dark backdrop closes */
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    /* Copy-to-clipboard buttons */
    modal.querySelectorAll(".copy-btn").forEach(b => {
        b.addEventListener("click", () => {
            const text = b.dataset.copy;
            const done = () => {
                const orig = b.innerHTML;
                b.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                setTimeout(() => { b.innerHTML = orig; }, 2000);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
            } else {
                fallbackCopy(text, done);
            }
        });
    });
}

function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
    done();
}


/* ---------- 13. NAVIGATION (hamburger + smooth scroll) ---------- */
function initNav() {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });
}

/* ---------- 14. INITIALIZATION ---------- */
document.addEventListener("DOMContentLoaded", () => {
    /* Verse of the Day + countdown to 12am WAT */
    updateVerseOfDay();
    updateSermonOfDay();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    /* Re-check right after midnight WAT so the verse swaps automatically */
    let lastDay = getDayOfYear(getNigerianNow());
    setInterval(() => {
        const d = getDayOfYear(getNigerianNow());
        if (d !== lastDay) {
            lastDay = d;
            updateVerseOfDay();
    updateSermonOfDay();
            localStorage.removeItem("planDateSynced");
            renderPlan();
        }
    }, 1000);

    /* Bible reader */
    populateBooks();
    populateChapters(0);
    populateVerses();
    bookSelect.value = 0;
    bookSelect.addEventListener("change", () => {
        populateChapters(parseInt(bookSelect.value));
        verseSelect.value = 1;
        showVerse();
    });
    chapterSelect.addEventListener("change", () => {
        verseSelect.value = 1;
        showVerse();
    });
    verseSelect.addEventListener("change", showVerse);
    document.getElementById("prevChapter").addEventListener("click", () => navigateChapter(-1));
    document.getElementById("nextChapter").addEventListener("click", () => navigateChapter(1));
    document.getElementById("showFullChapter").addEventListener("click", showFullChapter);
    document.getElementById("closeReader").addEventListener("click", () => {
        reader.style.display = "none";
    });
    showVerse();

    /* Dragging */
    dragHandle.addEventListener("mousedown", startDrag);
    dragHandle.addEventListener("touchstart", startDrag, { passive: false });
    document.addEventListener("mousemove", onDrag);
    document.addEventListener("mouseup", stopDrag);
    document.addEventListener("touchmove", onDrag, { passive: false });
    document.addEventListener("touchend", stopDrag);

    /* Emotions slider */
    document.getElementById("prevEmotion").addEventListener("click", () => setEmotion(currentEmotion - 1));
    document.getElementById("nextEmotion").addEventListener("click", () => setEmotion(currentEmotion + 1));
    renderEmotion();

    /* Bible plan */
    const planOrderEl = document.getElementById("planOrder");
    planOrderEl.value = currentOrder;
    planOrderEl.addEventListener("change", () => {
        currentOrder = planOrderEl.value;
        currentDay = 1;
        localStorage.setItem("planOrder", currentOrder);
        renderPlan();
    });
    document.getElementById("prevDay").addEventListener("click", () => {
        if (currentDay > 1) { currentDay--; renderPlan(); }
    });
    document.getElementById("nextDay").addEventListener("click", () => {
        if (currentDay < 365) { currentDay++; renderPlan(); }
    });
    renderPlan();

    /* Prayer form + nav + donate */
    initPrayerForm();
    initNav();
    initDonateModal();

console.log("✅ Bible Plans & Devotions loaded. Verse of the Day updates at 12am WAT (UTC+1).");
});
/* END_OF_FILE */
