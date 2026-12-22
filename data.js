```javascript
const SENTENCE_KINDS_5 = [
  {
    name: "1. Affirmative Sentence (सकारात्मक वाक्य)",
    desc: "सामान्य सकारात्मक वाक्य जिसमें किसी काम के होने की पुष्टि होती है।",
    descHi: "जिस वाक्य में किसी काम के होने की सामान्य जानकारी दी जाए।",
    build: (t) => ({
      parts: [
        { title: "Formula / Structure", text: t.affStruct },
        { title: "Helping Verb", text: t.hv }
      ],
      structures: [t.affStruct],
      examples: [t.affEx]
    })
  },
  {
    name: "2. Negative Sentence (नकारात्मक वाक्य)",
    desc: "जिस वाक्य में 'not' या 'never' का प्रयोग करके काम न होने की बात कही जाए।",
    descHi: "जिस वाक्य में 'नहीं' का भाव हो।",
    build: (t) => ({
      parts: [
        { title: "Formula / Structure", text: t.negStruct },
        { title: "Rule", text: "Helping Verb के बाद 'not' लगाएँ।" }
      ],
      structures: [t.negStruct],
      examples: [t.negEx]
    })
  },
  {
    name: "3. Interrogative Sentence (प्रश्नवाचक वाक्य)",
    desc: "जिस वाक्य में Helping Verb को Subject से पहले रखकर 'क्या' से प्रश्न पूछा जाए।",
    descHi: "क्या से शुरू होने वाले प्रश्नवाचक वाक्य।",
    build: (t) => ({
      parts: [
        { title: "Formula / Structure", text: t.intStruct },
        { title: "Punctuation", text: "अंत में प्रश्नवाचक चिह्न (?) लगाना अनिवार्य है।" }
      ],
      structures: [t.intStruct],
      examples: [t.intEx]
    })
  },
  {
    name: "4. Negative + Interrogative Sentence (नकारात्मक-प्रश्नवाचक)",
    desc: "जिस वाक्य में प्रश्न पूछने के साथ 'not' का भी प्रयोग हो।",
    descHi: "क्या... नहीं? वाले प्रश्नवाचक वाक्य।",
    build: (t) => ({
      parts: [
        { title: "Formula / Structure", text: t.negIntStruct },
        { title: "Rule", text: "Subject के बाद 'not' रखें।" }
      ],
      structures: [t.negIntStruct],
      examples: [t.negIntEx]
    })
  },
  {
    name: "5. W.H. Family Sentence (W.H. प्रश्नवाचक वाक्य)",
    desc: "जिस वाक्य में Why, When, Where, What, Which, Who जैसे W.H. शब्दों से प्रश्न पूछा जाए।",
    descHi: "क्यों, कब, कहाँ, क्या, कौन-सा वाले वाक्य।",
    build: (t) => ({
      parts: [
        { title: "Formula / Structure", text: t.whStruct },
        { title: "W.H. Words", text: "Why, When, Where, What, Which, Who, How." }
      ],
      structures: [t.whStruct],
      examples: [t.whEx]
    })
  }
];

function enrichExamples(baseExamples, enTitle, hiTitle, kinds) {
  const list = Array.isArray(baseExamples) ? [...baseExamples] : [];
  (kinds || []).forEach(k => {
    if (Array.isArray(k.examples)) {
      k.examples.forEach(ex => {
        if (!list.includes(ex)) list.push(ex);
      });
    }
  });
  const fallbacks = [
    `${enTitle} is essential in daily English. (${hiTitle} रोज़मर्रा की अंग्रेज़ी में ज़रूरी है।)`,
    `Practice ${enTitle} with 5 sentences daily. (${hiTitle} का रोज़ 5 वाक्यों से अभ्यास करें।)`,
    `Identify ${enTitle} in your textbook. (अपनी किताब में ${hiTitle} पहचानें।)`,
    `Speak clearly using ${enTitle}. (${hiTitle} का सही उच्चारण करें।)`,
    `Revise ${enTitle} rules before exams. (परीक्षा से पहले ${hiTitle} के नियम दोहराएँ।)`
  ];
  for (const fb of fallbacks) {
    if (list.length >= 6) break;
    if (!list.includes(fb)) list.push(fb);
  }
  return list;
}

function buildFutureTenseItem(cfg) {
  return {
    id: cfg.id,
    en: cfg.en,
    hi: cfg.hi,
    def: cfg.defEn,
    defHi: cfg.defHi,
    isSubTense: true,
    kinds: SENTENCE_KINDS_5.map(sk => {
      const built = sk.build(cfg);
      return {
        name: sk.name,
        desc: sk.desc,
        descHi: sk.descHi,
        parts: built.parts,
        structures: built.structures,
        examples: built.examples
      };
    })
  };
}

const FUTURE_SUB_TENSES = [
  buildFutureTenseItem({
    id: "future-indefinite",
    en: "Future Indefinite Tense",
    hi: "सामान्य भविष्य काल • 5 प्रकार",
    defEn: "Expresses a simple future action. Identification: गा, गे, गी.",
    defHi: "आने वाले समय में होने वाली सामान्य क्रिया। इसके 5 प्रकार नीचे दिए गए हैं।",
    hv: "will / shall",
    affStruct: "Subject + will/shall + V1 + Object",
    negStruct: "Subject + will/shall + not + V1 + Object",
    intStruct: "Will/Shall + Subject + V1 + Object?",
    negIntStruct: "Will/Shall + Subject + not + V1 + Object?",
    whStruct: "WH-word + will/shall + Subject + V1 + Object?",
    affEx: "I shall go to school. (मैं स्कूल जाऊँगा।)",
    negEx: "He will not play cricket. (वह क्रिकेट नहीं खेलेगा।)",
    intEx: "Will they help us? (क्या वे हमारी मदद करेंगे?)",
    negIntEx: "Will she not write a letter? (क्या वह पत्र नहीं लिखेगी?)",
    whEx: "Where will you go tomorrow? (तुम कल कहाँ जाओगे?)"
  }),
  buildFutureTenseItem({
    id: "future-continuous",
    en: "Future Continuous Tense",
    hi: "अपूर्ण भविष्य काल • 5 प्रकार",
    defEn: "Expresses an action continuing at a future time. Identification: रहा होगा, रही होगी.",
    defHi: "भविष्य में किसी समय काम जारी रहेगा। इसके 5 प्रकार नीचे दिए गए हैं।",
    hv: "will be / shall be",
    affStruct: "Subject + will/shall + be + V1+ing + Object",
    negStruct: "Subject + will/shall + not + be + V1+ing + Object",
    intStruct: "Will/Shall + Subject + be + V1+ing + Object?",
    negIntStruct: "Will/Shall + Subject + not + be + V1+ing + Object?",
    whStruct: "WH-word + will/shall + Subject + be + V1+ing + Object?",
    affEx: "She will be reading. (वह पढ़ रही होगी।)",
    negEx: "We shall not be sleeping. (हम सो नहीं रहे होंगे।)",
    intEx: "Will he be driving? (क्या वह गाड़ी चला रहा होगा?)",
    negIntEx: "Will they not be waiting? (क्या वे इंतज़ार नहीं कर रहे होंगे?)",
    whEx: "What will you be doing at 6 PM? (तुम शाम 6 बजे क्या कर रहे होगे?)"
  }),
  buildFutureTenseItem({
    id: "future-perfect",
    en: "Future Perfect Tense",
    hi: "पूर्ण भविष्य काल • 5 प्रकार",
    defEn: "Expresses an action completed by a future time. Identification: चुका होगा, चुकी होगी.",
    defHi: "भविष्य में किसी समय तक काम पूरा हो चुका होगा। इसके 5 प्रकार नीचे दिए गए हैं।",
    hv: "will have / shall have",
    affStruct: "Subject + will/shall + have + V3 + Object",
    negStruct: "Subject + will/shall + not + have + V3 + Object",
    intStruct: "Will/Shall + Subject + have + V3 + Object?",
    negIntStruct: "Will/Shall + Subject + not + have + V3 + Object?",
    whStruct: "WH-word + will/shall + Subject + have + V3 + Object?",
    affEx: "They will have finished work. (वे काम पूरा कर चुके होंगे।)",
    negEx: "I shall not have reached. (मैं पहुँचा नहीं हूँगा।)",
    intEx: "Will she have cooked food? (क्या वह खाना बना चुकी होगी?)",
    negIntEx: "Will he not have slept? (क्या वह सो नहीं चुका होगा?)",
    whEx: "When will they have arrived? (वे कब पहुँच चुके होंगे?)"
  }),
  buildFutureTenseItem({
    id: "future-perfect-continuous",
    en: "Future Perfect Continuous Tense",
    hi: "पूर्ण अपूर्ण भविष्य काल • 5 प्रकार",
    defEn: "Expresses an ongoing action with duration in the future. Identification: से रहा होगा + समय.",
    defHi: "भविष्य में किसी समय से काम जारी रहेगा। इसके 5 प्रकार नीचे दिए गए हैं।",
    hv: "will have been / shall have been",
    affStruct: "Subject + will/shall + have been + V1+ing + for/since + time",
    negStruct: "Subject + will/shall + not + have been + V1+ing + for/since + time",
    intStruct: "Will/Shall + Subject + have been + V1+ing + for/since + time?",
    negIntStruct: "Will/Shall + Subject + not + have been + V1+ing + for/since + time?",
    whStruct: "WH-word + will/shall + Subject + have been + V1+ing + for/since + time?",
    affEx: "He will have been studying for 2 hours. (वह 2 घंटे से पढ़ रहा होगा।)",
    negEx: "We shall not have been waiting since morning. (हम सुबह से इंतज़ार नहीं कर रहे होंगे।)",
    intEx: "Will they have been practicing? (क्या वे अभ्यास कर रहे होंगे?)",
    negIntEx: "Will she not have been working? (क्या वह काम नहीं कर रही होगी?)",
    whEx: "How long will you have been living here? (तुम यहाँ कितने समय से रह रहे होगे?)"
  })
];

const GRAMMAR_DATA = [
  {
    id: "pos",
    title: "Parts of Speech",
    titleHi: "शब्द-भेद",
    color: "#0f4c5c",
    def: "Parts of Speech classify English words into 8 functional categories based on their role in a sentence.",
    defHi: "<strong>परिभाषा (हिंदी):</strong> अंग्रेज़ी भाषा के सभी शब्दों को वाक्य में उनके काम के आधार पर 8 भागों में बाँटा गया है, जिन्हें Parts of Speech (शब्द-भेद) कहते हैं।",
    items: [
      {
        id: "noun",
        en: "Noun",
        hi: "संज्ञा",
        def: "A noun is a word that names a person, place, thing, group, material, or idea.",
        defHi: "किसी व्यक्ति, स्थान, वस्तु, समूह, पदार्थ या भाव के नाम को Noun (संज्ञा) कहते हैं।",
        kinds: [
          { name: "1. Proper Noun (व्यक्तिवाचक संज्ञा)", desc: "Names a specific person, place, or entity.", descHi: "खास नाम जैसे Ram, Patna, Ganga, Monday.", examples: ["Ram lives in Patna. (राम पटना में रहता है।)"] },
          { name: "2. Common Noun (जातिवाचक संज्ञा)", desc: "Names a general class of people, places, or things.", descHi: "एक ही वर्ग के सभी नाम जैसे boy, city, river, book.", examples: ["The boy is reading. (लड़का पढ़ रहा है।)"] },
          { name: "3. Collective Noun (समूहवाचक संज्ञा)", desc: "Names a collection or group acting as one unit.", descHi: "समूह का नाम जैसे team, class, army, crowd.", examples: ["The team won the match. (टीम ने मैच जीता।)"] },
          { name: "4. Material Noun (द्रव्यवाचक संज्ञा)", desc: "Names substances or materials used to make things.", descHi: "पदार्थ/धातु जैसे milk, gold, water, iron.", examples: ["Gold is precious. (सोना कीमती है।)"] },
          { name: "5. Abstract Noun (भाववाचक संज्ञा)", desc: "Names qualities, states, or emotions not perceived by senses.", descHi: "भाव/गुण जैसे honesty, bravery, love, childhood.", examples: ["Honesty is the best policy. (ईमानदारी सबसे अच्छी नीति है।)"] }
        ],
        structures: ["Subject (Noun) + is/am/are/was/were + Complement."],
        examples: ["Ram lives in Patna. (राम पटना में रहता है।)", "Honesty is the best policy. (ईमानदारी सबसे अच्छी नीति है।)"]
      },
      {
        id: "pronoun",
        en: "Pronoun",
        hi: "सर्वनाम",
        def: "A pronoun is a word used in place of a noun to avoid repetition.",
        defHi: "Noun (संज्ञा) के दोहराव से बचने के लिए उसके स्थान पर प्रयोग होने वाले शब्द को Pronoun कहते हैं।",
        kinds: [
          { name: "1. Personal Pronoun (व्यक्तिवाचक सर्वनाम)", desc: "Used for persons or things: I, we, you, he, she, it, they.", descHi: "व्यक्तियों या वस्तुओं के लिए: I, we, you, he, she, it, they.", examples: ["She is reading a book. (वह किताब पढ़ रही है।)"] },
          { name: "2. Possessive Pronoun (अधिकारवाचक सर्वनाम)", desc: "Shows ownership: mine, ours, yours, his, hers, theirs.", descHi: "अधिकार दिखाने के लिए: mine, ours, yours, his, hers, theirs.", examples: ["This book is mine. (यह किताब मेरी है।)"] },
          { name: "3. Reflexive Pronoun (निजवाचक सर्वनाम)", desc: "Reflects action back on subject: myself, yourself, himself, herself, itself, ourselves, themselves.", descHi: "काम का असर कर्ता पर पड़ने पर: myself, himself, themselves.", examples: ["He hurt himself. (उसने खुद को चोट पहुँचाई।)"] },
          { name: "4. Emphatic Pronoun (दृढ़तावाचक सर्वनाम)", desc: "Used for emphasis: I myself, she herself, they themselves.", descHi: "ज़ोर देने के लिए: myself, herself, themselves.", examples: ["I myself did this work. (मैंने खुद यह काम किया।)"] },
          { name: "5. Demonstrative Pronoun (संकेतवाचक सर्वनाम)", desc: "Points out specific nouns: this, that, these, those.", descHi: "संकेत करने के लिए: this, that, these, those.", examples: ["These are my pens. (ये मेरी कलमें हैं।)"] },
          { name: "6. Indefinite Pronoun (अनिश्चयवाचक सर्वनाम)", desc: "Refers to non-specific persons/things: someone, somebody, anyone, everyone, none, few, many.", descHi: "अनिश्चित व्यक्ति/वस्तु के लिए: someone, everyone, nobody.", examples: ["Someone is at the door. (दरवाज़े पर कोई है।)"] },
          { name: "7. Distributive Pronoun (वितरक सर्वनाम)", desc: "Refers to members of a group one by one: each, either, neither.", descHi: "एक-एक करके अलग बताने के लिए: each, either, neither.", examples: ["Each of the boys got a prize. (प्रत्येक लड़के को इनाम मिला।)"] },
          { name: "8. Reciprocal Pronoun (पारस्परिक सर्वनाम)", desc: "Shows mutual relationship: each other, one another.", descHi: "आपसी संबंध के लिए: each other, one another.", examples: ["They help each other. (वे एक-दूसरे की मदद करते हैं।)"] },
          { name: "9. Relative Pronoun (संबंधवाचक सर्वनाम)", desc: "Connects a clause to a noun: who, whom, whose, which, that.", descHi: "उपवाक्य को जोड़ने के लिए: who, which, that.", examples: ["The boy who won is my brother. (जो लड़का जीता वह मेरा भाई है।)"] },
          { name: "10. Interrogative Pronoun (प्रश्नवाचक सर्वनाम)", desc: "Used to ask questions: who, whom, whose, which, what.", descHi: "प्रश्न पूछने के लिए: who, what, which.", examples: ["Who is calling you? (तुम्हें कौन बुला रहा है?)"] },
          { name: "11. Exclamatory Pronoun (विस्मयादिबोधक सर्वनाम)", desc: "Used in exclamation to show surprise: What!", descHi: "आश्चर्य दिखाने के लिए: What!", examples: ["What! You passed the exam? (क्या! तुम परीक्षा पास हो गए?)"] }
        ],
        structures: ["Pronoun + Helping Verb + Main Verb + Object."],
        examples: [
          "She is reading a book. (वह एक किताब पढ़ रही है।)",
          "They are playing outside. (वे बाहर खेल रहे हैं।)",
          "This is my pen. (यह मेरी कलम है।)"
        ]
      },
      {
        id: "adjective",
        en: "Adjective",
        hi: "विशेषण",
        def: "An adjective describes or modifies a noun or pronoun.",
        defHi: "वह शब्द जो किसी Noun या Pronoun की विशेषता (गुण, दोष, संख्या, मात्रा) बताता है।",
        kinds: [
          { name: "1. Proper Adjective", desc: "Formed from proper nouns: Indian, Chinese, Shakespearean.", descHi: "व्यक्तिवाचक संज्ञा से बने: Indian, American." },
          { name: "2. Descriptive / Quality Adjective", desc: "Shows quality: honest, brave, tall, sweet.", descHi: "गुण बताने वाले: honest, brave, good." },
          { name: "3. Quantitative Adjective", desc: "Shows quantity: some, much, little, enough, all.", descHi: "मात्रा बताने वाले: some, much, little." },
          { name: "4. Numeral Adjective", desc: "Shows number/order: one, two, first, second, many.", descHi: "संख्या/क्रम बताने वाले: two, first, few." },
          { name: "5. Demonstrative Adjective", desc: "Points out noun before it: this boy, that pen.", descHi: "संकेत करने वाले: this, that, these, those." },
          { name: "6. Distributive Adjective", desc: "Refers to each individually: each, every, either, neither.", descHi: "प्रत्येक के लिए: each, every, either." },
          { name: "7. Interrogative Adjective", desc: "Asks question with noun: which book, whose pen.", descHi: "प्रश्न वाले: which, what, whose." },
          { name: "8. Possessive Adjective", desc: "Shows possession before noun: my, our, your, his, her, their.", descHi: "अधिकार वाले: my, your, his, their." },
          { name: "9. Emphasizing Adjective", desc: "Adds emphasis: own, very.", descHi: "ज़ोर देने वाले: own, very." },
          { name: "10. Exclamatory Adjective", desc: "Shows emotion with noun: What an idea!", descHi: "आश्चर्य वाले: What!" }
        ],
        structures: ["Adjective + Noun (जैसे: honest boy)."],
        examples: [
          "He is an honest boy. (वह एक ईमानदार लड़का है।)",
          "This mango is very sweet. (यह आम बहुत मीठा है।)"
        ]
      },
      {
        id: "verb",
        en: "Verb",
        hi: "क्रिया",
        def: "A verb expresses an action, occurrence, or state of being.",
        defHi: "वह शब्द जिससे किसी कार्य के करने, होने या किसी अवस्था का बोध हो।",
        kinds: [
          { name: "1. Transitive Verb (सकर्मक)", desc: "Needs an object: eat rice, read book.", descHi: "जिसके साथ कर्म (Object) आए।" },
          { name: "2. Intransitive Verb (अकर्मक)", desc: "Does not need an object: sleep, laugh, run.", descHi: "जिसके साथ Object की ज़रूरत न हो।" },
          { name: "3. Auxiliary / Helping Verb", desc: "Helps main verb: is, am, are, was, were, has, have, will.", descHi: "सहायक क्रिया।" },
          { name: "4. Modal Verb", desc: "Shows mood/ability: can, could, may, might, must, should.", descHi: "क्षमता/अनुमति बताने वाली क्रिया।" },
          { name: "5. Linking Verb", desc: "Connects subject to complement: seem, become, appear.", descHi: "संयोजक क्रिया।" }
        ],
        structures: ["Subject + Helping Verb + Main Verb + Object."],
        examples: [
          "Birds fly in the sky. (पक्षी आकाश में उड़ते हैं।)",
          "I write notes daily. (मैं रोज़ नोट्स लिखता हूँ।)"
        ]
      },
      {
        id: "adverb",
        en: "Adverb",
        hi: "क्रिया-विशेषण",
        def: "An adverb modifies a verb, adjective, or another adverb.",
        defHi: "वह शब्द जो Verb, Adjective या किसी दूसरे Adverb की विशेषता बताता है।",
        kinds: [
          { name: "1. Adverb of Time", desc: "today, tomorrow, now, early, soon.", descHi: "समय बताने वाले।" },
          { name: "2. Adverb of Place", desc: "here, there, everywhere, inside, outside.", descHi: "स्थान बताने वाले।" },
          { name: "3. Adverb of Manner", desc: "fast, slowly, carefully, bravely, well.", descHi: "ढंग/तरीका बताने वाले।" },
          { name: "4. Adverb of Frequency", desc: "always, often, never, sometimes, rarely.", descHi: "आवृत्ति बताने वाले।" },
          { name: "5. Adverb of Degree", desc: "very, too, quite, enough, almost.", descHi: "मात्रा/तीव्रता बताने वाले।" },
          { name: "6. Interrogative Adverb", desc: "when, where, why, how.", descHi: "प्रश्न पूछने वाले।" },
          { name: "7. Relative Adverb", desc: "connects clauses of time/place/reason.", descHi: "संबंध जोड़ने वाले।" },
          { name: "8. Affirmation & Negation", desc: "yes, certainly, surely, not, never.", descHi: "स्वीकृति/नकार वाले।" }
        ],
        structures: ["Subject + Verb + Adverb."],
        examples: [
          "He runs very fast. (वह बहुत तेज़ दौड़ता है।)",
          "She came early today. (वह आज जल्दी आई।)"
        ]
      },
      {
        id: "preposition",
        en: "Preposition",
        hi: "संबंधबोधक",
        def: "A preposition shows the relationship between a noun/pronoun and other words in a sentence.",
        defHi: "वह शब्द जो Noun या Pronoun से पहले आकर उसका संबंध वाक्य के दूसरे शब्दों से बताता है।",
        kinds: [
          { name: "1. Simple Preposition", desc: "Single-word prepositions: at, by, for, from, in, of, off, on, out, to, up, with.", descHi: "सरल संबंधबोधक शब्द।", examples: ["The book is on the table. (किताब मेज़ पर है।)"] },
          { name: "2. Compound Preposition", desc: "Formed by prefixing a preposition: about, above, across, along, among, around, before, behind, below, beneath, beside, between, beyond, inside, outside, within, without.", descHi: "उपसर्ग जोड़कर बने शब्द।", examples: ["Sit beside me. (मेरे पास बैठो।)"] },
          { name: "3. Double Preposition", desc: "Two prepositions joined together: into, onto, out of, from behind, from under.", descHi: "दो संबंधबोधक शब्दों का मेल।", examples: ["The cat jumped onto the bed. (बिल्ली बिस्तर पर कूदी।)"] },
          { name: "4. Participle Preposition", desc: "Participle forms acting as prepositions: barring, concerning, considering, during, excluding, following, including, pending, regarding.", descHi: "पार्टिसिपल के रूप में प्रयोग।", examples: ["During the match it rained. (मैच के दौरान बारिश हुई।)"] },
          { name: "5. Phrase Preposition", desc: "Group of words acting as one preposition: according to, along with, because of, by means of, in front of, in spite of, on behalf of.", descHi: "वाक्यांश के रूप में संबंधबोधक।", examples: ["In front of the school is a park. (स्कूल के सामने पार्क है।)"] },
          { name: "6. Disguised Preposition", desc: "Hidden forms of 'on' or 'of': a (once a week), o'clock.", descHi: "छिपे हुए रूप जैसे a, o'clock।", examples: ["He comes here twice a week. (वह हफ्ते में दो बार आता है।)"] }
        ],
        structures: ["Preposition + Noun / Pronoun / Gerund."],
        examples: [
          "The book is on the table. (किताब मेज़ पर है।)",
          "We are going to school. (हम स्कूल जा रहे हैं।)"
        ]
      },
      {
        id: "conjunction",
        en: "Conjunction",
        hi: "समुच्चयबोधक",
        def: "A conjunction joins words, phrases, clauses, or sentences together.",
        defHi: "वह शब्द जो दो शब्दों, वाक्यांशों या वाक्यों को आपस में जोड़ता है।",
        kinds: [
          { name: "1. Coordinating Conjunction", desc: "Joins equal grammatical units (FANBOYS: for, and, nor, but, or, yet, so).", descHi: "समान स्तर के शब्दों/वाक्यों को जोड़ने वाले।", examples: ["Ram and Shyam are friends. (राम और श्याम दोस्त हैं।)"] },
          { name: "2. Subordinating Conjunction", desc: "Joins a dependent clause to an independent clause: because, since, although, though, if, unless, when, while, until, before, after.", descHi: "आश्रित उपवाक्य जोड़ने वाले।", examples: ["Stay inside because it is raining. (अंदर रहो क्योंकि बारिश हो रही है।)"] },
          { name: "3. Correlative Conjunction", desc: "Paired conjunctions: either...or, neither...nor, both...and, not only...but also, whether...or.", descHi: "जोड़े में आने वाले समुच्चयबोधक।", examples: ["Either you or he will go. (या तो तुम या वह जाएगा।)"] },
          { name: "4. Compound Conjunction", desc: "Phrase-like conjunctions: as if, as though, as soon as, so that, in order that, even if.", descHi: "संयुक्त समुच्चयबोधक।", examples: ["He talks as if he were a king. (वह ऐसे बोलता है मानो राजा हो।)"] }
        ],
        structures: ["Clause 1 + Conjunction + Clause 2."],
        examples: [
          "Ram and Shyam are friends. (राम और श्याम दोस्त हैं।)",
          "Work hard or you will fail. (मेहनत करो वरना फेल हो जाओगे।)"
        ]
      },
      {
        id: "interjection",
        en: "Interjection",
        hi: "विस्मयादिबोधक",
        def: "An interjection expresses sudden emotion or feeling and is grammatically independent of the rest of the sentence.",
        defHi: "मन के अचानक भाव (खुशी, दुख, आश्चर्य, शाबाशी, स्वीकृति, ध्यान) को प्रकट करने वाले शब्द।",
        kinds: [
          { name: "1. Interjection of Joy (हर्षबोधक)", desc: "Expresses happiness or celebration: Hurrah!, Ha!, Huzza!.", descHi: "खुशी दिखाने वाले शब्द।", examples: ["Hurrah! We won the match. (वाह! हम मैच जीत गए।)"] },
          { name: "2. Interjection of Grief / Sorrow (शोकबोधक)", desc: "Expresses sadness, pain, or regret: Alas!, Ah!, Oh!, Ouch!.", descHi: "दुख या पीड़ा दिखाने वाले शब्द।", examples: ["Alas! He lost his pen. (अफसोस! उसकी कलम खो गई।)"] },
          { name: "3. Interjection of Surprise / Wonder (आश्चर्यबोधक)", desc: "Expresses amazement or shock: What!, Oh!, Ha!, Good heavens!.", descHi: "आश्चर्य दिखाने वाले शब्द।", examples: ["What! You cleared the exam? (क्या! तुमने परीक्षा पास कर ली?)"] },
          { name: "4. Interjection of Approval / Praise (अनुमोदनबोधक)", desc: "Expresses applause or appreciation: Bravo!, Well done!, Hear, hear!.", descHi: "शाबाशी देने वाले शब्द।", examples: ["Bravo! What a great shot. (शाबाश! क्या शानदार शॉट है।)"] },
          { name: "5. Interjection of Attention (ध्यान-आकर्षण)", desc: "Calls attention: Lo!, Hark!, Look!, Listen!.", descHi: "ध्यान खींचने वाले शब्द।", examples: ["Listen! Someone is knocking. (सुनो! कोई दरवाज़ा खटखटा रहा है।)"] },
          { name: "6. Interjection of Greeting / Farewell (अभिवादन)", desc: "Used for greetings or parting: Hello!, Hi!, Goodbye!, Farewell!.", descHi: "अभिवादन या विदाई के शब्द।", examples: ["Hello! How are you? (नमस्ते! कैसे हो?)"] },
          { name: "7. Interjection of Doubt / Hesitation (संदेहबोधक)", desc: "Shows uncertainty or thinking: Hmm!, Uh!, Er!, Well!.", descHi: "हिचकिचाहट या संदेह दिखाने वाले शब्द।", examples: ["Hmm! Let me think about it. (हूँ! मुझे इसके बारे में सोचने दो।)"] }
        ],
        structures: ["Interjection! + Sentence."],
        examples: [
          "Hurrah! We won the match. (वाह! हम मैच जीत गए।)",
          "Alas! He lost his pen. (अफसोस! उसकी कलम खो गई।)"
        ]
      }
    ]
  },
  {
    id: "tense",
    title: "Tense (काल)",
    titleHi: "काल",
    color: "#2563eb",
    def: "Tense indicates the time of an action or state—Present, Past, or Future—and its completeness.",
    defHi: "<strong>परिभाषा (हिंदी):</strong> क्रिया के होने के समय को Tense (काल) कहते हैं। इसके 3 मुख्य भाग हैं: Present Tense, Past Tense और Future Tense।",
    items: [
      {
        id: "present-tense",
        en: "Present Tense",
        hi: "वर्तमान काल",
        def: "Present Tense expresses actions happening now, habitual truths, or ongoing states.",
        defHi: "जो काम वर्तमान समय में हो रहा हो या आदत/सत्य हो, उसे Present Tense कहते हैं।",
        kinds: [
          { name: "1. Present Indefinite Tense", desc: "Habitual actions & universal truths.", descHi: "पहचान: ता है, ती है, ते हैं।", structures: ["Sub + V1/V5 + Obj"], examples: ["He plays cricket. (वह क्रिकेट खेलता है।)"] },
          { name: "2. Present Continuous Tense", desc: "Actions in progress right now.", descHi: "पहचान: रहा है, रही है, रहे हैं।", structures: ["Sub + is/am/are + V1+ing + Obj"], examples: ["She is reading. (वह पढ़ रही है।)"] },
          { name: "3. Present Perfect Tense", desc: "Actions recently completed.", descHi: "पहचान: चुका है, चुकी है, चुके हैं।", structures: ["Sub + has/have + V3 + Obj"], examples: ["They have finished. (वे समाप्त कर चुके हैं।)"] },
          { name: "4. Present Perfect Continuous Tense", desc: "Actions continuing from a past time.", descHi: "पहचान: से रहा है + समय।", structures: ["Sub + has/have been + V1+ing + for/since + time"], examples: ["I have been studying for 2 hours. (मैं 2 घंटे से पढ़ रहा हूँ।)"] }
        ],
        structures: ["Subject + Helping Verb + Main Verb + Object."],
        examples: ["He plays cricket. (वह क्रिकेट खेलता है।)"]
      },
      {
        id: "past-tense",
        en: "Past Tense",
        hi: "भूतकाल",
        def: "Past Tense describes actions, events, or states that happened before now.",
        defHi: "जो काम बीते हुए समय में हुआ हो, उसे Past Tense कहते हैं।",
        kinds: [
          { name: "1. Past Indefinite Tense", desc: "Completed action in the past.", descHi: "पहचान: आ, ई, ए / था, थी, थे।", structures: ["Sub + V2 + Obj"], examples: ["I went to school. (मैं स्कूल गया।)"] },
          { name: "2. Past Continuous Tense", desc: "Ongoing action in the past.", descHi: "पहचान: रहा था, रही थी, रहे थे।", structures: ["Sub + was/were + V1+ing + Obj"], examples: ["She was sleeping. (वह सो रही थी।)"] },
          { name: "3. Past Perfect Tense", desc: "Action completed before another past action.", descHi: "पहचान: चुका था, चुकी थी।", structures: ["Sub + had + V3 + Obj"], examples: ["They had left. (वे जा चुके थे।)"] },
          { name: "4. Past Perfect Continuous Tense", desc: "Ongoing past action with duration.", descHi: "पहचान: से रहा था + समय।", structures: ["Sub + had been + V1+ing + for/since + time"], examples: ["He had been waiting. (वह इंतज़ार कर रहा था।)"] }
        ],
        structures: ["Subject + Past Verb / Had + V3 + Object."],
        examples: ["I went to school. (मैं स्कूल गया।)"]
      },
      {
        id: "future-tense",
        en: "Future Tense",
        hi: "भविष्य काल",
        def: "Future Tense expresses actions or events that will happen after the present moment.",
        defHi: "जो काम आने वाले समय में होगा, उसे Future Tense कहते हैं। इसके 4 भाग हैं — किसी भाग पर क्लिक करें।",
        subItems: FUTURE_SUB_TENSES,
        kinds: FUTURE_SUB_TENSES.map(st => ({
          name: st.en,
          desc: st.def,
          descHi: st.defHi,
          targetSubItemId: st.id,
          structures: st.kinds.map(k => k.structures[0]).filter(Boolean),
          examples: st.kinds.map(k => k.examples[0]).filter(Boolean)
        })),
        structures: ["Future Tense → 4 Parts → Each Part has 5 Sentence Kinds."],
        examples: ["I shall go tomorrow. (मैं कल जाऊँगा।)"]
      }
    ]
  }
];

const ALL_ITEMS = GRAMMAR_DATA.flatMap(cat =>
  cat.items.flatMap(it => {
    const base = [{ ...it, catId: cat.id, catTitle: cat.title, catColor: cat.color, parentItemId: null }];
    const subs = (it.subItems || []).map(st => ({
      ...st,
      catId: cat.id,
      catTitle: cat.title,
      catColor: cat.color,
      parentItemId: it.id
    }));
    return [...base, ...subs];
  })
);
```
