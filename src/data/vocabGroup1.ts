export interface VocabWord {
  word: string;
  pronunciation: string;
  definition: string;
  synonyms: string[];
  antonyms: string[];
  mnemonic: string;
  example: string;
  category: "Personality & Behavior" | "Quantity & Structure" | "Intellect & Expression" | "General";
  keyConcept: string;
  image?: string;
}

export const vocabGroup1List: VocabWord[] = [
  {
    word: "Abound",
    pronunciation: "/əˈbaʊnd/",
    definition: "To exist in large numbers or amounts; be highly plentiful and filled.",
    synonyms: ["Copious", "Abundant", "Plentiful", "Teeming", "Overflowing"],
    antonyms: ["Scarce", "Lacking", "Deficient", "Sparse", "Meager"],
    mnemonic: "A-bound sounds like 'Abundant' or 'A bound-less quantity'. Imagine a bouncing ball multiplying so fast that they bound and rebound everywhere, filling the room.",
    example: "During the rainy season, beautiful wildflowers and lush green streams abound in the alpine valley.",
    category: "Quantity & Structure",
    keyConcept: "Copious, abundant"
  },
  {
    word: "Amorphous",
    pronunciation: "/əˈmɔːrfəs/",
    definition: "Lacking a clearly defined physical shape or form; vague, nebulous, and unstructured.",
    synonyms: ["Shapeless", "Formless", "Nebulous", "Vague", "Unstructured"],
    antonyms: ["Structured", "Definite", "Shaped", "Distinct", "Crystalline"],
    mnemonic: "A-morph-ous = A (no) + Morph (shape/change). If something cannot morph into a specific shape, it is amorphous (shapeless), like an expanding mist.",
    example: "The artist painted an amorphous blob of charcoal that left the interpretation entirely up to the viewer.",
    category: "Quantity & Structure",
    keyConcept: "shapeless, formless, Nebulous"
  },
  {
    word: "Austere",
    pronunciation: "/ɔːˈstɪər/",
    definition: "Severe or strict in manner, attitude, or appearance; extremely simple, unadorned, and spartan.",
    synonyms: ["Stern", "Strict", "Ascetic", "Spartan", "Stringent"],
    antonyms: ["Luxurious", "Ornate", "Indulgent", "Genial", "Sybaritic"],
    mnemonic: "Austere sounds like 'severe' or a strict 'Aunt' who lives in a spartan house with no TV, no sugar, and strictly enforces the rules.",
    example: "Despite his immense wealth, the billionaire preferred an austere office with nothing but a single wooden desk.",
    category: "Personality & Behavior",
    keyConcept: "stern, strict, ascetic, spartan, stringent, astringent, dour",
    image: "/src/assets/images/mnemonic_austere_1782877104735.jpg"
  },
  {
    word: "Belie",
    pronunciation: "/bɪˈlaɪ/",
    definition: "To fail to give a true impression of something; to disguise, contradict, or show to be false.",
    synonyms: ["Falsify", "Contradict", "Disguise", "Misrepresent", "Mask"],
    antonyms: ["Reveal", "Prove", "Exemplify", "Confirm", "Validate"],
    mnemonic: "Be-lie = 'Be a lie'. His cheerful smile was a lie; it completely belied the deep anxiety and sadness he felt inside.",
    example: "Her gentle, soft-spoken voice belies an incredibly fierce and competitive determination on the court.",
    category: "Intellect & Expression",
    keyConcept: "falsify, contradict, disguise"
  },
  {
    word: "Capricious",
    pronunciation: "/kəˈprɪʃəs/",
    definition: "Given to sudden, unaccountable, and unpredictable changes of mood or behavior; highly fickle.",
    synonyms: ["Whimsical", "Unpredictable", "Fickle", "Mercurial", "Volatile"],
    antonyms: ["Stable", "Consistent", "Constant", "Predictable", "Steadfast"],
    mnemonic: "Capri-cious reminds of 'Capri Sun' flavors shifting randomly, or a 'car price' that climbs and drops unpredictably according to a dealer's whim.",
    example: "The stock market can be capricious, making fortunes in the morning and wiping them out by afternoon.",
    category: "Personality & Behavior",
    keyConcept: "whimsical, Predictable, Fickle (Caprice = whim)"
  },
  {
    word: "Cerebral",
    pronunciation: "/səˈriːbrəl/",
    definition: "Relating to the brain or intellect; highly intellectual rather than emotional or physical.",
    synonyms: ["Intellectual", "Cognitive", "Analytical", "Rational", "Scholarly"],
    antonyms: ["Emotional", "Physical", "Visceral", "Intuitive", "Instinctive"],
    mnemonic: "Directly relates to the Cerebrum (the largest part of the brain). A cerebral film requires mental brainpower, not just raw emotional reactions.",
    example: "The chess championship was a deeply cerebral battle, with both players sitting silently in deep concentration for hours.",
    category: "Intellect & Expression",
    keyConcept: "relating to cerebrum (brain), intellectual"
  },
  {
    word: "Congenial",
    pronunciation: "/kənˈdʒiːniəl/",
    definition: "Pleasing and friendly on account of sharing similar tastes, interests, or personality traits.",
    synonyms: ["Amiable", "Amicable", "Affable", "Hospitable", "Cordial"],
    antonyms: ["Hostile", "Uncongenial", "Disagreeable", "Aloof", "Incompatible"],
    mnemonic: "Congenial = 'Con' (together) + 'Genie' (friendly magic helper). Living with a friendly Genie would be a highly congenial and pleasant experience.",
    example: "She found a congenial study group at the library where everyone shared her obsession with ancient history.",
    category: "Personality & Behavior",
    keyConcept: "amiable, amicable, affable (friendly)"
  },
  {
    word: "Conspicuous",
    pronunciation: "/kənˈspɪkjuəs/",
    definition: "Standing out clearly so as to be easily visible; attracting immediate notice or attention.",
    synonyms: ["Discernible", "Detectable", "Noticeable", "Obvious", "Prominent"],
    antonyms: ["Inconspicuous", "Hidden", "Subtle", "Obscure", "Camouflaged"],
    mnemonic: "Con-spic-uous contains 'Spic/Spec' which means 'to look' (like spectacles). Something that is conspicuous is fully visible and demands you look at it.",
    example: "Wearing a bright neon suit to a formal black-tie dinner made him conspicuous in the crowd.",
    category: "General",
    keyConcept: "discernable, detectable, noticeable"
  },
  {
    word: "Cursory",
    pronunciation: "/ˈkɜːrsəri/",
    definition: "Hasty and therefore not thorough, detailed, or deep; perfunctory and superficial.",
    synonyms: ["Perfunctory", "Superficial", "Hasty", "Desultory", "Hurried"],
    antonyms: ["Thorough", "Meticulous", "Detailed", "Exhaustive", "Painstaking"],
    mnemonic: "Cursory refers to a computer 'cursor'. Think of moving your cursor rapidly across a webpage, skimming headlines superficially without clicking or reading.",
    example: "A cursory glance at the engine was enough for the experienced mechanic to spot the loose belt.",
    category: "General",
    keyConcept: "perfunctory, superficial"
  },
  {
    word: "Daunting",
    pronunciation: "/ˈdɔːntɪŋ/",
    definition: "Seeming difficult to deal with in anticipation; intimidating, formidable, or discouraging.",
    synonyms: ["Intimidating", "Formidable", "Dismaying", "Disheartening", "Overwhelming"],
    antonyms: ["Encouraging", "Inviting", "Reassuring", "Heartening", "Facile"],
    mnemonic: "Daunting sounds like 'taunting'. When a massive, icy mountain looks down and seems to be taunting you, 'You can't climb me!', it is highly daunting.",
    example: "Learning three foreign languages at the same time is a daunting undertaking for any student.",
    category: "General",
    keyConcept: "Intimidating, Awesome"
  },
  {
    word: "Deify",
    pronunciation: "/ˈdiːɪfaɪ/",
    definition: "To worship, regard, or treat someone or something as a god; to aggrandize or exalt excessively.",
    synonyms: ["Aggrandize", "Exalt", "Worship", "Venerate", "Idolize"],
    antonyms: ["Vilify", "Demean", "Denigrate", "Deprecate", "Condemn"],
    mnemonic: "Deify comes from 'Deity' (a god). To deify someone is literally to turn them into a deity in your mind.",
    example: "It is common for enthusiastic tech communities to deify visionary founders as if they can do no wrong.",
    category: "Intellect & Expression",
    keyConcept: "aggrandize, regard as deity"
  },
  {
    word: "Didactic",
    pronunciation: "/daɪˈdæktɪk/",
    definition: "Intended to teach, particularly in having moral instruction as an ulterior, sometimes preachy motive.",
    synonyms: ["Educational", "Instructional", "Preachy", "Moralizing", "Pedantic"],
    antonyms: ["Uninformative", "Entertaining", "Creative", "Destructive", "Uninstructive"],
    mnemonic: "Did-act-ic sounds like 'Did you act correctly?'. Think of a preachy teacher lecturing you on ethics, demanding that you act in a certain way.",
    example: "The children's fable was highly didactic, explicitly warning readers about the dangers of greed and vanity.",
    category: "Intellect & Expression",
    keyConcept: "excessively educational, instructional"
  },
  {
    word: "Disseminate",
    pronunciation: "/dɪˈsɛmɪneɪt/",
    definition: "To spread or disperse info, news, or seeds widely; to scatter and distribute extensively.",
    synonyms: ["Spread", "Distribute", "Disperse", "Circulate", "Propagate"],
    antonyms: ["Suppress", "Gather", "Collect", "Conceal", "Withhold"],
    mnemonic: "Di-Semen-ate. 'Semen' means seed. To disseminate is to scatter seeds of knowledge or information everywhere, like in a useful seminar.",
    example: "The medical institute launched a campaign to disseminate crucial health guidelines regarding the virus.",
    category: "Intellect & Expression",
    keyConcept: "spread, distribute (seminar)"
  },
  {
    word: "Feasible",
    pronunciation: "/ˈfiːzəbəl/",
    definition: "Capable of being done, completed, or achieved easily; highly practical and viable.",
    synonyms: ["Viable", "Practicable", "Achievable", "Realistic", "Workable"],
    antonyms: ["Impossible", "Impractical", "Unfeasible", "Visionary", "Futile"],
    mnemonic: "Feasible sounds like 'fees-able'. If the fees are payable and you are able to afford it, the business plan is fully feasible.",
    example: "We need to analyze if switching the entire city to solar power within one year is financially feasible.",
    category: "Quantity & Structure",
    keyConcept: "viable, possible"
  },
  {
    word: "Flout",
    pronunciation: "/flaʊt/",
    definition: "To openly and contemptuously disregard a rule, law, or social convention; to defy.",
    synonyms: ["Disregard", "Breach", "Defy", "Violate", "Scorn"],
    antonyms: ["Obey", "Respect", "Comply", "Observe", "Revere"],
    mnemonic: "Flout sounds like 'foul out'. When you repeatedly commit fouls in a game, you are flouting the referee's authority and rules.",
    example: "The rebellious teenager chose to flout the strict school dress code by wearing neon shirts.",
    category: "Personality & Behavior",
    keyConcept: "disregard, breach, defy"
  },
  {
    word: "Homogeneous",
    pronunciation: "/ˌhoʊməˈdʒiːniəs/",
    definition: "Of the same kind; completely uniform in structure, composition, or character throughout.",
    synonyms: ["Uniform", "Consistent", "Identical", "Unvarying", "Standardized"],
    antonyms: ["Heterogeneous", "Diverse", "Varied", "Mixed", "Assorted"],
    mnemonic: "Homo (same) + Gen (kind/type). A homogeneous mixture has exactly the same kind of ingredients blended perfectly together.",
    example: "The suburb was a homogeneous collection of identical double-story white houses with neat green lawns.",
    category: "Quantity & Structure",
    keyConcept: "uniform, identical"
  },
  {
    word: "Humdrum",
    pronunciation: "/ˈhʌmdrʌm/",
    definition: "Lacking excitement, variety, or spark; dull, monotonous, and completely boring.",
    synonyms: ["Boring", "Monotonous", "Dull", "Tedious", "Uneventful"],
    antonyms: ["Exciting", "Vibrant", "Thrilling", "Eventful", "Stimulating"],
    mnemonic: "Hum-drum. Imagine a person humming a single pitch while beating a drum at a steady, repetitive pace for hours. It is incredibly humdrum.",
    example: "He escaped his humdrum administrative routine by booking a wild weekend hiking excursion.",
    category: "General",
    keyConcept: "boring, monotonous"
  },
  {
    word: "Insipid",
    pronunciation: "/ɪnˈsɪpɪd/",
    definition: "Lacking flavor, vigor, or interest; dull, flat, vapid, and completely banal.",
    synonyms: ["Vapid", "Banal", "Prosaic", "Tasteless", "Bland"],
    antonyms: ["Savory", "Tasty", "Exciting", "Spirited", "Piquant"],
    mnemonic: "In-sip-id = 'In' (not) + 'Sip'. The tea is so watery and tasteless that you refuse to take a sip of it.",
    example: "The critic dismissed the romantic comedy as an insipid piece of filmmaking that recycled every cliché.",
    category: "Intellect & Expression",
    keyConcept: "vapid, banal, prosaic"
  },
  {
    word: "Loquacious",
    pronunciation: "/loʊˈkweɪʃəs/",
    definition: "Tending to talk a great deal; extremely talkative, wordy, or garrulous.",
    synonyms: ["Garrulous", "Talkative", "Voluble", "Chatty", "Verbose"],
    antonyms: ["Taciturn", "Silent", "Reticent", "Reserved", "Laconic"],
    mnemonic: "Loqua-cious. 'Loqui' means to speak (like soliloquy or eloquent). Someone who is loquacious has a huge warehouse of words they speak constantly.",
    example: "The normally reserved scientist became highly loquacious when anyone asked about his particle accelerator.",
    category: "Intellect & Expression",
    keyConcept: "garrulous, talkative",
    image: "/src/assets/images/mnemonic_loquacious_1782877118068.jpg"
  },
  {
    word: "Misanthropic",
    pronunciation: "/ˌmɪsənˈθrɒpɪk/",
    definition: "Disliking humankind and actively avoiding human society; anti-social and cynical.",
    synonyms: ["Antisocial", "Cynical", "Reclusive", "Skeptical", "Humankind-hating"],
    antonyms: ["Philanthropic", "Altruistic", "Humane", "Sociable", "Benevolent"],
    mnemonic: "Mis (hate) + Anthropos (humanity, as in anthropology). A misanthropic hermit hates interacting with humans and retreats to a cave.",
    example: "His misanthropic blogs mocked human nature, painting every altruistic act as secretly selfish.",
    category: "Personality & Behavior",
    keyConcept: "hating humanity (anthropos)"
  },
  {
    word: "Misnomer",
    pronunciation: "/ˌmɪsˈnoʊmər/",
    definition: "A wrong or inaccurate name, designation, or term for something.",
    synonyms: ["Wrong name", "Inaccuracy", "Misdesignation", "Solecism", "Miscall"],
    antonyms: ["Accurate name", "True title", "Appropriate label", "Correct designation", "Proper term"],
    mnemonic: "Mis (wrong) + Nomer (from French 'nom' meaning name). A misnomer is quite literally a wrong name given to something.",
    example: "To call this luxury mansion a 'cabin' is a ridiculous misnomer.",
    category: "Intellect & Expression",
    keyConcept: "wrong name"
  },
  {
    word: "Negligent",
    pronunciation: "/ˈnɛɡlɪdʒənt/",
    definition: "Failing to take proper or reasonable care in doing something; careless and neglectful.",
    synonyms: ["Careless", "Lax", "Remiss", "Neglectful", "Inattentive"],
    antonyms: ["Careful", "Attentive", "Diligent", "Conscientious", "Scrupulous"],
    mnemonic: "Negligent sounds like 'neglect-gent'. A gentle reminder that neglecting small duties (like oiling brakes) makes you a negligent driver.",
    example: "The landlord was declared negligent for ignoring multiple requests to repair the rotting staircase.",
    category: "Personality & Behavior",
    keyConcept: "careless, neglectful"
  },
  {
    word: "Obsequious",
    pronunciation: "/əbˈsiːkwiəs/",
    definition: "Obedient or attentive to an excessive, groveling, or servile degree; sycophantic.",
    synonyms: ["Servile", "Sycophantic", "Fawning", "Groveling", "Submissive"],
    antonyms: ["Domineering", "Assertive", "Rebellious", "Independent", "Insolent"],
    mnemonic: "Obsequious sounds like 'obey-squeak'. Picture a servant squeaking 'Oh yes, absolute genius!' to every dumb suggestion of their boss.",
    example: "He grew tired of the obsequious behavior of his courtiers, who never offered a single word of honest criticism.",
    category: "Personality & Behavior",
    keyConcept: "servile, sycophantic"
  },
  {
    word: "Placate",
    pronunciation: "/pləˈkeɪt/",
    definition: "To make someone less angry, hostile, or upset; to pacify, mollify, or calm down.",
    synonyms: ["Mollify", "Pacify", "Appease", "Conciliate", "Assuage"],
    antonyms: ["Provoke", "Anger", "Enrage", "Exasperate", "Agitate"],
    mnemonic: "Placate sounds like 'please-ate' or 'placid'. You placate a crying, screaming toddler by giving them a plate of food to eat, making them placid.",
    example: "The customer service representative tried to placate the furious caller by offering a full refund.",
    category: "Personality & Behavior",
    keyConcept: "mollify, calm (placid)"
  },
  {
    word: "Proclivity",
    pronunciation: "/proʊˈklɪvɪti/",
    definition: "A natural tendency, inclination, or predisposition to choose or do something regularly.",
    synonyms: ["Tendency", "Inclination", "Predisposition", "Propensity", "Bent"],
    antonyms: ["Aversion", "Disinclination", "Antipathy", "Reluctance", "Avoidance"],
    mnemonic: "Pro-clivity = Pro (forward) + Clivus (slope/hill). A natural forward slope that makes you roll down in that direction automatically.",
    example: "He has a worrying proclivity for buying expensive gadgets he rarely ever ends up using.",
    category: "Personality & Behavior",
    keyConcept: "natural tendency, inclination"
  },
  {
    word: "Puerile",
    pronunciation: "/ˈpjuːəraɪl/",
    definition: "Childishly silly, trivial, and immature; infantile or juvenile.",
    synonyms: ["Childish", "Infantile", "Juvenile", "Silly", "Trivial"],
    antonyms: ["Mature", "Sophisticated", "Adult", "Sensible", "Dignified"],
    mnemonic: "Puerile sounds like 'pure-child'. Acting childishly and throwing a tantrum over a Board game is pure puerile behavior.",
    example: "The colleagues rolled their eyes at the manager's puerile jokes during the formal annual presentation.",
    category: "Personality & Behavior",
    keyConcept: "childish, infantile"
  },
  {
    word: "Quixotic",
    pronunciation: "/kwɪkˈsɒtɪk/",
    definition: "Exceedingly idealistic, unrealistic, romantic, and highly impractical.",
    synonyms: ["Impractical", "Idealistic", "Visionary", "Chimerical", "Romantic"],
    antonyms: ["Practical", "Pragmatic", "Realistic", "Utilitarian", "Down-to-earth"],
    mnemonic: "Quixotic is named after 'Don Quixote', the famous literary knight who foolishly attacked windmills thinking they were giant monsters.",
    example: "Her quixotic campaign to clean the entire ocean by next Friday was admired for its spirit but dismissed as impractical.",
    category: "General",
    keyConcept: "impractical, idealistic",
    image: "/src/assets/images/mnemonic_quixotic_1782877088645.jpg"
  },
  {
    word: "Spendthrift",
    pronunciation: "/ˈspɛndθrɪft/",
    definition: "A person who spends money in an extravagant, wasteful, and highly irresponsible way.",
    synonyms: ["Extravagant", "Prodigal", "Wasteful", "Profligate", "Improvident"],
    antonyms: ["Miser", "Thrifty", "Frugal", "Saver", "Economical"],
    mnemonic: "Spend-thrift is highly ironic. They love to 'spend' their money, thinking they are 'thriving', but actually end up flat broke.",
    example: "Within three years, the careless spendthrift had blown through his entire million-dollar inheritance.",
    category: "Personality & Behavior",
    keyConcept: "extravagant, prodigal, wasteful"
  },
  {
    word: "Taciturn",
    pronunciation: "/ˈtæsɪtɜːrn/",
    definition: "Reserved or uncommunicative in speech; saying very little; quiet and laconic.",
    synonyms: ["Reserved", "Reticent", "Laconic", "Silent", "Uncommunicative"],
    antonyms: ["Loquacious", "Talkative", "Garrulous", "Voluble", "Chatty"],
    mnemonic: "Taciturn sounds like 'taxi-turn'. In a taxi, you turn away from the driver to indicate you want absolute silence and a quiet ride.",
    example: "The novel's protagonist is a taciturn cowboy who speaks only when absolutely necessary.",
    category: "Personality & Behavior",
    keyConcept: "reserved, reticent, laconic"
  },
  {
    word: "Wary",
    pronunciation: "/ˈwɛəri/",
    definition: "Feeling or showing caution about possible dangers, risks, or problems; highly vigilant.",
    synonyms: ["Careful", "Circumspect", "Cautious", "Vigilant", "Guarded"],
    antonyms: ["Careless", "Foolhardy", "Reckless", "Trusting", "Unwary"],
    mnemonic: "Wary = 'Beware' + 'Weary'. You must beware and be cautious (wary) because hiking makes you weary and prone to slipping.",
    example: "The forest creatures are extremely wary of humans and will bolt at the sound of a snapping twig.",
    category: "Personality & Behavior",
    keyConcept: "careful, cautious, circumspect"
  }
];
