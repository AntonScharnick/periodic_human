// Card content. Amounts are approximate values for a 70 kg adult.
window.HE = window.HE || {};

HE.tiers = {
  bulk:    { label: 'Building blocks', short: 'Building block', color: '#ffb454', blurb: '~96% of your mass' },
  major:   { label: 'Major minerals',  short: 'Major mineral',  color: '#35e0c4', blurb: 'needed in bulk' },
  trace:   { label: 'Trace essentials', short: 'Trace essential', color: '#ff6fae', blurb: 'tiny but vital' },
  debated: { label: 'Possibly useful', short: 'Possibly useful', color: '#8fa2ff', blurb: 'evidence debated' },
  none:    { label: 'Not used',        short: 'Not used',       color: '#8a96b8', blurb: 'no known role' }
};

// where: [body-map region, label]. art: caption shown under the illustration.
HE.content = {
  H: {
    tier: 'bulk',
    tagline: 'Most of the atoms in your body — mostly as water',
    amount: '≈ 7 kg', share: '9.5 %', daily: '2.7–3.7 L water*',
    dailyNote: '*total water from drinks and food',
    roles: [
      ['Water, your solvent', 'Bound to oxygen it makes water, ~60% of you: it carries nutrients, cushions organs and cools you.'],
      ['Turning the proton motor', 'Cells pump H⁺ across mitochondrial membranes; rushing back, it spins ATP synthase to make energy.'],
      ['Zipping up DNA', 'Weak hydrogen bonds hold the two DNA strands together and help proteins fold.']
    ],
    sources: ['Water', 'Fruit', 'Vegetables', 'All foods'],
    fact: 'More than 6 in every 10 atoms in your body are hydrogen — nearly all of them forged in the Big Bang.',
    low: 'Too little water: dehydration', high: 'Too much H⁺ in blood: acidosis',
    where: [['cells', 'Water in every cell'], ['blood', 'Plasma is ~90% water'], ['stomach', 'H⁺ in stomach acid']],
    art: 'ATP synthase, a rotary motor in your mitochondria, is turned by a stream of hydrogen ions (protons).'
  },
  C: {
    tier: 'bulk',
    tagline: 'The backbone of every molecule that makes you',
    amount: '≈ 13 kg', share: '18.5 %', daily: 'Carbs, fats & protein',
    roles: [
      ['Backbone of life', 'Four bonds per atom let carbon build chains, rings and branches: DNA, proteins, fats and sugars.'],
      ['Stored fuel', 'Glycogen in liver and muscle, and fat in adipose tissue, bank energy in carbon-based bonds.'],
      ['Steadying blood pH', 'CO₂ dissolved as bicarbonate buffers your blood at a pH of about 7.4.']
    ],
    sources: ['Grains', 'Fruit & veg', 'Oils & nuts', 'Meat & dairy'],
    fact: 'You breathe out roughly a kilogram of CO₂ a day — that is mostly how the carbon you eat leaves your body.',
    low: 'Starvation: the body burns its own tissue', high: 'Surplus energy is stored as fat',
    where: [['cells', 'Every organic molecule'], ['liver', 'Glycogen store'], ['muscles', 'Protein & glycogen'], ['lungs', 'Leaves as CO₂']],
    art: "Carbon's four bonds let it link up into sugars, fats, proteins and DNA."
  },
  N: {
    tier: 'bulk',
    tagline: 'Written into your DNA and every protein',
    amount: '≈ 1.8 kg', share: '2.6 %', daily: '0.8 g protein per kg',
    roles: [
      ['Building proteins', 'Every amino acid carries nitrogen: muscle, enzymes, antibodies and collagen.'],
      ['Spelling your genes', 'The DNA letters A, T, G and C are nitrogen-containing rings.'],
      ['Sending signals', 'Neurotransmitters, and nitric oxide which relaxes blood vessels, contain nitrogen.']
    ],
    sources: ['Meat & fish', 'Eggs', 'Legumes', 'Dairy', 'Nuts'],
    fact: '78% of every breath is nitrogen gas, yet you cannot use any of it — microbes must first "fix" it into food.',
    low: 'Protein deficiency: muscle wasting, swelling', high: 'Surplus is excreted by the kidneys as urea',
    where: [['muscles', 'Muscle protein'], ['cells', 'DNA & proteins'], ['brain', 'Neurotransmitters'], ['kidneys', 'Urea excretion']],
    art: 'The nitrogen-rich bases of DNA pair across the double helix: A with T, and G with C.'
  },
  O: {
    tier: 'bulk',
    tagline: 'Two-thirds of your weight, and the spark in every cell',
    amount: '≈ 45 kg', share: '65 %', daily: '0.5–0.8 kg inhaled',
    roles: [
      ['Cellular respiration', 'In mitochondria, oxygen catches electrons at the end of the chain that makes most of your ATP.'],
      ['Water & biomolecules', 'Most of your oxygen is in water, and in proteins, fats, sugars and DNA.'],
      ['Immune weaponry', 'White blood cells turn oxygen into reactive molecules that destroy microbes.']
    ],
    sources: ['Air', 'Water', 'Food'],
    fact: 'Your brain is about 2% of your weight but uses around 20% of the oxygen you breathe.',
    low: 'Hypoxia: brain cells suffer within minutes', high: 'Pure oxygen for long periods harms the lungs',
    where: [['lungs', 'Absorbed here'], ['blood', 'Carried by haemoglobin'], ['brain', 'Uses ~20% at rest'], ['cells', 'Burns fuel in mitochondria']],
    art: 'Lungs load oxygen into red blood cells, which deliver it to mitochondria to release energy.'
  },

  Na: {
    tier: 'major',
    tagline: 'The spark behind every nerve impulse',
    amount: '≈ 100 g', share: '0.15 %', daily: '1,500 mg',
    dailyNote: 'Stay below 2,300 mg a day',
    roles: [
      ['Nerve impulses', 'Na⁺ rushing into neurons creates the electrical spike that carries signals.'],
      ['Blood volume', 'Water follows sodium, so it helps set blood volume and pressure.'],
      ['Absorbing nutrients', 'Gut cells use the sodium gradient to pull in glucose and amino acids.']
    ],
    sources: ['Table salt', 'Bread', 'Cheese', 'Processed food'],
    fact: 'Running your sodium–potassium pumps costs about a fifth of your resting energy.',
    low: 'Hyponatraemia: headache, confusion, seizures', high: 'High blood pressure and stroke risk',
    where: [['nerves', 'Nerve impulses'], ['brain', 'Firing neurons'], ['blood', 'Plasma'], ['gut', 'Nutrient uptake']],
    art: 'An action potential: sodium floods in at gaps in the myelin and the signal leaps along the axon.'
  },
  Mg: {
    tier: 'major',
    tagline: 'The quiet partner of 300+ enzymes',
    amount: '≈ 19 g', share: '0.03 %', daily: '320–420 mg',
    dailyNote: '310–320 mg women · 400–420 mg men',
    roles: [
      ['Activating ATP', 'ATP usually only works when clasped by a Mg²⁺ ion.'],
      ['Calming muscle & nerve', 'It counterbalances calcium, helping muscles relax.'],
      ['DNA & bone', 'It stabilises DNA and RNA; over half of your store sits in bone.']
    ],
    sources: ['Pumpkin seeds', 'Almonds', 'Spinach', 'Dark chocolate', 'Whole grains'],
    fact: "Magnesium sits at the heart of plants' chlorophyll, just as iron sits at the heart of your haemoglobin.",
    low: 'Cramps, tremor, irregular heartbeat', high: 'Supplements in excess cause diarrhoea',
    where: [['bones', '~60% stored here'], ['muscles', 'Relaxation'], ['heart', 'Steady rhythm'], ['nerves', 'Calms signalling']],
    art: "Inside an enzyme, a magnesium ion grips ATP's phosphates and makes the reaction possible."
  },
  P: {
    tier: 'major',
    tagline: 'Your energy currency and the spine of your DNA',
    amount: '≈ 780 g', share: '1 %', daily: '700 mg',
    roles: [
      ['ATP, energy currency', 'Snapping a phosphate off ATP powers muscles, nerves and building work.'],
      ['Genetic backbone', 'DNA and RNA are strung together by phosphate links.'],
      ['Membranes & bone', 'Phospholipids wrap every cell; calcium phosphate hardens bone.']
    ],
    sources: ['Dairy', 'Meat & fish', 'Eggs', 'Legumes', 'Nuts'],
    fact: 'You make and use roughly your own body weight in ATP every single day.',
    low: 'Weakness and bone pain (rare)', high: 'In kidney disease: harms bones and vessels',
    where: [['bones', '~85% of it'], ['teeth', 'Mineral'], ['cells', 'ATP, DNA & membranes'], ['brain', 'Phospholipid-rich']],
    art: 'ATP = adenine + ribose + three phosphates. Breaking off the last phosphate releases energy.'
  },
  S: {
    tier: 'major',
    tagline: 'The bridges that hold proteins in shape',
    amount: '≈ 140 g', share: '0.2 %', daily: 'Via protein',
    dailyNote: 'Supplied by methionine & cysteine',
    roles: [
      ['Shaping proteins', 'Disulfide bridges lock keratin, insulin and antibodies into shape.'],
      ['Antioxidant defence', 'Glutathione, built with sulfur-rich cysteine, disarms reactive molecules.'],
      ['Joints & vitamins', 'Found in cartilage and in the vitamins thiamine (B1) and biotin.']
    ],
    sources: ['Eggs', 'Meat & fish', 'Garlic & onions', 'Broccoli'],
    fact: 'Burnt hair smells so sharp because keratin is packed with sulfur.',
    low: 'Only with severe protein shortage', high: 'Hydrogen sulfide gas is poisonous',
    where: [['hair', 'Keratin'], ['nails', 'Keratin'], ['skin', 'Keratin'], ['joints', 'Cartilage'], ['liver', 'Glutathione factory']],
    art: 'Sulfur–sulfur bridges cross-link keratin chains. Perms work by breaking and re-forming them.'
  },
  Cl: {
    tier: 'major',
    tagline: 'Makes stomach acid and germ-killing bleach',
    amount: '≈ 95 g', share: '0.15 %', daily: '2,300 mg',
    roles: [
      ['Stomach acid', 'Stomach cells pair chloride with H⁺ to make hydrochloric acid for digestion.'],
      ['Fluid & charge balance', 'The main negative ion outside cells, balancing sodium and water.'],
      ['Immune defence', 'Neutrophils make hypochlorous acid, the active ingredient of bleach, to kill microbes.']
    ],
    sources: ['Table salt', 'Seaweed', 'Olives', 'Tomatoes', 'Celery'],
    fact: 'Stomach acid can reach pH 1, strong enough to corrode metal — a thick mucus layer shields your stomach wall.',
    low: 'Alkalosis, e.g. after heavy vomiting', high: 'Mostly eaten as salt, which raises blood pressure',
    where: [['stomach', 'Hydrochloric acid'], ['blood', 'Plasma electrolyte'], ['immune', 'Neutrophil bleach'], ['cells', 'Fluid balance']],
    art: 'Chloride builds stomach acid, and neutrophils turn it into bleach to destroy bacteria.'
  },
  K: {
    tier: 'major',
    tagline: 'Keeps your heart beating in rhythm',
    amount: '≈ 140 g', share: '0.2 %', daily: '2,600–3,400 mg',
    dailyNote: '2,600 mg women · 3,400 mg men',
    roles: [
      ['Charging cells', 'The main positive ion inside cells; leaking out, it creates the voltage across membranes.'],
      ['Heart rhythm', 'K⁺ flowing out of heart cells resets them for the next beat.'],
      ['Blood pressure', "Potassium-rich diets help blunt sodium's effect on blood pressure."]
    ],
    sources: ['Potatoes', 'Bananas', 'Beans', 'Leafy greens', 'Dried apricots'],
    fact: "You're slightly radioactive: natural potassium-40 in your body decays about 4,000 times every second.",
    low: 'Muscle weakness, irregular heartbeat', high: 'Dangerous heart rhythms (often kidney disease)',
    where: [['heart', 'Resets each beat'], ['muscles', 'Largest store'], ['nerves', 'Repolarisation'], ['kidneys', 'Regulate levels']],
    art: 'The Na⁺/K⁺ pump spends ATP to push 3 sodium ions out and pull 2 potassium ions in.'
  },
  Ca: {
    tier: 'major',
    tagline: "Your skeleton's stone and your muscles' trigger",
    amount: '≈ 1 kg', share: '1.4 %', daily: '1,000 mg',
    dailyNote: '1,200 mg for women over 50',
    roles: [
      ['Bones & teeth', '99% of it is locked in hydroxyapatite crystals that make your skeleton rigid.'],
      ['Muscle contraction', 'A burst of Ca²⁺ lets muscle filaments slide, including every heartbeat.'],
      ['Signals & clotting', 'It triggers neurotransmitter release and is needed for blood to clot.']
    ],
    sources: ['Dairy', 'Kale & greens', 'Sardines', 'Tofu', 'Fortified drinks'],
    fact: 'Your skeleton is constantly rebuilt — in adults it is largely replaced about every 10 years.',
    low: 'Osteoporosis, muscle cramps', high: 'Kidney stones, constipation',
    where: [['bones', 'Stores 99%'], ['teeth', 'Enamel & dentine'], ['heart', 'Drives each beat'], ['muscles', 'Contraction'], ['blood', 'Clotting']],
    art: 'Compact bone is built from rings called osteons; in muscle, calcium switches contraction on.'
  },

  Mn: {
    tier: 'trace',
    tagline: 'Bodyguard of your mitochondria',
    amount: '≈ 12 mg', share: '0.00002 %', daily: '1.8–2.3 mg',
    dailyNote: '1.8 mg women · 2.3 mg men',
    roles: [
      ['Antioxidant', 'Manganese superoxide dismutase defuses radicals born inside mitochondria.'],
      ['Bone & cartilage', 'Needed to build the proteoglycans that cushion joints.'],
      ['Metabolism', 'Helps process amino acids, cholesterol and glucose, and make urea.']
    ],
    sources: ['Whole grains', 'Nuts', 'Tea', 'Leafy greens'],
    fact: 'Tea plants hoard manganese — a few cups of tea can supply much of your daily need.',
    low: 'Very rare', high: 'Manganism (nerve damage), e.g. from welding fumes',
    where: [['cells', 'Mitochondria'], ['bones', 'Cartilage building'], ['liver', 'Urea cycle'], ['pancreas', 'Rich in it'], ['brain', 'Needed, toxic in excess']],
    art: 'Inside mitochondria, a manganese enzyme turns dangerous superoxide radicals into safer molecules.'
  },
  Fe: {
    tier: 'trace',
    tagline: 'Carries oxygen in every red blood cell',
    amount: '≈ 4 g', share: '0.006 %', daily: '8–18 mg',
    dailyNote: '8 mg men · 18 mg women (19–50)',
    roles: [
      ['Oxygen transport', 'Each haemoglobin holds 4 iron atoms, and each one binds an O₂ molecule.'],
      ['Muscle oxygen store', 'Myoglobin keeps oxygen on standby inside muscles.'],
      ['Energy & DNA', 'Iron shuttles electrons in mitochondria and helps build DNA.']
    ],
    sources: ['Red meat', 'Liver', 'Lentils', 'Beans', 'Spinach'],
    fact: 'All your iron would make about one small nail — and you recycle it so well you lose only ~1 mg a day.',
    low: 'Anaemia: tiredness, breathlessness', high: 'Haemochromatosis damages liver and heart',
    where: [['blood', '~2/3 in haemoglobin'], ['liver', 'Stored as ferritin'], ['marrow', 'Builds red cells'], ['muscles', 'Myoglobin']],
    art: 'Iron at the centre of a haem ring grabs O₂ in your lungs and releases it in your tissues.'
  },
  Co: {
    tier: 'trace',
    tagline: 'The metal heart of vitamin B12',
    amount: '≈ 1–3 mg', share: '0.000003 %', daily: '2.4 µg of B12',
    dailyNote: 'Cobalt is only useful inside B12',
    roles: [
      ['Red blood cells', 'B12 is needed to copy DNA so that bone-marrow cells can divide.'],
      ['Nerve insulation', 'Helps maintain the myelin sheath wrapped around nerves.'],
      ['Folate recycling', 'Keeps methionine flowing and homocysteine in check.']
    ],
    sources: ['Shellfish', 'Meat', 'Fish', 'Eggs', 'Fortified foods'],
    fact: 'Only bacteria and archaea can make vitamin B12 — every animal ultimately relies on microbes for it.',
    low: 'B12 deficiency: anaemia and nerve damage', high: 'Excess cobalt metal harms heart and thyroid',
    where: [['marrow', 'Red cell production'], ['nerves', 'Myelin upkeep'], ['liver', 'Stores years of B12'], ['brain', 'Memory & mood']],
    art: 'Vitamin B12 cradles a single cobalt atom, vital for making blood and protecting nerves.'
  },
  Cu: {
    tier: 'trace',
    tagline: 'Weaves your connective tissue and tints your skin',
    amount: '≈ 80 mg', share: '0.0001 %', daily: '900 µg',
    roles: [
      ['Releasing energy', 'Cytochrome c oxidase needs copper to hand electrons on to oxygen.'],
      ['Strong tissues', 'Lysyl oxidase uses it to cross-link collagen and elastin.'],
      ['Iron & pigment', 'Helps load iron onto its transporter and make melanin.']
    ],
    sources: ['Liver', 'Oysters', 'Cashews', 'Dark chocolate', 'Mushrooms'],
    fact: 'Octopuses carry oxygen with copper instead of iron — which is why their blood is blue.',
    low: 'Anaemia, fragile bones and vessels', high: "Liver damage (Wilson's disease)",
    where: [['liver', 'Central store'], ['brain', 'Neurotransmitters'], ['skin', 'Melanin'], ['heart', 'Elastic tissue'], ['blood', 'Ceruloplasmin']],
    art: 'Copper enzymes weld collagen fibres together and help melanocytes make pigment.'
  },
  Zn: {
    tier: 'trace',
    tagline: 'Shapes the proteins that read your genes',
    amount: '≈ 2.3 g', share: '0.003 %', daily: '8–11 mg',
    dailyNote: '8 mg women · 11 mg men',
    roles: [
      ['Gene switches', '"Zinc finger" proteins use it to grip DNA and turn genes on or off.'],
      ['Immunity & healing', 'Immune cells need it to multiply and wounds need it to close.'],
      ['Hundreds of enzymes', 'Including carbonic anhydrase, which helps carry CO₂ to your lungs.']
    ],
    sources: ['Oysters', 'Beef', 'Crab', 'Pumpkin seeds', 'Chickpeas'],
    fact: 'About one in ten of the different proteins your body makes binds zinc.',
    low: 'Weak immunity, slow healing, lost taste', high: 'Nausea; blocks copper absorption',
    where: [['muscles', '~60% of it'], ['bones', '~30%'], ['immune', 'Immune cells'], ['skin', 'Wound healing'], ['eyes', 'Retina']],
    art: 'Zinc-finger proteins wrap the double helix, each finger pinned in shape by a zinc ion.'
  },
  Se: {
    tier: 'trace',
    tagline: 'Shields your cells from oxidative damage',
    amount: '≈ 15 mg', share: '0.00002 %', daily: '55 µg',
    roles: [
      ['Antioxidant enzymes', 'Glutathione peroxidases mop up peroxides before they harm cells.'],
      ['Thyroid activation', 'Deiodinase enzymes use it to turn T4 into active T3.'],
      ['Immunity & fertility', 'Needed for immune responses and healthy sperm.']
    ],
    sources: ['Brazil nuts', 'Fish', 'Meat', 'Eggs'],
    fact: 'It is built into selenocysteine, the "21st amino acid" — and one Brazil nut can cover a day\'s needs.',
    low: 'Heart muscle disease (Keshan disease)', high: 'Hair and nail loss (selenosis)',
    where: [['thyroid', 'Very high levels'], ['muscles', 'Largest store'], ['liver', 'Selenoproteins'], ['immune', 'Defence']],
    art: 'A selenium-powered enzyme turns harmful peroxide into plain water.'
  },
  Mo: {
    tier: 'trace',
    tagline: 'A tiny catalyst for detox chemistry',
    amount: '≈ 5 mg', share: '0.000007 %', daily: '45 µg',
    roles: [
      ['Sulfite detox', 'Sulfite oxidase converts toxic sulfite into harmless sulfate.'],
      ['Purine breakdown', 'Xanthine oxidase turns DNA leftovers into uric acid.'],
      ['Clearing drugs', 'Aldehyde oxidase helps break down some medicines.']
    ],
    sources: ['Lentils', 'Beans', 'Grains', 'Nuts'],
    fact: 'Your body builds its own special molybdenum cofactor; newborns unable to make it suffer severe brain damage.',
    low: 'Extremely rare', high: 'Very high intakes may cause gout-like symptoms',
    where: [['liver', 'Main workshop'], ['kidneys', 'Stores & excretes'], ['gut', 'Absorbed here']],
    art: 'In your liver, a molybdenum enzyme converts sulfite into harmless sulfate.'
  },
  I: {
    tier: 'trace',
    tagline: 'The key ingredient of your thyroid hormones',
    amount: '≈ 20 mg', share: '0.00002 %', daily: '150 µg',
    dailyNote: '220 µg in pregnancy · 290 µg breastfeeding',
    roles: [
      ['Thyroid hormones', 'T4 carries four iodine atoms; removing one activates it to T3.'],
      ['Metabolic thermostat', 'These hormones set how fast you burn energy and keep warm.'],
      ['Brain development', 'Essential for the growing brain, before birth and in childhood.']
    ],
    sources: ['Iodised salt', 'Seaweed', 'Fish', 'Dairy', 'Eggs'],
    fact: 'Most of your iodine is gathered into one butterfly-shaped gland in your neck: the thyroid.',
    low: 'Goitre; top preventable cause of learning disability', high: 'Over- or under-active thyroid',
    where: [['thyroid', '~70–80% of it'], ['brain', 'Development'], ['heart', 'Pace set by hormones'], ['cells', 'Metabolic rate']],
    art: "The thyroid builds hormones around iodine atoms that set the pace of your whole body."
  },

  Li: {
    tier: 'debated',
    tagline: 'A trace of uncertain use; a powerful medicine in doses',
    amount: '≈ 7 mg', share: '0.00001 %', daily: 'Not established',
    roles: [
      ['Mood medicine', 'Prescribed lithium salts stabilise bipolar disorder, at ~100× dietary levels.'],
      ['Possible nutrient', 'Animal studies suggest deficiency affects growth and reproduction.'],
      ['Population clues', 'Higher lithium in tap water is linked to lower suicide rates (observational).']
    ],
    sources: ['Drinking water', 'Grains', 'Vegetables'],
    fact: 'Until 1948, the soft drink 7Up contained lithium citrate.',
    low: 'No proven human deficiency', high: 'Toxic: medical doses need blood monitoring',
    where: [['brain', 'Mood'], ['kidneys', 'Excretes it'], ['thyroid', 'Medicine can affect it']],
    art: "Lithium's role as a nutrient is unproven, but as a medicine it steadies mood in the brain."
  },
  B: {
    tier: 'debated',
    tagline: 'A likely helper for bones and hormones',
    amount: '≈ 18 mg', share: '0.00003 %', daily: 'Not established',
    roles: [
      ['Bone health', 'May help the body hold on to calcium and magnesium.'],
      ['Hormone balance', 'Changes vitamin D, oestrogen and testosterone levels in studies.'],
      ['Healing', 'Being studied for wound healing and inflammation.']
    ],
    sources: ['Fruit', 'Nuts', 'Avocado', 'Raisins', 'Legumes'],
    fact: 'Plants certainly need boron: it cross-links their cell walls.',
    low: 'May reduce bone density', high: 'Nausea, rash, reproductive harm',
    where: [['bones', 'Mineral metabolism'], ['joints', 'Under study'], ['brain', 'Possible effect on cognition']],
    art: 'Boron seems to help the body handle vitamin D, hormones and bone minerals.'
  },
  F: {
    tier: 'debated',
    tagline: 'Armour plating for tooth enamel',
    amount: '≈ 2.6 g', share: '0.004 %', daily: '3–4 mg',
    dailyNote: '3 mg women · 4 mg men',
    roles: [
      ['Tougher enamel', 'Turns hydroxyapatite into fluorapatite, which resists acid attack.'],
      ['Repairing early decay', 'Helps minerals return to enamel after acids strip them.'],
      ['Held in bone', 'Nearly all the fluoride you keep is stored in your skeleton.']
    ],
    sources: ['Fluoridated water', 'Tea', 'Seafood', 'Toothpaste (topical)'],
    fact: 'Fluoride counts as beneficial rather than strictly essential — yet it is a major weapon against tooth decay.',
    low: 'More tooth decay', high: 'Dental or skeletal fluorosis',
    where: [['teeth', 'Enamel'], ['bones', '~99% of body fluoride']],
    art: 'Fluoride slips into enamel crystals, making them far harder for bacterial acid to dissolve.'
  },
  Si: {
    tier: 'debated',
    tagline: 'Likely scaffolding for collagen and bone',
    amount: '≈ 1 g', share: '0.002 %', daily: 'Not established',
    roles: [
      ['Collagen building', 'Animal studies show it helps form collagen and connective tissue.'],
      ['Bone mineralisation', 'Turns up early in newly forming bone.'],
      ['Vessels, skin & nails', 'Concentrated in the aorta, tendons, skin and nails.']
    ],
    sources: ['Whole grains', 'Bananas', 'Green beans', 'Mineral water'],
    fact: "Silicon is the second most common element in Earth's crust, yet you hold only about a gram.",
    low: 'Unclear in humans', high: 'Inhaled silica dust scars lungs (silicosis)',
    where: [['heart', 'Aorta'], ['bones', 'Mineralisation'], ['joints', 'Tendons'], ['skin', 'Collagen'], ['nails', 'Strength'], ['hair', 'Trace']],
    art: 'Silicon is concentrated in elastic connective tissue such as the wall of the aorta.'
  },
  V: {
    tier: 'debated',
    tagline: 'A chemical mimic still under investigation',
    amount: '≈ 0.1 mg', share: '< 0.000001 %', daily: 'Not established',
    roles: [
      ['Phosphate look-alike', 'Vanadate mimics phosphate and can block certain enzymes.'],
      ['Insulin-like effects', 'Drug-level doses lower blood sugar in experiments.'],
      ['Bone (maybe)', 'Some animal work hints at a role in bone growth.']
    ],
    sources: ['Mushrooms', 'Shellfish', 'Black pepper', 'Parsley'],
    fact: 'Some sea squirts concentrate vanadium millions of times above its level in seawater.',
    low: 'No proven human deficiency', high: 'Stomach upset, kidney toxicity',
    where: [['bones', 'Possible role'], ['kidneys', 'Excretion'], ['liver', 'Accumulates']],
    art: 'Vanadate looks so much like phosphate that enzymes can mistake one for the other.'
  },
  Cr: {
    tier: 'debated',
    tagline: "Insulin's debated helper",
    amount: '≈ a few mg', share: '< 0.00002 %', daily: '25–35 µg (US)',
    dailyNote: 'EU experts set no requirement',
    roles: [
      ['Insulin action?', "Proposed to strengthen insulin's signal to take in glucose."],
      ['Macronutrients', 'Long linked to carbohydrate, fat and protein metabolism.'],
      ['The debate', 'In 2014 EU experts found no proof it is essential.']
    ],
    sources: ['Broccoli', 'Whole grains', 'Meat', 'Grape juice'],
    fact: 'Its name comes from Greek chroma, "colour": chromium makes rubies red and emeralds green.',
    low: 'Deficiency is doubtful', high: 'Chromium(VI) is carcinogenic',
    where: [['pancreas', 'Insulin source'], ['muscles', 'Glucose uptake'], ['liver', 'Store'], ['blood', 'Transport']],
    art: "The proposed (and debated) role: chromium boosting insulin's signal to let glucose into cells."
  },
  Ni: {
    tier: 'debated',
    tagline: 'Used by your microbes more than by you',
    amount: '≈ 15 mg', share: '0.00002 %', daily: 'Not established',
    roles: [
      ['Gut microbes', 'Many of your bacteria need nickel for enzymes such as urease.'],
      ['Stomach squatter', 'Helicobacter pylori uses nickel urease to survive stomach acid.'],
      ['Animal studies', 'Deficiency slows growth in some animals; no human nickel enzyme is known.']
    ],
    sources: ['Legumes', 'Nuts', 'Oats', 'Chocolate'],
    fact: 'Nickel is one of the most common causes of contact skin allergy.',
    low: 'No proven human deficiency', high: 'Allergy; toxic at high doses',
    where: [['stomach', 'H. pylori urease'], ['gut', 'Microbiome'], ['kidneys', 'Excretion'], ['skin', 'Contact allergy']],
    art: 'Bacteria use nickel-powered urease to split urea into ammonia, shielding themselves from acid.'
  },
  Br: {
    tier: 'debated',
    tagline: 'Stitches the scaffolding beneath your cells',
    amount: '≈ 260 mg', share: '0.0004 %', daily: 'Not established',
    roles: [
      ['Basement membranes', 'Helps make the sulfur–nitrogen cross-links in collagen IV that hold tissues together.'],
      ['Immune cells', 'Eosinophils make hypobromous acid to attack parasites.'],
      ['Chloride stand-in', 'Otherwise it behaves much like chloride in the body.']
    ],
    sources: ['Seafood', 'Grains', 'Nuts', 'Sea salt'],
    fact: 'Only in 2014 did scientists show that animals cannot build tissues without bromine.',
    low: 'Not documented in people', high: 'Bromism: sleepiness, confusion',
    where: [['kidneys', 'Filter membranes'], ['skin', 'Basement membrane'], ['lungs', 'Air–blood barrier'], ['blood', 'Vessel linings']],
    art: 'Under your skin and vessel linings lies a collagen IV net, stitched with help from bromine.'
  }
};

// Elements the body is not known to use: [tag, note, amount typically present]
HE.notes = {
  He: ['Inert', 'Your body neither uses nor reacts with it. It cools MRI magnets and is mixed into deep-sea diving gas.'],
  Be: ['Toxic', 'Inhaled beryllium dust can cause a chronic, scarring lung disease (berylliosis).'],
  Ne: ['Inert', 'A noble gas with no biological role. You breathe in traces and breathe them straight out.'],
  Al: ['Bystander', "Earth's most common metal, yet life ignores it. Little is absorbed and the kidneys clear most of that.", '≈ 60 mg'],
  Ar: ['Inert', 'About 1% of every breath you take — in, and straight back out.'],
  Sc: ['Bystander', 'No known role; present only in vanishing traces.'],
  Ti: ['Medical use', 'No known role, but so well tolerated that bone grows onto it: the metal of hip and dental implants.'],
  Ga: ['Medical use', 'No essential role. Radioactive gallium helps scanners find tumours and infections.'],
  Ge: ['Bystander', 'No known biological role in people.'],
  As: ['Toxic', 'A notorious poison, though animal studies hint at a tiny need. Arsenic trioxide even treats one leukaemia.', '≈ 7 mg'],
  Kr: ['Inert', 'A noble gas with no biological role.'],
  Rb: ['Mimic', 'Chemically imitates potassium, so your cells soak it up — yet it has no known job.', '≈ 0.7 g'],
  Sr: ['Mimic', 'Imitates calcium and settles in bone. Not essential, though it has been used against osteoporosis.', '≈ 0.3 g'],
  Y: ['Medical use', 'No known role. Tiny radioactive yttrium-90 beads are used to treat liver tumours.'],
  Zr: ['Medical use', 'No known role; zirconia makes tough, tooth-coloured crowns and implants.'],
  Nb: ['Bystander', 'No known role; used in some implant alloys.'],
  Tc: ['Medical use', 'Essentially absent from nature, but technetium-99m is the workhorse tracer of nuclear medicine scans.'],
  Ru: ['Bystander', 'No known role; ruthenium compounds are being studied as cancer drugs.'],
  Rh: ['Bystander', 'No known role. One of the rarest metals on Earth.'],
  Pd: ['Bystander', 'No known role; found in some dental alloys.'],
  Ag: ['Medical use', 'No role in the body, though silver kills microbes and is used in wound dressings.', '≈ 2 mg'],
  Cd: ['Toxic', 'Builds up in kidneys and bone for decades. Tobacco smoke is a major source.', '≈ 50 mg'],
  In: ['Medical use', 'No known role. Indium-111 labels white blood cells to track infection in scans.'],
  Sn: ['Bystander', 'Some rat studies suggested a role, but none has been established.', '≈ 20 mg'],
  Sb: ['Toxic', 'Toxic, yet antimony drugs still treat the parasitic disease leishmaniasis.', '≈ 2 mg'],
  Te: ['Bystander', 'Not needed. If you absorb some, your breath smells strongly of garlic.'],
  Xe: ['Inert', 'Inert, yet breathing xenon works as a general anaesthetic.'],
  Cs: ['Mimic', 'Imitates potassium but does nothing useful. Radioactive caesium-137 is a fallout hazard.', '≈ 6 mg'],
  Ba: ['Medical use', 'Insoluble barium sulfate is swallowed to light up your gut on X-rays; soluble barium is toxic.', '≈ 22 mg'],
  La: ['Medical use', 'No human role. Lanthanum carbonate binds excess phosphate in kidney disease.'],
  Ce: ['Bystander', 'No human role, though some bacteria build it into enzymes.'],
  Pr: ['Bystander', 'No known human role. Some microbes can use it in place of cerium.'],
  Nd: ['Bystander', 'No known human role; famous for super-strong magnets.'],
  Pm: ['Radioactive', 'Radioactive and almost nonexistent in nature.'],
  Sm: ['Medical use', 'No role. Radioactive samarium-153 eases pain from cancer in bone.'],
  Eu: ['Bystander', 'No role; makes banknote security inks glow red under UV light.'],
  Gd: ['Medical use', 'No role. Gadolinium agents sharpen MRI images; small amounts can linger in tissue.'],
  Tb: ['Bystander', 'No known biological role.'],
  Dy: ['Bystander', 'No known biological role.'],
  Ho: ['Medical use', 'No role; holmium lasers shatter kidney stones.'],
  Er: ['Medical use', 'No role; erbium lasers resurface skin.'],
  Tm: ['Bystander', 'No known biological role.'],
  Yb: ['Bystander', 'No known biological role.'],
  Lu: ['Medical use', 'No role. Radioactive lutetium-177 therapy targets neuroendocrine and prostate cancers.'],
  Hf: ['Bystander', 'No known biological role.'],
  Ta: ['Medical use', 'No role; so inert that it is used in surgical implants.'],
  W: ['Bystander', 'Not used by humans, but it is the heaviest element some microbes need.'],
  Re: ['Bystander', 'No known role; extremely rare.'],
  Os: ['Toxic', 'No role. Osmium tetroxide stains fats for electron microscopes but is very toxic.'],
  Ir: ['Medical use', 'No role. Iridium-192 delivers internal radiotherapy (brachytherapy).'],
  Pt: ['Medical use', 'Not used naturally, but cisplatin and related platinum drugs are cornerstones of chemotherapy.'],
  Au: ['Bystander', 'No role. Gold compounds were long used to treat rheumatoid arthritis.', '≈ 0.2 mg'],
  Hg: ['Toxic', 'Toxic to the brain and kidneys. Methylmercury builds up in large predatory fish.', '≈ 6 mg'],
  Tl: ['Toxic', 'Highly poisonous: it sneaks in by masquerading as potassium.'],
  Pb: ['Toxic', 'No safe level. It impersonates calcium, settles in bone and harms developing brains.', '≈ 120 mg'],
  Bi: ['Medical use', 'No role; bismuth subsalicylate soothes upset stomachs.'],
  Po: ['Radioactive', 'Intensely radioactive and deadly even in microscopic amounts.'],
  At: ['Radioactive', 'One of the rarest elements on Earth; studied for targeted cancer therapy.'],
  Rn: ['Radioactive', 'A radioactive gas — after smoking, a leading cause of lung cancer.'],
  Fr: ['Radioactive', 'So unstable that it lasts only minutes.'],
  Ra: ['Radioactive', 'Seeks bone like calcium; radium-223 is now used against bone metastases.'],
  Ac: ['Radioactive', 'Radioactive; actinium-225 is being studied to destroy cancer cells.'],
  Th: ['Radioactive', 'Weakly radioactive, with no role.', '≈ 0.1 mg'],
  Pa: ['Radioactive', 'Radioactive and toxic, with no role.'],
  U: ['Radioactive', 'A toxic heavy metal that harms the kidneys; you carry a trace from food and water.', '≈ 0.1 mg'],
  Np: ['Radioactive', 'Radioactive, made mostly in reactors; no role.'],
  Pu: ['Radioactive', 'Radioactive and dangerous; no role.'],
  Am: ['Synthetic', 'Man-made and radioactive — it may be in your smoke detector, but should not be in you.'],
  Cm: ['Synthetic', 'Man-made and radioactive; named after Marie and Pierre Curie.'],
  Bk: ['Synthetic', 'Man-made and radioactive; named after Berkeley, California.'],
  Cf: ['Synthetic', 'Man-made; californium-252 is a neutron source with some medical uses.'],
  Es: ['Synthetic', 'Man-made, named after Albert Einstein. Only tiny amounts exist.'],
  Fm: ['Synthetic', 'Man-made and short-lived; first found in the debris of a hydrogen bomb test.'],
  Md: ['Synthetic', 'Man-made, named after Dmitri Mendeleev, father of this table.'],
  No: ['Synthetic', 'Man-made and fleeting; named after Alfred Nobel.'],
  Lr: ['Synthetic', 'Man-made and fleeting; named after Ernest Lawrence.'],
  Rf: ['Synthetic', 'A superheavy element made atom by atom; named after Ernest Rutherford.'],
  Db: ['Synthetic', 'Named after Dubna, Russia. Made only in particle accelerators.'],
  Sg: ['Synthetic', 'Named after Glenn Seaborg. Exists for only minutes at most.'],
  Bh: ['Synthetic', 'Named after Niels Bohr. Only a few atoms have ever been made.'],
  Hs: ['Synthetic', 'Named after the German state of Hesse. Vanishes within seconds.'],
  Mt: ['Synthetic', 'Named after physicist Lise Meitner. Decays within seconds.'],
  Ds: ['Synthetic', 'Named after Darmstadt, where it was first made.'],
  Rg: ['Synthetic', 'Named after Wilhelm Röntgen, who discovered X-rays.'],
  Cn: ['Synthetic', 'Named after Copernicus. Only a handful of atoms have been made.'],
  Nh: ['Synthetic', 'Named after Japan (Nihon), where it was discovered.'],
  Fl: ['Synthetic', 'Named after the Flerov Laboratory in Dubna.'],
  Mc: ['Synthetic', 'Named after the Moscow region. Decays in under a second.'],
  Lv: ['Synthetic', 'Named after Lawrence Livermore National Laboratory.'],
  Ts: ['Synthetic', 'Named after Tennessee. Only a few atoms have ever existed.'],
  Og: ['Synthetic', 'The heaviest element yet, named after Yuri Oganessian. It lasts under a millisecond.']
};

HE.tierOf = (sym) => (HE.content[sym] ? HE.content[sym].tier : 'none');
