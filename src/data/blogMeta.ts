import type { FaqList } from './faqs'

// Blog post metadata (titles, dates, images, FAQs, sources). Kept free of JSX
// so src/seo.ts can build titles, sitemap entries and JSON-LD from it. The
// article bodies live in src/data/blogContent.tsx and load only on blog pages.
//
// Publishing rule (Novatore SEO Playbook, rules 7 and 9): a named Golf Nets
// Unlimited expert fact-checks and approves each post before it is deployed.

export const blogSlugs = [
  'golf-ball-netting-cost',
  'golf-ball-damage-to-house-who-pays',
  'hoa-approval-golf-netting',
  'golf-net-repair-or-replacement',
  'protect-windows-patio-from-golf-balls',
  'driving-range-netting-guide',
  'how-tall-should-golf-ball-netting-be',
  'golf-netting-color-and-appearance',
  'golf-netting-permit-hoa-city-rules',
  'how-long-does-golf-barrier-netting-last',
  'protect-pool-lanai-from-golf-balls',
  'golf-course-driving-range-netting-installation-cost',
] as const

export type BlogSlug = (typeof blogSlugs)[number]

export interface BlogMeta {
  slug: BlogSlug
  title: string
  metaTitle: string
  description: string
  keywords: string
  category: string
  published: string
  updated?: string
  readMinutes: number
  image: { src: string; alt: string; width: number; height: number }
  excerpt: string
  takeaways: string[]
  faqs: FaqList
  sources: { label: string; url: string }[]
  /** Optional post-specific call to action. Falls back to the default free-estimate CTA. */
  cta?: { subtext: string; primaryLabel: string }
}

export const blogMeta: Record<BlogSlug, BlogMeta> = {
  'golf-ball-netting-cost': {
    slug: 'golf-ball-netting-cost',
    title: 'How Much Does Golf Ball Netting Cost for a Home?',
    metaTitle: 'Golf Ball Netting Cost for Homes | Golf Nets Unlimited',
    description: 'What golf ball netting costs for a home on a golf course, what drives the price, and how to get an accurate quote. Most full systems run $5,000 to $8,000.',
    keywords: 'golf ball netting cost, golf net cost for home, residential golf netting price, how much is golf netting',
    category: 'Cost & Planning',
    published: '2026-10-01',
    updated: '2026-11-02',
    readMinutes: 6,
    image: { src: '/images/optimized/gallery-08-760.jpg', alt: 'Black golf ball netting on steel poles beside a desert-landscaped home', width: 760, height: 570 },
    excerpt: 'A full residential golf net with its steel structure usually costs $5,000 to $8,000. Panels and netting-only orders cost less. Here is what changes the price.',
    takeaways: [
      'Most residential projects with netting and a steel structure run $5,000 to $8,000.',
      'Smaller jobs, such as window or patio panels or netting only, can cost a few hundred dollars.',
      'Height, length, terrain, pole finish and HOA rules drive the price more than anything else.',
      'A free site visit is the only way to get a firm number for your lot.',
    ],
    faqs: [
      ['Is there a cheaper option than a full golf net?', 'Yes. Net infill panels for a few windows or a patio, or buying the netting only and having your own contractor build the structure, both cost less than a full system.'],
      ['Do you charge for an estimate?', 'No. Golf Nets Unlimited gives no-cost estimates by phone or at your home.'],
      ['How is payment handled?', 'A 50% deposit is due when you place the order and the balance is due when the installation is complete.'],
    ],
    sources: [
      { label: 'Nets Unlimited Inc. on Houzz: Residential golf netting, Mesa, AZ (project cost note)', url: 'https://www.houzz.com/hznb/projects/residential-golf-netting-mesa-az-pj-vj~6403288' },
    ],
  },
  'golf-ball-damage-to-house-who-pays': {
    slug: 'golf-ball-damage-to-house-who-pays',
    title: 'Golf Ball Damage to Your House: Who Pays, and How to Stop It',
    metaTitle: 'Golf Ball Damage to Homes: Who Pays? | Golf Nets Unlimited',
    description: 'Who pays when a golf ball breaks your window? What insurers and lawyers say about golfer, course and homeowner liability, and how to stop the damage.',
    keywords: 'golf ball damage to house who pays, golf ball broke window who is liable, golf course home damage, golf ball damage insurance',
    category: 'Homeowners',
    published: '2026-10-06',
    updated: '2026-10-21',
    readMinutes: 7,
    image: { src: '/images/optimized/gallery-09-760.jpg', alt: 'Home behind golf ball netting along a fairway and bunkers', width: 760, height: 570 },
    excerpt: 'There is no single answer. It can be the golfer, the course or your own policy, and living on a course can count against you. Prevention is the reliable fix.',
    takeaways: [
      'There is no single rule: the golfer, the course or your own homeowners policy may end up paying.',
      'Golfers are generally expected to use ordinary care, but assumption of risk is a common defense when you chose a home on a course.',
      'Check your HOA covenants and any course easement: they can limit who is responsible.',
      'Repeated hits rarely get paid every time. A net or panels stop the damage at the source.',
    ],
    faqs: [
      ['Does homeowners insurance cover golf ball damage?', 'Often, yes, but check your own policy and deductible. Insurance professionals note that liability coverage on the golfer\'s homeowners policy may also respond if the golfer is legally liable.'],
      ['Is the golf course responsible for balls hitting my house?', 'Sometimes. A Florida attorney notes a course may be liable if its design is shown to be flawed and unsafe, but the course can argue the homeowner was on notice and assumed the risk.'],
      ['Is this legal advice?', 'No. Liability depends on your state, your HOA documents and the facts. Speak to your insurer or a local attorney about a specific claim.'],
    ],
    sources: [
      { label: 'IA Magazine (Big "I"): Personal liability for hitting a golf ball through someone\'s window, Sept 23, 2022', url: 'https://www.iamagazine.com/?p=6702' },
      { label: 'Florida Condo & HOA Law Blog: Golf balls and windows in Florida HOAs, David G. Muller, May 22, 2017', url: 'https://www.floridacondohoalawblog.com/2017/05/22/golf-balls-and-windows-in-florida-hoas/' },
      { label: 'WOWT / InvestigateTV: Rogue golf balls cause thousands in damage to homes near courses, Jan 5, 2026', url: 'https://www.wowt.com/2026/01/05/rogue-golf-balls-cause-thousands-damage-homes-near-courses/' },
    ],
  },
  'hoa-approval-golf-netting': {
    slug: 'hoa-approval-golf-netting',
    title: 'How to Get HOA Approval for Golf Netting',
    metaTitle: 'HOA Approval for Golf Netting: A Guide | Golf Nets Unlimited',
    description: 'A step-by-step guide to getting your HOA to approve golf netting: what to read first, what to submit, how to match colors, and what to do if there are no rules.',
    keywords: 'HOA approval golf netting, HOA golf net rules, golf netting architectural review, golf net HOA guidelines',
    category: 'HOA',
    published: '2026-10-13',
    updated: '2026-11-12',
    readMinutes: 6,
    image: { src: '/images/optimized/gallery-05-760.jpg', alt: 'View through beige-pole golf netting from a backyard putting green to the course', width: 760, height: 570 },
    excerpt: 'Read your CC&Rs, submit drawings, materials and color samples to the architectural committee, and wait for written approval. Here is how to make it quick.',
    takeaways: [
      'Read the CC&Rs and architectural guidelines before you plan anything.',
      'Submit drawings, material specs and color samples to the architectural committee or board.',
      'Never build first: an HOA can require removal of unapproved structures.',
      'No guidelines yet? A community standard makes later approvals fast for everyone.',
    ],
    faqs: [
      ['How long does HOA approval take?', 'It varies with the project and the association. Simple changes can move quickly, while structures can take longer, so ask your HOA for its review timeline before you schedule work.'],
      ['Can Golf Nets Unlimited deal with my HOA for me?', 'We provide the documentation, drawings and samples your HOA asks for, and stay with you through the approval process. You submit the request as the homeowner.'],
      ['What if my HOA says no to a full net?', 'Ask what it would allow. Net infill panels for windows or a patio, or a shorter or color-matched structure, are often acceptable alternatives.'],
    ],
    sources: [
      { label: 'FirstService Residential: Architectural modifications, what are my HOA backyard rules?, Feb 12, 2024', url: 'https://www.fsresidential.com/Corporate/News-and-Articles/articles/What-are-my-HOA-backyard-rules' },
    ],
  },
  'golf-net-repair-or-replacement': {
    slug: 'golf-net-repair-or-replacement',
    title: 'Golf Net Repair or Replacement: How to Decide',
    metaTitle: 'Golf Net Repair vs Replacement | Golf Nets Unlimited',
    description: 'How to tell whether your golf net needs a repair, a new net on the old poles, or a new structure. A simple inspection checklist for homeowners and courses.',
    keywords: 'golf net repair, golf net replacement, replace golf netting, golf netting repair, golf net poles',
    category: 'Repair & Maintenance',
    published: '2026-10-20',
    updated: '2026-11-04',
    readMinutes: 5,
    image: { src: '/images/optimized/gallery-04-760.jpg', alt: 'Tall golf netting poles and cables along a course with homes beyond', width: 760, height: 570 },
    excerpt: 'Small holes get repaired, a worn net on sound poles gets replaced, and a failing structure gets rebuilt. Here is how to check which one you need.',
    takeaways: [
      'If the poles are sound, you usually only need a new net, not a new structure.',
      'Small holes and loose borders can be repaired; widespread wear or UV damage means a new net.',
      'Check poles for lean, rust and footing, and check the net border where it attaches.',
      'Trimming plants away from the net prevents most damage.',
    ],
    faqs: [
      ['How often should I check my golf net?', 'Look it over after storms and high winds, and give it a closer check once a year. A Canadian netting supplier recommends a check every spring.'],
      ['Can you put a new net on my existing poles?', 'Yes, as long as the existing structure is still sound. We make the new net to fit your poles.'],
      ['Does the netting have a warranty?', 'Netting from Golf Nets Unlimited carries a 10-year pro-rated warranty against UV degradation, and new structures carry a 1-year warranty on material and workmanship.'],
    ],
    sources: [
      { label: 'Sport Systems: Golf swings are almost in season (netting barrier checks), Feb 12, 2014', url: 'https://blog.sportsystemscanada.com/blog/golf-swings-are-almost-in-season' },
    ],
  },
  'protect-windows-patio-from-golf-balls': {
    slug: 'protect-windows-patio-from-golf-balls',
    title: 'How to Protect Windows, Patios, and Pools From Golf Balls',
    metaTitle: 'Protect Windows From Golf Balls | Golf Nets Unlimited',
    description: 'How to protect windows from golf balls: net panels, patio protection and full nets, when each one is enough, and what to do right after a hit. Free quotes.',
    keywords: 'protect windows from golf balls, golf ball proof patio, golf ball window protection, golf ball netting for patio',
    category: 'Homeowners',
    published: '2026-10-27',
    updated: '2026-11-26',
    readMinutes: 7,
    image: { src: '/images/optimized/patio-infill-760.jpg', alt: 'Golf ball netting panels fitted into the archways of a covered patio, with desert landscaping visible through the net', width: 760, height: 505 },
    excerpt: 'Net panels, a patio enclosure or a full net: which one protects your windows, patio and pool, when panels are enough, and what to do after a hit.',
    takeaways: [
      'Where balls land depends on how your home sits relative to the tee and the fairway, including the slice and hook zone.',
      'Net infill panels protect the windows and patio areas they cover. A full net protects the whole yard.',
      'Panels are usually enough when only a few spots are hit. Choose a full net when balls land across the yard or hit the roof.',
      'A site visit shows where balls actually land, so you protect the right places.',
    ],
    faqs: [
      ['Can I protect just my windows from golf balls?', 'Yes. Net infill panels can protect specific windows and patio areas without adding a full pole structure to your yard. If balls land across the whole yard, or hit the roof and upper windows, a full net is the better answer.'],
      ['Will golf ball netting spoil the view from my patio?', 'No. Our netting is made to be looked through, much like a window screen, so you keep the view and the light.'],
      ['What should I do first if a golf ball breaks my window?', 'Check that nobody is hurt, make the area safe, photograph the damage and keep the ball. Then read our guide on who pays for golf ball damage before you file a claim.'],
      ['How much does window and patio protection cost?', 'Panels and netting-only orders can start at a few hundred dollars. A full system with a steel structure usually runs $5,000 to $8,000. A free site visit gives you a firm number for your home.'],
    ],
    sources: [
      { label: 'Hunker: Window protection ideas for homes bordering golf courses, Shelley Frost, updated Sept 9, 2021', url: 'https://www.hunker.com/12334748/window-protection-ideas-for-homes-bordering-golf-courses' },
    ],
    cta: { subtext: 'Want a plan for your windows, patio or pool area? Call (480) 515-1300 for a free estimate.', primaryLabel: 'Get a quote for window and patio protection' },
  },
  'driving-range-netting-guide': {
    slug: 'driving-range-netting-guide',
    title: 'Driving Range Netting: Specs, Costs, and What Golf Course Owners Should Know',
    metaTitle: 'Driving Range Netting Guide | Golf Nets Unlimited',
    description: 'A guide to driving range netting for course owners: sides, ends and boundaries, height and poles, netting material, cost drivers, lead time and inspections.',
    keywords: 'driving range netting, golf driving range net, driving range barrier netting cost, golf course netting, driving range safety net',
    category: 'Golf Courses',
    published: '2026-11-05',
    updated: '2026-11-20',
    readMinutes: 8,
    image: { src: '/images/optimized/gallery-03-760.jpg', alt: 'Tall golf course netting on galvanized steel poles beside a fairway', width: 760, height: 570 },
    excerpt: 'What a driving range net needs on its sides, ends and boundaries, how height, poles and netting are chosen, what drives the cost, and how to inspect it.',
    takeaways: [
      'A range needs different protection on its sides, its end and along its boundary with neighbors and roads.',
      'Height and pole type, wood or steel, are chosen for your site rather than from a standard size.',
      'Range nets are 100% knotless polyester, chosen for UV and weather resistance.',
      'Cost depends on length, height, poles and site, so it is quoted after a visit. Fabrication is custom, so ask about lead time early.',
    ],
    faqs: [
      ['What netting do you use for driving ranges?', 'Driving range nets are 100% knotless polyester, which we consider the best UV and weather resistant netting available.'],
      ['Do you install the whole range system?', 'Yes. We come on site and install everything from the posts to the nets.'],
      ['How much does a driving range net cost?', 'There is no standard price, because length, height, pole type and site conditions change every project. We quote after discussing your range and, where needed, visiting the site.'],
      ['Can you replace a net on my existing range poles?', 'Yes, as long as the existing structure is still sound. We make the replacement net to fit your poles.'],
    ],
    sources: [
      { label: 'Sport Systems: Golf swings are almost in season (netting barrier checks), Feb 12, 2014', url: 'https://blog.sportsystemscanada.com/blog/golf-swings-are-almost-in-season' },
      { label: 'Florida Condo & HOA Law Blog: Golf balls and windows in Florida HOAs, David G. Muller, May 22, 2017', url: 'https://www.floridacondohoalawblog.com/2017/05/22/golf-balls-and-windows-in-florida-hoas/' },
      { label: 'WOWT / InvestigateTV: Rogue golf balls cause thousands in damage to homes near courses, Jan 5, 2026', url: 'https://www.wowt.com/2026/01/05/rogue-golf-balls-cause-thousands-damage-homes-near-courses/' },
    ],
    cta: { subtext: 'Planning a new range net or replacing an old one? Call (480) 515-1300 to talk it through.', primaryLabel: 'Talk to us about your range' },
  },
  'how-tall-should-golf-ball-netting-be': {
    slug: 'how-tall-should-golf-ball-netting-be',
    title: 'How Tall Should a Golf Ball Net Be? Height and Pole Spacing for Homes on a Course',
    metaTitle: 'Golf Ball Netting Height for Homes | Golf Nets Unlimited',
    description: 'Golf ball netting height for homes on a course: what sets it, examples for patios, side yards and back boundaries, and how poles and wind affect spacing.',
    keywords: 'golf ball netting height, how high should a golf net be, golf net pole spacing, golf course netting for homes, how tall does a golf net need to be',
    category: 'Cost & Planning',
    published: '2026-11-17',
    updated: '2026-12-17',
    readMinutes: 7,
    image: { src: '/images/optimized/gallery-06-760.jpg', alt: 'Tall steel poles with a cable along the top supporting golf ball netting beside buildings', width: 760, height: 570 },
    excerpt: 'No single height fits every lot. Learn how ball flight, tee distance, terrain and HOA limits set the height of a residential golf net, and why poles matter.',
    takeaways: [
      'Golf ball netting height depends on your terrain, how close you are to the tee, your home and what your HOA allows.',
      'The net has to reach the height where balls actually pass your property, so ball flight and angle matter.',
      'Taller nets need larger posts, which raises cost and can affect HOA approval and appearance.',
      'A site visit is the reliable way to set height, pole spacing and layout for your lot.',
    ],
    faqs: [
      ['How tall does a golf net need to be to stop balls?', 'It depends on your site. Heights vary with the terrain, your distance from the tee, the layout of your home and what your HOA allows, so we set the height during a site visit.'],
      ['Does a taller net cost more?', 'Yes. The post size goes up with the height of the structure, and a taller structure usually means more material and more work.'],
      ['Can my HOA limit the height of my golf net?', 'It can. Many associations set height limits in their guidelines, so read your CC&Rs first, then see our guide to HOA approval for golf netting.'],
      ['Can you design a net to fit within my HOA height limit?', 'We can plan the structure around your HOA rules and provide drawings for the review. If a full height is not allowed, net panels on windows and patios are often an alternative.'],
    ],
    sources: [],
    cta: { subtext: 'Not sure how tall your net should be? A site specialist can assess your lot. Call (480) 515-1300.', primaryLabel: 'Request a free site assessment' },
  },
  'golf-netting-color-and-appearance': {
    slug: 'golf-netting-color-and-appearance',
    title: 'Will a Golf Net Ruin Your View? Colors and Designs That Blend In',
    metaTitle: 'Golf Netting Color and Appearance | Golf Nets Unlimited',
    description: 'Golf netting color and appearance: how visible a net is, how black, green, beige and white compare, and what to show your HOA committee to win approval.',
    keywords: 'golf netting color, black golf netting, golf netting that blends in, golf net for HOA, aesthetic golf ball netting',
    category: 'HOA',
    published: '2026-12-08',
    updated: '2026-12-23',
    readMinutes: 6,
    image: { src: '/images/optimized/residential-net-760.jpg', alt: 'Black golf netting on black poles beside a desert-landscaped home, with the mountains visible through the net', width: 760, height: 570 },
    excerpt: 'Worried a golf net will spoil your view? See how color, background, poles and mesh change what you notice, and what to show an HOA committee.',
    takeaways: [
      'How visible a net looks depends on its color, the distance and the background behind it.',
      'Black, beige, white and green are the most common net colors. Other colors are available on request.',
      'Black is the most common pole color, and poles can be powder coated or painted to match your home or HOA colors.',
      'Samples, drawings and photos of finished projects make an HOA committee decision easier.',
    ],
    faqs: [
      ['What color golf netting is least noticeable?', 'It depends on what is behind the net. Black, beige, white and green are our most common colors, and holding a sample up at your own boundary is the best test. No net is completely invisible.'],
      ['Can the poles match my house or my HOA colors?', 'Yes. Black is the most common color for our steel poles, and they can be powder coated in an array of colors or painted to match HOA requirements or your home color.'],
      ['Will I still be able to see through the net?', 'Yes. Our nets are built to be looked through, much like a window screen.'],
      ['Can I see samples before I order?', 'Yes. We provide samples of the netting and pole colors, along with the drawings an HOA review needs.'],
    ],
    sources: [
      { label: 'FirstService Residential: Architectural modifications, what are my HOA backyard rules?, Feb 12, 2024', url: 'https://www.fsresidential.com/Corporate/News-and-Articles/articles/What-are-my-HOA-backyard-rules' },
    ],
    cta: { subtext: 'Want to see colors against your own view? Call (480) 515-1300 and we will arrange samples.', primaryLabel: 'Request color samples' },
  },
  'golf-netting-permit-hoa-city-rules': {
    slug: 'golf-netting-permit-hoa-city-rules',
    title: 'Do You Need a Permit for Golf Ball Netting? City Rules, HOA Rules, and Height Limits',
    metaTitle: 'Golf Netting Permit and HOA Rules | Golf Nets Unlimited',
    description: 'Do you need a golf netting permit? How city zoning, building codes and HOA rules affect backyard golf nets, height limits and what to check before you buy.',
    keywords: 'golf netting permit, golf ball netting rules homeowner, backyard golf net permit, golf net height limit, golf netting zoning',
    category: 'HOA',
    published: '2026-12-29',
    readMinutes: 6,
    image: { src: '/images/optimized/gallery-07-760.jpg', alt: 'Black golf ball netting on steel poles beside a two-story home', width: 760, height: 428 },
    excerpt: 'City rules and HOA rules are two separate approvals. Here is what to ask, what to submit and why to settle the height before any pole goes in.',
    takeaways: [
      'Permit rules depend on your city or county, so ask your building or planning department.',
      'HOA approval and a city or county permit are separate. One does not replace the other.',
      'Ask how a golf net is classified, how tall it may be and how far from the property line it must sit.',
      'Settle the height and get written approval before any pole goes into the ground.',
    ],
    faqs: [
      ['Can I put up a golf net in my backyard?', 'Often you can, but it depends on your city or county rules, your HOA documents and any easements on your lot. Check all three before you order.'],
      ['Can an HOA make me remove a golf net?', 'It can happen. An HOA may enforce penalties or require removal of a structure that was built without approval, so get written approval first.'],
      ['What is the height limit for golf net poles?', 'There is no single limit. It depends on local zoning and on your HOA guidelines. Ask both for the maximum height on the side of your lot where the net will go.'],
      ['Is this legal advice?', 'No. This is general information. Confirm the rules with your city or county and your HOA, and speak to a local attorney about a dispute.'],
    ],
    sources: [
      { label: 'Mohave County, Arizona: Work exempt from a building permit', url: 'https://mohave.gov/departments/development-services/building-division/work-exempt-from-a-building-permit' },
      { label: 'FirstService Residential: Architectural modifications, what are my HOA backyard rules?, Feb 12, 2024', url: 'https://www.fsresidential.com/Corporate/News-and-Articles/articles/What-are-my-HOA-backyard-rules' },
      { label: 'Cotzen Law: Judge rules that homeowner must remove netting that protects home from golf balls, Feb 24, 2020', url: 'https://www.cotzenlaw.com/judge-rules-that-homeowner-must-remove-netting-that-protects-home-from-golf-balls/' },
    ],
    cta: { subtext: 'Need drawings for your HOA or city submission? Call (480) 515-1300.', primaryLabel: 'Ask us for submission drawings' },
  },
  'how-long-does-golf-barrier-netting-last': {
    slug: 'how-long-does-golf-barrier-netting-last',
    title: 'How Long Does Golf Barrier Netting Last? UV, Wind, and Heat in Arizona',
    metaTitle: 'How Long Does Golf Netting Last? | Golf Nets Unlimited',
    description: 'How long does golf netting last in Arizona? See how UV, heat, wind and ball impact wear a barrier net, the warning signs and what a warranty really covers.',
    keywords: 'how long does golf netting last, golf net lifespan, golf barrier net lifespan, golf netting UV damage, golf net replacement, golf net maintenance',
    category: 'Repair & Maintenance',
    published: '2026-12-22',
    readMinutes: 6,
    image: { src: '/images/optimized/gallery-01-760.jpg', alt: 'Green golf barrier netting on steel poles running along a fairway in full sun', width: 760, height: 570 },
    excerpt: 'Sun, heat, wind and ball impact all wear a net down. Learn what to check, the signs of failure and the warranty questions worth asking.',
    takeaways: [
      'No single lifespan fits every net. Material, sun, wind, ball traffic and care all matter.',
      'Our netting carries a 10-year pro-rated warranty against UV degradation.',
      'Fading, brittle twine, sagging and scattered tears are signs to have the net inspected.',
      'If the poles are sound, a worn net can usually be replaced without a new structure.',
    ],
    faqs: [
      ['How often should golf barrier netting be replaced?', 'Replace it when its condition calls for it, not on a fixed date. Widespread fading, brittleness or tears are the main signs.'],
      ['Does golf netting fade in the sun?', 'It can. UV light slowly weakens and fades synthetic fibers. UV stabilization slows the damage but does not stop it.'],
      ['What are the signs a golf net needs replacing?', 'Faded or brittle netting, tears in many places, sagging and balls getting through areas the net used to protect.'],
      ['What does the netting warranty cover?', 'Netting from Golf Nets Unlimited carries a 10-year pro-rated warranty against UV degradation. New structures carry a separate 1-year warranty on material and workmanship.'],
    ],
    sources: [
      { label: 'Sport Systems: Golf swings are almost in season (netting barrier checks), Feb 12, 2014', url: 'https://blog.sportsystemscanada.com/blog/golf-swings-are-almost-in-season' },
    ],
    cta: { subtext: 'Is your net faded or torn? Call (480) 515-1300 to ask about an inspection or repair.', primaryLabel: 'Request an inspection or repair quote' },
  },
  'protect-pool-lanai-from-golf-balls': {
    slug: 'protect-pool-lanai-from-golf-balls',
    title: 'How to Protect a Pool, Lanai, or Outdoor Kitchen From Golf Balls',
    metaTitle: 'Protect a Pool From Golf Balls | Golf Nets Unlimited',
    description: 'Learn how to protect a pool from golf balls, plus your lanai or outdoor kitchen: barrier nets, patio panels and why a pool screen alone may not be enough.',
    keywords: 'protect pool from golf balls, golf ball protection for pool, pool cage golf ball protection, lanai golf ball netting, protect outdoor kitchen from golf balls',
    category: 'Homeowners',
    published: '2026-12-15',
    readMinutes: 6,
    image: { src: '/images/optimized/residential-system-760.jpg', alt: 'Golf ball barrier netting on black poles behind a backyard swimming pool', width: 760, height: 570 },
    excerpt: 'Pool screens and fences often fall short. Compare barrier nets, patio panels and other options for pools, lanais and outdoor kitchens.',
    takeaways: [
      'A barrier net on the course side stops balls before they reach the pool.',
      'Net infill panels suit covered patios and lanais, but protect only the openings they cover.',
      'Do not rely on insect screen or a privacy fence to stop golf balls.',
      'Keep netting away from grills and fire pits, and never let it weaken a required pool barrier.',
    ],
    faqs: [
      ['Will a pool screen stop golf balls?', 'It may slow or catch some, but it cannot be counted on. A fast-moving ball can stretch, tear or dislodge ordinary screen.'],
      ['What netting works best for a backyard pool?', 'For an open pool facing the course, a barrier net on poles covers the widest area. The height and length are set by where balls actually fly on your lot.'],
      ['Can you put golf ball netting over a patio?', 'Netting can be used overhead on some small areas, but it needs supports and collects debris. For covered patios, net infill panels in the open sides are often simpler.'],
      ['Do I need approval for a net near my pool?', 'Usually you need HOA approval, and you may need a city or county permit. Ask both, and ask how required pool barrier rules apply.'],
    ],
    sources: [
      { label: 'Best Rescreen Company: What is the best pool cage screen for golf course homes in Florida?, Nov 4, 2026', url: 'https://bestrescreenco.com/info/2026/11/04/what-is-the-best-pool-cage-screen-for-golf-course-homes-in-florida/' },
    ],
    cta: { subtext: 'Want to keep golf balls out of your pool area? Call (480) 515-1300 for a free estimate.', primaryLabel: 'Get a quote for pool and patio protection' },
  },
  'golf-course-driving-range-netting-installation-cost': {
    slug: 'golf-course-driving-range-netting-installation-cost',
    title: 'Golf Course and Driving Range Netting: What Installation Really Costs',
    metaTitle: 'Golf Barrier Netting Installation Cost | Golf Nets Unlimited',
    description: 'What shapes golf barrier netting installation cost for courses and ranges: height, length, poles, footings, soil, wind, permits and how to compare bids.',
    keywords: 'golf barrier netting installation cost, driving range netting cost, golf course netting cost, steel pole vs wood pole golf netting, golf netting replacement cost',
    category: 'Golf Courses',
    published: '2026-12-01',
    readMinutes: 7,
    image: { src: '/images/optimized/driving-range-banner-760.jpg', alt: 'Tall black golf barrier netting on steel poles across a practice area', width: 760, height: 505 },
    excerpt: 'Height, length, poles, footings and soil set the price of course netting. Learn how to budget a project and compare contractor bids fairly.',
    takeaways: [
      'Height, length, poles, footings, soil and wind loads are the main cost drivers.',
      'Re-netting sound poles can cost much less than a new installation.',
      'Budget for engineering, permits and fabrication lead time from the start.',
      'Compare bids line by line, because a lower total may include less.',
    ],
    faqs: [
      ['How much does driving range netting cost?', 'There is no standard price, because height, length, pole type and site conditions change every project. Ask for a quote based on your range.'],
      ['Do you price golf netting installation per foot?', 'Length is only one factor. Height, poles, footings and soil can change the cost of the same length a great deal, so we quote each project.'],
      ['How much does it cost to replace driving range nets?', 'It depends on the length and height of the net and the condition of the poles. If the structure is sound, replacing only the net avoids the cost of new poles.'],
      ['How long does a commercial netting project take?', 'It depends on engineering, permits, fabrication and site conditions. Ask for a schedule with your quote, before you set a date.'],
    ],
    sources: [
      { label: 'Sport Systems: Golf swings are almost in season (netting barrier checks), Feb 12, 2014', url: 'https://blog.sportsystemscanada.com/blog/golf-swings-are-almost-in-season' },
    ],
    cta: { subtext: 'Planning netting for a range or course? Call (480) 515-1300 to talk it through.', primaryLabel: 'Talk to us about your range or course' },
  },
}

// Newest first.
export const blogList: BlogMeta[] = blogSlugs.map(slug => blogMeta[slug]).sort((a, b) => b.published.localeCompare(a.published))
