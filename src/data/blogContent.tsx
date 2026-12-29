import type { ReactNode } from 'react'
import type { Page } from '../App'
import { TextLink } from '../components/ContentBlocks'
import { blogPage, servicePage } from '../seo'
import type { BlogSlug } from './blogMeta'

// Article bodies for the blog guides. Each one follows the Novatore SEO
// Playbook post standard: answer-first intro, question-led H2s, a link to its
// money page in the first half, first-hand facts from Golf Nets Unlimited's
// own published material, and every outside fact linked to its source.
// No invented numbers, quotes, customers or credentials.

export interface BlogSection { id: string; heading: string; body: ReactNode }
export interface BlogBody { intro: ReactNode; sections: BlogSection[] }

type Nav = (p: Page) => void

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className="gn-link">{children}</a>
)

const HOUZZ = 'https://www.houzz.com/hznb/projects/residential-golf-netting-mesa-az-pj-vj~6403288'
const WOWT = 'https://www.wowt.com/2026/01/05/rogue-golf-balls-cause-thousands-damage-homes-near-courses/'
const IAMAG = 'https://www.iamagazine.com/?p=6702'
const FLHOA = 'https://www.floridacondohoalawblog.com/2017/05/22/golf-balls-and-windows-in-florida-hoas/'
const FSR = 'https://www.fsresidential.com/Corporate/News-and-Articles/articles/What-are-my-HOA-backyard-rules'
const SPORTSYS = 'https://blog.sportsystemscanada.com/blog/golf-swings-are-almost-in-season'
const HUNKER = 'https://www.hunker.com/12334748/window-protection-ideas-for-homes-bordering-golf-courses'
const NETS_GALLERY = 'https://netsunlimited.com/gallery/golf-and-sport/'
const MOHAVE = 'https://mohave.gov/departments/development-services/building-division/work-exempt-from-a-building-permit'
const COTZEN = 'https://www.cotzenlaw.com/judge-rules-that-homeowner-must-remove-netting-that-protects-home-from-golf-balls/'
const POOL_SCREEN = 'https://bestrescreenco.com/info/2026/11/04/what-is-the-best-pool-cage-screen-for-golf-course-homes-in-florida/'

/** Real project photo with a caption, used inside article sections. */
const Fig = ({ src, alt, caption, width = 760, height = 570 }: { src: string; alt: string; caption: string; width?: number; height?: number }) => (
  <figure className="gn-figure">
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>
)

export function blogBody(slug: BlogSlug, nav: Nav): BlogBody {
  switch (slug) {
    case 'golf-ball-netting-cost': return costPost(nav)
    case 'golf-ball-damage-to-house-who-pays': return liabilityPost(nav)
    case 'hoa-approval-golf-netting': return hoaPost(nav)
    case 'golf-net-repair-or-replacement': return repairPost(nav)
    case 'protect-windows-patio-from-golf-balls': return windowPatioPost(nav)
    case 'driving-range-netting-guide': return drivingRangePost(nav)
    case 'how-tall-should-golf-ball-netting-be': return heightPost(nav)
    case 'golf-netting-color-and-appearance': return colorPost(nav)
    case 'golf-netting-permit-hoa-city-rules': return permitPost(nav)
    case 'how-long-does-golf-barrier-netting-last': return lifespanPost(nav)
    case 'protect-pool-lanai-from-golf-balls': return poolPost(nav)
    case 'golf-course-driving-range-netting-installation-cost': return courseCostPost(nav)
  }
}

function costPost(nav: Nav): BlogBody {
  return {
    intro: <>A full golf ball net for a home, including its steel structure, usually costs <strong>$5,000 to $8,000</strong>. Smaller jobs, such as net panels for a patio or a netting-only order, can cost a few hundred dollars. This guide is for homeowners on or near a golf course who want a realistic budget before asking for quotes.</>,
    sections: [
      {
        id: 'typical-cost',
        heading: 'How much does golf ball netting cost for a home?',
        body: (
          <>
            <p>Every lot is different, so prices vary widely. On its Houzz project listings, Nets Unlimited (the parent company of Golf Nets Unlimited) notes that <Ext href={HOUZZ}>most residential golf projects that include netting and the supporting structure range from $5,000 to $8,000</Ext>. Here is how that breaks down by project type:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Project</th><th>Typical cost</th></tr></thead>
                <tbody>
                  <tr><td>Netting only, or net panels for a few windows or a patio</td><td>From a few hundred dollars</td></tr>
                  <tr><td>Full residential system: netting plus steel poles, installed</td><td>Most fall between $5,000 and $8,000</td></tr>
                  <tr><td>Taller, longer or custom-finished systems</td><td>Quoted for your site after a visit</td></tr>
                </tbody>
              </table>
            </div>
            <p>If you only want a quick sense of what a full system involves, see our <TextLink page="homeowners" navigate={nav}>residential golf ball netting</TextLink> page.</p>
          </>
        ),
      },
      {
        id: 'price-factors',
        heading: 'What makes golf netting cost more or less?',
        body: (
          <ul>
            <li><strong>Height.</strong> Taller nets need bigger posts. On our systems the post size goes up with the height of the structure. See <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>how tall a golf ball net should be</TextLink>.</li>
            <li><strong>Length and coverage.</strong> Protecting one side of a patio costs less than wrapping the whole back of a house.</li>
            <li><strong>Your site.</strong> The right height depends on the terrain, how close you are to the tee and the layout of your home.</li>
            <li><strong>HOA requirements.</strong> Your HOA may limit height or require specific colors. Poles can be powder coated or painted to match.</li>
            <li><strong>Full structure or panels.</strong> Net infill panels on existing patio features avoid a new pole structure entirely.</li>
            <li><strong>What you already have.</strong> If your existing poles are sound, you may only need a new net.</li>
          </ul>
        ),
      },
      {
        id: 'lower-cost',
        heading: 'How can you lower the cost of golf ball protection?',
        body: (
          <>
            <p>Three options often cost less than a new full system:</p>
            <ol>
              <li><strong>Protect only what gets hit.</strong> <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>Window and patio net panels</TextLink> cover the spots that take hits.</li>
              <li><strong>Reuse a sound structure.</strong> If you already have poles in good condition, a <TextLink page={servicePage('golf-net-replacement-repair')} navigate={nav}>replacement net</TextLink> costs less than starting over.</li>
              <li><strong>Buy the netting only.</strong> We sell <TextLink page={servicePage('golf-netting-only')} navigate={nav}>custom golf netting on its own</TextLink> and work with your local contractor.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'whats-included',
        heading: 'What is included in a Golf Nets Unlimited quote?',
        body: (
          <>
            <p>We start with general budget information by phone at no cost. A site specialist then visits, looks at where balls are landing and the damage you have seen, and asks what you want to protect. From that visit we prepare a custom plan and estimate.</p>
            <p>An installed system includes the site plan for your approval, help with your HOA approval, schedule 40 galvanized steel poles, polyester or nylon netting with a rope border, and installation by our own crew. New structures carry a 1-year warranty on material and workmanship, and the netting carries a 10-year pro-rated warranty against UV degradation.</p>
          </>
        ),
      },
      {
        id: 'payment',
        heading: 'How does payment work?',
        body: <p>We take a 50% deposit when you place the order and the balance when the installation is complete. After the deposit we provide a site plan for your approval, work with you through any HOA approval, and then schedule the install. In most cases installation takes 2 to 5 days. More detail is on our <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink> page.</p>,
      },
      {
        id: 'worth-it',
        heading: 'Is golf netting worth the cost?',
        body: (
          <>
            <p>Compare it with what repeated damage costs. In January 2026, InvestigateTV reported on a Georgia homeowner across from a country club who said she had spent <Ext href={WOWT}>more than $70,000 replacing windows over the years</Ext>, and that the club's insurer had paid only for the first broken windows.</p>
            <p>Not every home sees that much damage, but the pattern is common: a few claims get paid, then the hits keep coming. A net stops the problem at the source. If you are weighing who should pay for damage you already have, read <TextLink page={blogPage('golf-ball-damage-to-house-who-pays')} navigate={nav}>golf ball damage to your house: who pays</TextLink>.</p>
          </>
        ),
      },
    ],
  }
}

function liabilityPost(nav: Nav): BlogBody {
  return {
    intro: <>There is no single rule. Depending on your state, your HOA documents and what happened, the golfer, the golf course or your own homeowners insurance may pay, and the fact that you chose a home on a course can count against your claim. Repeated hits are rarely paid every time, so most homeowners on busy holes end up preventing the damage instead. This guide explains the general picture. It is not legal advice.</>,
    sections: [
      {
        id: 'golfer',
        heading: 'Is the golfer responsible for golf ball damage?',
        body: (
          <>
            <p>Often, but not always. A Florida community association attorney writes that <Ext href={FLHOA}>courts have generally held the person hitting the ball has a duty to exercise ordinary care</Ext>. If a golfer was careless, they may be liable.</p>
            <p>Insurance professionals answering this question in <Ext href={IAMAG}>IA Magazine</Ext> said the golfer's own homeowners policy may respond: personal liability coverage applies if the golfer is legally liable, and some policies include coverage for damage to the property of others even when the golfer is not, typically $500 to $1,000.</p>
            <p>In practice, the golfer has to be identified and willing to come forward, which often does not happen.</p>
          </>
        ),
      },
      {
        id: 'course',
        heading: 'Is the golf course responsible?',
        body: <p>Sometimes. The same Florida attorney notes a course may be liable <Ext href={FLHOA}>if it can be proven that the design of the golf course is flawed and unsafe</Ext>. The course can defend itself by arguing that the homeowner was on notice that living on a golf course could bring golf balls onto the property, and that the homeowner assumed the risk.</p>,
      },
      {
        id: 'assumption-of-risk',
        heading: 'What does assumption of risk mean for homeowners?',
        body: (
          <>
            <p>It is the idea that by buying a home beside a fairway, you accepted that some balls will land on it. Insurance faculty in <Ext href={IAMAG}>IA Magazine</Ext> note that assumption of risk sometimes bars claims, and that an HOA's covenants might contain a provision releasing golfers or the course from liability.</p>
            <p>Some courses are also protected by easements. In the Georgia case reported by <Ext href={WOWT}>InvestigateTV</Ext>, a 1989 easement protected the club's golf ball liability within 30 feet of its property.</p>
            <p>Before you file a claim, or before you buy on a course, read the CC&amp;Rs, any easements on the lot and your homeowners policy.</p>
          </>
        ),
      },
      {
        id: 'insurance',
        heading: 'Will your own homeowners insurance pay?',
        body: <p>It may, subject to your deductible and policy terms, so ask your agent. Keep in mind that a deductible applies to every claim, and frequent small claims add up. That is a big reason many homeowners on exposed lots choose <TextLink page="homeowners" navigate={nav}>residential golf ball netting</TextLink> instead of claiming every time.</p>,
      },
      {
        id: 'repeat-damage',
        heading: 'What happens when the golf balls keep coming?',
        body: (
          <>
            <p>The Georgia homeowner in the <Ext href={WOWT}>InvestigateTV report</Ext> said she had spent more than $70,000 on windows over almost 25 years. The club's insurer paid for the first broken windows more than a decade earlier and nothing since, and lawyers she called would only take a case involving injuries. A golf course industry representative suggested courses could move tee boxes or plant trees, but those are the course's decisions, not yours.</p>
            <p>What you control is your own property. A full net protects the yard and the house. If only a few windows or a patio take hits, or your HOA will not allow a full structure, <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>window and patio net panels</TextLink> protect just those spots. Our guide on <TextLink page={blogPage('protect-windows-patio-from-golf-balls')} navigate={nav}>how to protect windows, patios and pools from golf balls</TextLink> compares the options.</p>
          </>
        ),
      },
      {
        id: 'after-a-hit',
        heading: 'What should you do after a golf ball hits your house?',
        body: (
          <ol>
            <li>Check that nobody is hurt and make the area safe, especially around broken glass.</li>
            <li>Photograph the damage and keep the ball.</li>
            <li>Note the date, time and the hole the ball likely came from. If the golfer comes forward, take their contact details.</li>
            <li>Tell the course, and call your insurance agent about whether to claim.</li>
            <li>Read your CC&amp;Rs for any golf-related provisions.</li>
            <li>If it is not the first hit, plan prevention. See <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>what golf ball netting costs</TextLink> and <TextLink page={blogPage('hoa-approval-golf-netting')} navigate={nav}>how to get HOA approval</TextLink>.</li>
          </ol>
        ),
      },
    ],
  }
}

function hoaPost(nav: Nav): BlogBody {
  return {
    intro: <>To get HOA approval for golf netting, read your CC&amp;Rs and architectural guidelines first, then submit a request to the architectural committee or board with drawings, material specifications and color samples, and wait for written approval before any work starts. This guide is for homeowners in golf communities and for HOA boards writing netting rules.</>,
    sections: [
      {
        id: 'do-you-need-approval',
        heading: 'Do you need HOA approval for golf netting?',
        body: (
          <>
            <p>In most HOA communities, yes. A golf net is a visible exterior structure, and exterior changes usually go through architectural review. FirstService Residential, a large community management firm, explains that <Ext href={FSR}>the HOA's architectural committee or board of directors reviews modification requests</Ext>, and that an HOA can enforce penalties or require removal of unauthorized structures.</p>
            <p>So the rule is simple: get approval in writing before anything is built. Your city or county may have its own requirements too; see <TextLink page={blogPage('golf-netting-permit-hoa-city-rules')} navigate={nav}>do you need a permit for golf ball netting</TextLink>. We have extensive experience working with HOAs on golf netting; see how on our <TextLink page="hoa" navigate={nav}>HOA golf netting</TextLink> page.</p>
          </>
        ),
      },
      {
        id: 'read-first',
        heading: 'What should you read before you apply?',
        body: (
          <>
            <p>Start with your community's governing documents:</p>
            <ul>
              <li><strong>CC&amp;Rs</strong> (covenants, conditions and restrictions): look for rules on structures, fences, screening and golf course lots.</li>
              <li><strong>Architectural guidelines or design standards:</strong> look for height limits, required colors, setbacks and any existing rules for golf netting.</li>
              <li><strong>The application form:</strong> check what drawings and samples it asks for, and any fee.</li>
            </ul>
            <p>If the documents say nothing about golf netting, do not take that as permission. Submit a request anyway.</p>
          </>
        ),
      },
      {
        id: 'application',
        heading: 'What goes in an HOA application for golf netting?',
        body: (
          <>
            <p>FirstService Residential lists <Ext href={FSR}>architectural drawings, material specifications and color samples</Ext> as typical parts of a modification request, along with any required forms or fees. For a golf net that looks like this:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Item</th><th>What it shows</th><th>Who provides it</th></tr></thead>
                <tbody>
                  <tr><td>Site plan or drawing</td><td>Where the net goes, its height and length</td><td>Golf Nets Unlimited</td></tr>
                  <tr><td>Material specifications</td><td>Schedule 40 galvanized steel poles; polyester or nylon netting with a polypropylene rope border</td><td>Golf Nets Unlimited</td></tr>
                  <tr><td>Color samples</td><td>Net color (black, beige, white or green) and pole finish</td><td>Golf Nets Unlimited</td></tr>
                  <tr><td>Application form and fee</td><td>Your request to the committee</td><td>You, the homeowner</td></tr>
                </tbody>
              </table>
            </div>
            <p>We provide almost anything an HOA requires, from documentation and drawings to samples, and we stay with you through the approval process.</p>
          </>
        ),
      },
      {
        id: 'easy-to-approve',
        heading: 'How do you make golf netting easy to approve?',
        body: (
          <ul>
            <li><strong>Match the colors.</strong> Poles can be powder coated or painted to match your home or the HOA's required colors.</li>
            <li><strong>Pick a net color that disappears.</strong> Our nets are built to be looked through, much like a window screen. See <TextLink page={blogPage('golf-netting-color-and-appearance')} navigate={nav}>golf netting color and appearance</TextLink>.</li>
            <li><strong>Build only what you need.</strong> A net sized to where balls actually land is easier to approve than the biggest possible structure.</li>
            <li><strong>Offer an alternative.</strong> If a full structure is refused, <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>window and patio net panels</TextLink> often fit within the rules.</li>
          </ul>
        ),
      },
      {
        id: 'no-guidelines',
        heading: 'What if your HOA has no golf netting guidelines?',
        body: <p>We have worked with HOAs that had no set requirements to create guidelines for their communities. A clear standard helps everyone: homeowners know exactly what to present, and the board can approve or decline a golf structure quickly, often without a board meeting. It also keeps every net in the community looking uniform. HOA boards and property managers can <TextLink page="contact" navigate={nav}>contact us</TextLink> to start one.</p>,
      },
      {
        id: 'timeline',
        heading: 'How long does HOA approval take?',
        body: <p>It depends on your association and the project. FirstService Residential notes that <Ext href={FSR}>approval time varies with the complexity of the project</Ext>, so ask your HOA for its review timeline. On our side, once you place an order we provide the site plan for your HOA submission, and once approval comes through we schedule the install. Most installations take 2 to 5 days; see <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink>.</p>,
      },
    ],
  }
}

function repairPost(nav: Nav): BlogBody {
  return {
    intro: <>Small holes and loose sections can be repaired. A net that is faded, brittle or torn in many places needs replacing, and if the poles are still sound the new net can go on the existing structure. Only leaning, badly corroded or unsound poles call for a new structure. This guide shows homeowners and course managers how to tell which one they need.</>,
    sections: [
      {
        id: 'inspect',
        heading: 'How do you inspect a golf net?',
        body: (
          <>
            <p>Walk the full length of the net and check four things. Sport Systems, a Canadian netting company, recommends checking <Ext href={SPORTSYS}>for damage caused by wind, trees and debris, that poles still stand upright with solid footing, and that net borders are still properly attached to the cabling</Ext>.</p>
            <ul>
              <li><strong>The net:</strong> holes, cuts, fraying, faded or brittle sections.</li>
              <li><strong>The border:</strong> the rope edge still secured along its full length.</li>
              <li><strong>The poles:</strong> standing straight, solid at the base, paint intact, no heavy rust.</li>
              <li><strong>The surroundings:</strong> plants, trees or debris touching or pushing on the net.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'decision',
        heading: 'Repair, replace the net, or rebuild?',
        body: (
          <>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>What you find</th><th>What to do</th></tr></thead>
                <tbody>
                  <tr><td>One or two small holes, a loose section of border</td><td>Repair the net</td></tr>
                  <tr><td>Net faded, brittle or torn in many places; poles solid</td><td>Replace the net on the existing structure</td></tr>
                  <tr><td>Peeling paint or surface rust on otherwise sound poles</td><td>Repaint or repair the structure</td></tr>
                  <tr><td>Poles leaning, loose at the base or badly corroded</td><td>Remove and replace the structure</td></tr>
                </tbody>
              </table>
            </div>
            <p>We handle all four. See <TextLink page={servicePage('golf-net-replacement-repair')} navigate={nav}>golf net replacement and repair</TextLink> for how it works.</p>
          </>
        ),
      },
      {
        id: 'repair',
        heading: 'When is a repair enough?',
        body: <p>When the damage is local and the rest of the net is in good shape. A branch that fell on one panel, or a cut in one spot, is a repair job. Golf Nets Unlimited makes minor net repairs at reasonable rates. Fix small holes early: a golf ball that finds a gap goes straight through.</p>,
      },
      {
        id: 'replace-net',
        heading: 'When should you replace the net?',
        body: (
          <>
            <p>When the wear is everywhere rather than in one spot. Sun-faded, stiff or brittle netting, or many tears along the run, are signs the material itself is at the end of its life. Patching it only buys a little time. Our guide on <TextLink page={blogPage('how-long-does-golf-barrier-netting-last')} navigate={nav}>how long golf barrier netting lasts</TextLink> explains what wears a net out.</p>
            <p>If the structure is still sound, you do not need new poles. We make replacement nets to fit existing structures, and our netting carries a 10-year pro-rated warranty against UV degradation. If you have a local installer, you can also <TextLink page={servicePage('golf-netting-only')} navigate={nav}>buy the replacement netting only</TextLink>. Course managers can also read our <TextLink page={blogPage('driving-range-netting-guide')} navigate={nav}>driving range netting guide</TextLink>.</p>
          </>
        ),
      },
      {
        id: 'poles',
        heading: 'When do the poles need work?',
        body: <p>Poles that are leaning, loose at the base or badly corroded are a safety problem, not a cosmetic one, because the net depends on them. Sound poles with tired paint can be repainted or repaired. Poles that are no longer sound should be removed and replaced with a new structure. Our new structures use schedule 40 galvanized steel and carry a 1-year warranty on material and workmanship. See <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink>.</p>,
      },
      {
        id: 'prevent',
        heading: 'How do you keep a golf net from needing repairs?',
        body: (
          <ul>
            <li><strong>Trim plants.</strong> Keep shrubs and trees well trimmed and away from the net. With that done, routine maintenance or repair should not normally be needed on our systems.</li>
            <li><strong>Check after storms.</strong> High winds and falling branches cause most sudden damage.</li>
            <li><strong>Do a yearly walk-through.</strong> Sport Systems suggests <Ext href={SPORTSYS}>checking netting barriers when spring comes around</Ext>. In Arizona, a check before the busy winter golf season works just as well.</li>
          </ul>
        ),
      },
    ],
  }
}

function windowPatioPost(nav: Nav): BlogBody {
  return {
    intro: <>To protect windows from golf balls, match the protection to where the balls actually land. Net infill panels cover the windows and patio areas that take hits, and a full net structure protects the whole yard. This guide is for homeowners on or near a golf course who want to protect windows, a patio or a pool area, and who need to know whether panels are enough or a full net is the better choice.</>,
    sections: [
      {
        id: 'why-balls-reach-your-house',
        heading: 'Why do golf balls keep hitting your house?',
        body: (
          <>
            <p>Golf balls reach a home because of where it sits compared with the tee, the fairway and the green. Homes beside a tee, at a bend in the fairway or in line with a landing area take the most hits. Few of those balls are aimed at your house. A slice curves the ball to one side and a hook curves it to the other, so a drive that starts down the fairway can finish in your backyard.</p>
            <p>Your own damage history is the best clue. Note which windows, doors and patio areas get hit, how often, and from which direction the balls seem to arrive. That tells a site specialist what needs protecting. When we visit, we also look at the terrain, your distance from the tee and the layout of your home, because these set the height and the layout of any net. Our guide to <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>how tall a golf ball net should be</TextLink> explains how that works.</p>
          </>
        ),
      },
      {
        id: 'options',
        heading: 'What are your options for protecting windows, patios and pools?',
        body: (
          <>
            <p>There are several ways to stop golf balls from damaging a house. Hunker lists <Ext href={HUNKER}>golf ball screens, outdoor screen enclosures, roll-down window covers, tempered glass and window security film</Ext> as common choices for homes bordering a golf course. Each one protects something different:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Option</th><th>What it protects</th><th>Things to know</th></tr></thead>
                <tbody>
                  <tr><td>Net infill panels</td><td>Specific windows, archways and patio areas</td><td>Fitted to the architecture of your home, so no new poles are needed in the yard</td></tr>
                  <tr><td>Full net structure</td><td>The yard, patio, pool area and house</td><td>Steel poles and netting along the side that faces the course</td></tr>
                  <tr><td>Window screens and covers</td><td>Individual windows</td><td>Hunker notes that golf ball screens slightly reduce the view, and that roll-down covers block the view and sunlight while they are down</td></tr>
                  <tr><td>Tempered glass or security film</td><td>The glass itself</td><td>Hunker notes that tempered glass often will not shatter and that film holds broken pieces together, but film does not make a window completely shatterproof</td></tr>
                </tbody>
              </table>
            </div>
            <p>Glass upgrades protect the window, not the people on your patio or the pool beside it. A net stops the ball before it reaches what you want to protect, which is why netting is what we build. If you are looking for screens for golf balls on a patio, <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>window and patio golf ball protection</TextLink> is the service to start with.</p>
          </>
        ),
      },
      {
        id: 'panels-or-full-net',
        heading: 'When are window and patio panels enough, and when do you need a full net?',
        body: (
          <>
            <p>Panels are usually enough when the problem is limited to a few places:</p>
            <ul>
              <li>Only one or two windows keep getting hit.</li>
              <li>The problem is one patio or seating area.</li>
              <li>Your HOA will not allow a full structure.</li>
              <li>You want protection that stays inside the footprint of your patio.</li>
            </ul>
            <p>Choose a full net when balls land across the whole yard, or when they hit the roof and the upper windows. Panels protect only the spots they cover. A <TextLink page="homeowners" navigate={nav}>full residential golf net</TextLink> protects the yard and the house together. We review both options with you during the site visit, so you can choose what fits your home, your HOA and your budget.</p>
            <Fig
              src="/images/optimized/gallery-05-760.jpg"
              alt="View through beige-pole golf netting from a backyard putting green toward the course and homes"
              caption="A full net on the course side of a backyard. The netting is made to be looked through, much like a window screen."
            />
          </>
        ),
      },
      {
        id: 'pools-and-yards',
        heading: 'How do you protect a pool or a whole yard from golf balls?',
        body: (
          <>
            <p>A pool is part of your yard, so it is protected the same way as everything else: by stopping the ball before it gets there. A net structure along the boundary that faces the course covers the pool, the patio, the windows and the people using them. Panels on a patio cover protect only the area under that cover.</p>
            <p>Pools, seating areas and play areas are where people spend their time, so safety is a good reason to look at a full net rather than only protecting glass. During the site visit we look at where balls land and where your family spends time, then plan the net around both. For pool cages, lanais and outdoor kitchens, read <TextLink page={blogPage('protect-pool-lanai-from-golf-balls')} navigate={nav}>how to protect a pool or lanai from golf balls</TextLink>.</p>
          </>
        ),
      },
      {
        id: 'view-and-hoa',
        heading: 'Will netting spoil your view, and what will your HOA say?',
        body: (
          <>
            <p>Our nets are built to be looked through, much like a window screen, so you keep the view and the light. Net color (black, beige, white or green) and pole finish can be chosen to blend with your home. See our guide to <TextLink page={blogPage('golf-netting-color-and-appearance')} navigate={nav}>golf netting color and appearance</TextLink> for how to pick.</p>
            <p>Most HOAs review exterior changes, so get written approval before anything is built. Panels that fit inside a patio often pass where a full structure does not. Our guide to <TextLink page={blogPage('hoa-approval-golf-netting')} navigate={nav}>getting HOA approval for golf netting</TextLink> explains what to submit.</p>
          </>
        ),
      },
      {
        id: 'after-a-broken-window',
        heading: 'What should you do if a golf ball has already broken your window?',
        body: (
          <>
            <ol>
              <li>Check that nobody is hurt and make the area safe, especially around broken glass.</li>
              <li>Photograph the damage and keep the ball.</li>
              <li>Write down the date, the time and the hole the ball likely came from.</li>
              <li>Tell the course and call your insurance agent before you decide whether to claim.</li>
              <li>Plan prevention, so the next ball does not do the same thing.</li>
            </ol>
            <p>Our guide on <TextLink page={blogPage('golf-ball-damage-to-house-who-pays')} navigate={nav}>golf ball damage to your house and who pays</TextLink> covers what golfers, courses and insurers are likely to say.</p>
          </>
        ),
      },
      {
        id: 'get-a-price',
        heading: 'How do you get a price for window and patio protection?',
        body: (
          <p>Call us for general budget information by phone, at no cost. A site specialist then visits, looks at where balls are landing and the damage you have seen, and prepares a custom plan and estimate. Panels and netting-only orders can cost a few hundred dollars, and most full systems with a steel structure run $5,000 to $8,000. See <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>what golf ball netting costs for a home</TextLink> for the details, or <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink> for how the work is done.</p>
        ),
      },
    ],
  }
}

function drivingRangePost(nav: Nav): BlogBody {
  return {
    intro: <>Driving range netting has to do three jobs: keep balls inside the range, protect the people and property around it, and last through years of sun and wind. This guide is for golf course owners and managers who are planning a new range net or replacing an old one. It covers what each part of the range needs, how height, poles and netting are chosen, what drives the cost, and how to keep the net in good shape.</>,
    sections: [
      {
        id: 'sides-ends-boundaries',
        heading: 'What do the sides, the end and the boundary of a range each need?',
        body: (
          <>
            <p>A range is not one wall of netting. Each part faces a different risk, and each is planned for it:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Part of the range</th><th>What the net does</th></tr></thead>
                <tbody>
                  <tr><td>Sides</td><td>Catches balls that curve off line, such as slices and hooks</td></tr>
                  <tr><td>Far end</td><td>Stops long balls before they leave the range</td></tr>
                  <tr><td>Boundary with neighbors and roads</td><td>Protects homes, roads and walkways next to the range</td></tr>
                  <tr><td>Tee line and practice bays</td><td>Protects golfers and staff near the hitting area</td></tr>
                </tbody>
              </table>
            </div>
            <p>Beyond the range itself, nets also protect tee boxes, cart paths and walkways between holes, and open spaces near the clubhouse. Our <TextLink page="driving-range" navigate={nav}>driving range and golf course netting</TextLink> page shows examples of each.</p>
          </>
        ),
      },
      {
        id: 'height-poles-cable',
        heading: 'How are height, poles and cable support chosen?',
        body: (
          <>
            <p>There is no standard range net size. We build each range net to fit the course, and the height and the pole type, wood or steel, are chosen for your site. What sets them is how far balls travel on your range, the direction of play, what lies beyond the boundary, and the ground the poles stand in.</p>
            <p>The engineering matters because a tall net still catches the wind. The poles, their footings and the cable that carries the net all have to be designed for the loads on your site. When we build with steel, our poles are schedule 40 galvanized steel, and the post size goes up with the height of the structure. Unlike many net providers, we come on site and install everything from the posts to the nets.</p>
            <Fig
              src="/images/optimized/driving-range-banner-760.jpg"
              alt="Tall black driving range netting on steel poles across a golf practice area"
              caption="A tall pole-and-net barrier across the far side of a practice area."
              height={505}
            />
            <p>If you want more examples, the Nets Unlimited <Ext href={NETS_GALLERY}>golf and sport gallery</Ext> shows finished projects from our parent company.</p>
          </>
        ),
      },
      {
        id: 'netting-material',
        heading: 'What netting should a driving range use?',
        body: (
          <>
            <p>Our driving range nets are 100% knotless polyester, which we consider the best UV and weather resistant netting available. On cart paths and similar areas we often use black polyester 7/8 inch netting on a black steel structure, so the net stays low in visibility.</p>
            <p>Our netting carries a 10-year pro-rated warranty against UV degradation, and new structures carry a 1-year warranty on material and workmanship. How long a net lasts in practice depends on sun, wind, ball traffic and how well it is looked after. When a net is worn but the poles are sound, you do not need a new structure: see <TextLink page={servicePage('golf-net-replacement-repair')} navigate={nav}>golf net replacement and repair</TextLink>, or <TextLink page={servicePage('golf-netting-only')} navigate={nav}>buy the netting only</TextLink> if your own crew will hang it.</p>
          </>
        ),
      },
      {
        id: 'neighbors-and-liability',
        heading: 'How do neighbors, roads and liability affect the design?',
        body: (
          <>
            <p>Balls that leave a range cause real damage, and the people hit by it do not always get paid. In January 2026, InvestigateTV reported on a Georgia homeowner across from a country club who said she had spent <Ext href={WOWT}>more than $70,000 replacing windows over the years</Ext>. A Florida community association attorney notes that a course may be liable <Ext href={FLHOA}>if it can be proven that the design of the golf course is flawed and unsafe</Ext>, although the course can argue that the homeowner was on notice and assumed the risk.</p>
            <p>This is not legal advice, so ask your insurer and your attorney how it applies to you. The practical lesson for a range owner is to put the most care into the boundaries that face homes and roads. Our homeowner guide to <TextLink page={blogPage('golf-ball-damage-to-house-who-pays')} navigate={nav}>who pays for golf ball damage</TextLink> shows how the problem looks from the neighbor's side of the fence.</p>
          </>
        ),
      },
      {
        id: 'backyard-vs-range',
        heading: 'How is a backyard net different from a commercial range net?',
        body: <p>A home golf net protects one property from stray balls. A range net contains balls from many golfers hitting throughout the day, so it is usually longer, taller and engineered with more care. If you are a homeowner rather than a course owner, our guide to <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>golf ball netting height for homes</TextLink> and our <TextLink page="homeowners" navigate={nav}>residential netting</TextLink> page are the better places to start.</p>,
      },
      {
        id: 'cost-and-lead-time',
        heading: 'What drives the cost, and how long does it take?',
        body: (
          <>
            <p>Every range is different, so we do not publish a single price. These are the main cost drivers:</p>
            <ul>
              <li><strong>Length.</strong> More length means more netting, more poles and more cable.</li>
              <li><strong>Height.</strong> Taller nets need larger posts.</li>
              <li><strong>Pole type.</strong> Wood or steel poles are chosen for your site.</li>
              <li><strong>Site and access.</strong> Terrain and ground conditions affect how the poles are set.</li>
              <li><strong>What you already have.</strong> Sound existing poles can be reused for a new net.</li>
            </ul>
            <p>Everything we make is custom, so fabrication takes time. We give you the lead time along with the price, so ask about it before you plan around a date. Also check your local requirements early, because tall structures may need permits or a review, and the rules differ from one city or county to the next. Our <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>installation process</TextLink> describes how a job moves from site plan to finished net. For a closer look at budgeting, see <TextLink page={blogPage('golf-course-driving-range-netting-installation-cost')} navigate={nav}>golf course and driving range netting installation costs</TextLink>.</p>
          </>
        ),
      },
      {
        id: 'maintenance',
        heading: 'How should you inspect and maintain a range net?',
        body: (
          <>
            <p>Sport Systems, a Canadian netting company, recommends checking <Ext href={SPORTSYS}>for damage caused by wind, trees and debris, that poles still stand upright with solid footing, and that net borders are still properly attached to the cabling</Ext>. A simple plan looks like this:</p>
            <ol>
              <li>Walk the full length after every storm and high wind.</li>
              <li>Do a closer check once a year, ideally before your busiest season.</li>
              <li>Keep trees and shrubs trimmed and away from the net.</li>
              <li>Write down the date and photograph anything you find, so you can track how it changes.</li>
              <li>Repair small holes early, and plan a replacement when wear is widespread.</li>
            </ol>
            <p>Our guide to <TextLink page={blogPage('golf-net-repair-or-replacement')} navigate={nav}>golf net repair or replacement</TextLink> explains how to tell which one you need.</p>
          </>
        ),
      },
    ],
  }
}

function heightPost(nav: Nav): BlogBody {
  return {
    intro: <>Golf ball netting height depends on your site, not on a standard number. For a home on a golf course, the right height is set by the terrain, how close you are to the tee, the layout of your home and what your HOA allows. This guide explains how those pieces fit together, so you know what to ask at a site visit. It is written for homeowners. Golf courses and driving ranges should read our driving range netting guide instead.</>,
    sections: [
      {
        id: 'what-sets-the-height',
        heading: 'What decides how tall a golf net needs to be?',
        body: (
          <>
            <p>Four things set the height of a residential golf net:</p>
            <ul>
              <li><strong>Terrain.</strong> Slopes, hills and the position of your lot compared with the fairway change where balls cross your boundary.</li>
              <li><strong>Distance from the tee.</strong> How far you are from the tee changes how high balls are when they reach you.</li>
              <li><strong>Your home.</strong> The net has to cover the parts of the house, patio and yard that take hits.</li>
              <li><strong>HOA allowances.</strong> Your association may limit the height of structures.</li>
            </ul>
            <p>Ball flight ties these together. A golf ball is still climbing close to the tee, is highest in the middle of its flight, and is coming down farther out. The net has to reach the height at which balls actually pass your property. The angle matters too, because a slice or a hook changes where a ball crosses your boundary. That is why two neighbors on the same fairway can need different heights, and why we do not publish one number for everyone.</p>
          </>
        ),
      },
      {
        id: 'residential-examples',
        heading: 'What height makes sense for a patio, a side yard or a back boundary?',
        body: (
          <>
            <p>The same principle gives different answers in different parts of a lot:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Where the net goes</th><th>What it protects</th><th>What shapes the height</th></tr></thead>
                <tbody>
                  <tr><td>Patio side</td><td>Seating area, glass doors and windows</td><td>How high balls reach the patio, including the upper windows and the roof</td></tr>
                  <tr><td>Side yard</td><td>The side of the house and the yard beside it</td><td>The angle balls arrive at, so length matters as much as height</td></tr>
                  <tr><td>Rear boundary</td><td>The whole backyard and the house behind it</td><td>The widest area to cover, so both length and height add cost</td></tr>
                </tbody>
              </table>
            </div>
            <p>If only one patio or a few windows are hit, you may not need a tall structure at all. <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>Window and patio net panels</TextLink> follow your home's architecture instead of adding poles. If balls land across the whole yard or hit the roof, a <TextLink page="homeowners" navigate={nav}>full residential golf net</TextLink> is the better answer.</p>
            <Fig
              src="/images/optimized/gallery-09-760.jpg"
              alt="Golf ball netting on tall steel poles between a home and the fairway and bunkers"
              caption="A tall net along a rear boundary, between a home and the fairway."
            />
          </>
        ),
      },
      {
        id: 'poles-and-wind',
        heading: 'How are poles and pole spacing chosen, and what about wind?',
        body: (
          <>
            <p>Our poles are schedule 40 galvanized steel, and the post size goes up with the height of the structure. We do not publish one pole spacing, because the right spacing depends on the height of the net, the length of the run, the ground and how exposed the site is to wind. A taller, longer net asks more of every pole.</p>
            <p>In Arizona, wind and storms are part of the plan. High winds and falling branches cause most sudden damage to golf nets, so the structure has to be built for them, and the plants around the net should be kept trimmed. Poles are what the whole net depends on. If you already have a net, <TextLink page={blogPage('golf-net-repair-or-replacement')} navigate={nav}>how to check your poles and decide on repair or replacement</TextLink> shows what to look for.</p>
          </>
        ),
      },
      {
        id: 'taller-net-trade-offs',
        heading: 'What are the trade-offs of a taller net?',
        body: (
          <>
            <p>A taller net stops more balls, but it comes with costs:</p>
            <ul>
              <li><strong>Price.</strong> Taller structures need larger posts and more material. See <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>what golf ball netting costs for a home</TextLink>.</li>
              <li><strong>HOA approval.</strong> Height is one of the first things a review board checks. Read <TextLink page={blogPage('hoa-approval-golf-netting')} navigate={nav}>how to get HOA approval for golf netting</TextLink> before you plan.</li>
              <li><strong>Appearance.</strong> A taller structure is more noticeable. Color and pole finish help, and our guide to <TextLink page={blogPage('golf-netting-color-and-appearance')} navigate={nav}>golf netting color and appearance</TextLink> covers both.</li>
            </ul>
            <p>The goal is not the tallest net you can get. A net sized to where balls actually land is easier to approve, easier to live with and costs less than the biggest possible structure.</p>
          </>
        ),
      },
      {
        id: 'hoa-height-limit',
        heading: 'What if your HOA height limit is lower than you need?',
        body: (
          <>
            <p>Start by reading exactly what the rule limits: the net, the poles or both. Then ask your board whether it has a process for exceptions. A clear drawing, photos of past damage and dates of the hits all help a committee understand why the requested height is needed.</p>
            <p>If the board will not change the limit, ask what it would allow. A shorter net on the sides with the most hits, or net panels on specific windows and patios, can still protect the spots that matter. Boards that have no netting rules yet can set them: see our <TextLink page="hoa" navigate={nav}>HOA golf netting</TextLink> page for how we help communities write clear guidelines.</p>
          </>
        ),
      },
      {
        id: 'site-visit',
        heading: 'Why do you need a site visit to set the height?',
        body: (
          <>
            <p>Because height is a property of your lot, not of a product. During the visit, a site specialist reviews your property with you, looks at where balls are landing and the damage you have seen, and asks what you are hoping to achieve. We then prepare a custom plan and estimate. After a 50% deposit, we provide a site plan for your approval, work with you through any HOA approval, and schedule the install. Most installations take 2 to 5 days. See <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink> for the full process.</p>
            <p>To make the visit more useful, have these ready:</p>
            <ul>
              <li>Photos of any damage, with dates if you have them.</li>
              <li>A note of which windows, doors and yard areas get hit.</li>
              <li>Your HOA documents, including any height limits.</li>
            </ul>
          </>
        ),
      },
    ],
  }
}

function colorPost(nav: Nav): BlogBody {
  return {
    intro: <>Golf netting color and design decide how much a net stands out. Most homeowners and HOA boards worry that a net will ruin the view, and the honest answer is that no net is invisible. What you can control is the color, the pole finish and the layout, so the net fades into the background. This guide is for homeowners on a golf course and for the HOA committee members who review their requests.</>,
    sections: [
      {
        id: 'how-visible',
        heading: 'How visible is a golf net, and why?',
        body: (
          <>
            <p>Three things decide how much you notice a net: its color, your distance from it and what is behind it. Our nets are built to be looked through, much like a window screen. From a patio or a window, you see the course and the sky through the mesh, and your eye tends to settle on the view rather than on the net.</p>
            <p>Poles are solid, so they are often more noticeable than the mesh. The background matters too: a net against shaded trees looks different from the same net against a bright sky or a light stucco wall. The best test is to hold a color sample up at your own boundary and look at it from where you usually sit.</p>
          </>
        ),
      },
      {
        id: 'which-color',
        heading: 'Black, green, beige or white: which color should you choose?',
        body: (
          <>
            <p>Black, beige, white and green are the most common net colors, and other colors are available on request. Use this table as a starting point, not as a rule, and check it against a sample:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Color</th><th>Where it tends to work</th></tr></thead>
                <tbody>
                  <tr><td>Black</td><td>The most common pole color is black, so a black net and black poles read as one system</td></tr>
                  <tr><td>Green</td><td>Beside lawns, hedges and trees, especially with green poles</td></tr>
                  <tr><td>Beige</td><td>Against light stucco, sand and desert tones, or with beige poles</td></tr>
                  <tr><td>White</td><td>Against bright sky or light-colored walls</td></tr>
                </tbody>
              </table>
            </div>
            <Fig
              src="/images/optimized/gallery-01-760.jpg"
              alt="Green golf netting on green steel poles beside a fairway and homes"
              caption="Green netting and green poles beside a fairway."
            />
          </>
        ),
      },
      {
        id: 'poles-finish-mesh',
        heading: 'How do pole color, finish and mesh size change the look?',
        body: (
          <>
            <p>Black is the most common color for our steel poles, but they can be custom colored with powder coating in an array of colors, or painted to match your HOA requirements or your home color. Matching the poles to your house, wall or fence is one of the simplest ways to make a net less noticeable.</p>
            <p>Mesh size and twine also change how much of the net you see, and they affect strength, so we recommend them for how the net will be used. For example, cart path netting is often black polyester 7/8 inch netting on a black steel structure. Custom pole colors may affect the price, so ask us to include them in your estimate. For the full picture, see <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>what golf ball netting costs for a home</TextLink>.</p>
            <Fig
              src="/images/optimized/gallery-05-760.jpg"
              alt="Golf netting with beige poles beside a backyard putting green, with the course and homes visible through the net"
              caption="Beige poles and netting along a backyard that faces the course."
            />
          </>
        ),
      },
      {
        id: 'less-noticeable',
        heading: 'How do you make a golf net less noticeable?',
        body: (
          <ol>
            <li><strong>Pick the color by the background.</strong> Look at what is behind the net from where you sit, then test samples against it.</li>
            <li><strong>Match the poles.</strong> Choose a pole finish that matches your home, wall or HOA colors.</li>
            <li><strong>Build only what you need.</strong> A net sized to where balls actually land is easier to approve than the biggest possible structure. See <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>how tall a golf net should be</TextLink>.</li>
            <li><strong>Consider panels.</strong> If only a patio or a few windows are hit, <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>window and patio panels</TextLink> avoid new poles in the yard.</li>
            <li><strong>Keep plants trimmed.</strong> It keeps the net clear and looking tidy.</li>
          </ol>
        ),
      },
      {
        id: 'uniform-look',
        heading: 'How can a community keep every net looking uniform?',
        body: (
          <p>When each homeowner picks their own colors, a golf community can end up with a patchwork of nets. A short set of guidelines solves this by naming the approved net colors, pole finish and height limits. We have worked with HOAs that had no set requirements to create guidelines for their communities. Homeowners then know exactly what to present, and the board can approve or decline a request quickly. Boards and property managers can <TextLink page="contact" navigate={nav}>contact us</TextLink> to start a standard.</p>
        ),
      },
      {
        id: 'hoa-committee',
        heading: 'What should you show your HOA committee?',
        body: (
          <>
            <p>FirstService Residential lists <Ext href={FSR}>architectural drawings, material specifications and color samples</Ext> as typical parts of a modification request. For a golf net, a strong submission includes:</p>
            <ul>
              <li><strong>A drawing</strong> showing where the net goes, its height and its length.</li>
              <li><strong>Color samples</strong> of the netting and the poles.</li>
              <li><strong>Material specifications</strong>, such as schedule 40 galvanized steel poles and polyester or nylon netting.</li>
              <li><strong>Photos of finished projects</strong> that are similar to yours, so the committee can see how a net looks in real life.</li>
            </ul>
            <p>We provide almost anything an HOA requires, from documentation and drawings to samples. Browse our <TextLink page="gallery" navigate={nav}>project gallery</TextLink> for photos, read the <TextLink page={blogPage('hoa-approval-golf-netting')} navigate={nav}>full guide to HOA approval</TextLink>, or see our <TextLink page="hoa" navigate={nav}>HOA golf netting</TextLink> page if you are on the board.</p>
          </>
        ),
      },
    ],
  }
}

function permitPost(nav: Nav): BlogBody {
  return {
    intro: <>Whether you need a golf netting permit depends on where you live. Your city or county decides if a building permit or zoning approval is required, and your HOA has its own review on top of that. There is no single rule for every backyard, so check with both before you order. This guide is for homeowners on or near a golf course. It gives general information, not legal advice.</>,
    sections: [
      {
        id: 'short-answer',
        heading: 'Do you need a permit to put up golf netting?',
        body: (
          <>
            <p>Possibly. A golf net on poles is a tall exterior structure, and local offices do not all treat it the same way. One may review it under its fence rules, while another may treat it as a separate structure with its own height limit. That is why the answer you hear from a friend in another city may not apply to your lot.</p>
            <p>Two approvals are easy to confuse. A city or county permit is about local building and zoning law. HOA approval is about your community's private rules. Getting one does not give you the other, so ask about both.</p>
          </>
        ),
      },
      {
        id: 'where-rules-come-from',
        heading: 'Where do the rules for backyard golf nets come from?',
        body: (
          <>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Source of the rule</th><th>What it may control</th><th>Who to ask</th></tr></thead>
                <tbody>
                  <tr><td>Zoning rules</td><td>Height of fences and structures, setbacks from property lines</td><td>City or county planning department</td></tr>
                  <tr><td>Building code</td><td>Whether a permit is needed, and whether drawings must show the poles and footings</td><td>City or county building department</td></tr>
                  <tr><td>HOA documents</td><td>Height, colors, placement and architectural review</td><td>Your HOA board or architectural committee</td></tr>
                  <tr><td>Easements and deed restrictions</td><td>Areas of your lot where nothing may be built</td><td>Your title documents or a local attorney</td></tr>
                </tbody>
              </table>
            </div>
            <p>A permit exemption does not mean that no rules apply. In Arizona, for example, Mohave County lists <Ext href={MOHAVE}>fences and block walls not over 7 feet high</Ext> as exempt from a building permit, and states on the same page that all other rules and ordinances still apply. That list covers fences and walls, not golf nets, and your city may set a different limit. Ask your own building department how it classifies a golf net.</p>
          </>
        ),
      },
      {
        id: 'check-before-buying',
        heading: 'What should you check before you buy a golf net?',
        body: (
          <>
            <p>Call or visit your planning or building department and ask these questions:</p>
            <ul>
              <li>Does a golf ball net on poles need a building permit, zoning approval or both?</li>
              <li>Is it treated as a fence, or as another kind of structure?</li>
              <li>What is the maximum height on the side of my lot where the net will go?</li>
              <li>How far from the property line must the poles be?</li>
              <li>If I need more height than the rule allows, is there a variance process?</li>
              <li>What drawings or engineering documents should I submit?</li>
            </ul>
            <p>Then ask your HOA for its architectural guidelines and application form. Write down who you spoke to and when, and ask for important answers in writing.</p>
          </>
        ),
      },
      {
        id: 'hoa-review',
        heading: 'How does an HOA evaluate a golf netting proposal?',
        body: (
          <>
            <p>An HOA usually looks at how the net will change the view from the street, the course and the homes around you. Expect questions about:</p>
            <ul>
              <li><strong>Materials.</strong> Our systems use schedule 40 galvanized steel poles with polyester or nylon netting and a polypropylene rope border.</li>
              <li><strong>Color.</strong> Netting is most often black, beige, white or green, and poles can be powder coated or painted. See <TextLink page={blogPage('golf-netting-color-and-appearance')} navigate={nav}>golf netting color and appearance</TextLink>.</li>
              <li><strong>Pole height.</strong> The net should be as tall as your lot needs and no taller. See <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>how tall a golf ball net should be</TextLink>.</li>
              <li><strong>Placement.</strong> Where the poles stand and how long the run is.</li>
            </ul>
            <p>Our guide to <TextLink page={blogPage('hoa-approval-golf-netting')} navigate={nav}>getting HOA approval for golf netting</TextLink> walks through the application step by step.</p>
          </>
        ),
      },
      {
        id: 'submission-checklist',
        heading: 'What goes in a submission packet for your HOA or city?',
        body: (
          <>
            <p>FirstService Residential, a community management firm, lists <Ext href={FSR}>architectural drawings, material specifications and color samples</Ext> as typical parts of an HOA modification request. A complete packet for a golf net can include:</p>
            <ol>
              <li>A site drawing that shows your property lines, the pole locations, the height and the length of the net.</li>
              <li>An elevation drawing or marked-up photos that show how the net will look from your yard and from the course.</li>
              <li>A sample of the netting and the pole color.</li>
              <li>Material specifications for the poles, netting and border.</li>
              <li>Photos of past golf ball damage, with dates.</li>
              <li>The application form and any fee.</li>
            </ol>
            <p>A city or county may ask for different documents than your HOA, such as details of the pole footings. Confirm the list before you submit.</p>
          </>
        ),
      },
      {
        id: 'what-if-you-skip-it',
        heading: 'What can happen if you build a net without approval?',
        body: (
          <>
            <p>You can be ordered to take it down. In one New Jersey case, a law firm reported that <Ext href={COTZEN}>a judge ruled a homeowner had to remove a 65-foot safety net</Ext> built beside a golf club. The net was apparently about 10 times the height allowed, and the homeowner was sued by borough officials, the club's owners and neighbors.</p>
            <p>That is an unusually tall net in another state, but the lesson applies anywhere. Get the height and the approval settled before any pole goes into the ground. An HOA can also require an unapproved structure to be removed.</p>
          </>
        ),
      },
      {
        id: 'neighbors',
        heading: 'How do you avoid disputes with neighbors over a golf net?',
        body: (
          <ul>
            <li><strong>Talk early.</strong> Tell the neighbors beside you what you are planning and why, before they see poles going up.</li>
            <li><strong>Show a drawing.</strong> A picture of the height and location answers most worries better than a description.</li>
            <li><strong>Protect their view where you can.</strong> A net placed and sized for the actual ball flight is easier to live with than the biggest possible structure.</li>
            <li><strong>Choose colors with care.</strong> Test samples against the background your neighbors will see, not only your own.</li>
          </ul>
        ),
      },
      {
        id: 'how-we-help',
        heading: 'How does Golf Nets Unlimited help with approvals?',
        body: (
          <>
            <p>During a site visit we look at where balls are landing and plan the net around your lot. After a 50% deposit, we provide a site plan for your approval and stay with you through the HOA process with the documentation, drawings and samples your association asks for. We schedule the installation once everything is approved.</p>
            <p>You submit the requests as the property owner, and the city or county has the final word on permits. To see how we work with communities, visit our <TextLink page="hoa" navigate={nav}>HOA golf netting</TextLink> page. For the build itself, see <TextLink page={servicePage('golf-netting-installation')} navigate={nav}>golf netting installation</TextLink>.</p>
          </>
        ),
      },
    ],
  }
}

function lifespanPost(nav: Nav): BlogBody {
  return {
    intro: <>How long does golf netting last? There is no honest single number. The life of a barrier net depends on its material, the sun and wind it faces, how often balls hit it and how well it is looked after. Netting from Golf Nets Unlimited carries a 10-year pro-rated warranty against UV degradation. This guide is for Arizona property owners who have a permanent barrier net or are planning one.</>,
    sections: [
      {
        id: 'what-shortens-life',
        heading: 'What shortens the life of golf barrier netting?',
        body: (
          <>
            <p>A barrier net stays outside all year, so wear adds up from several directions at once:</p>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Factor</th><th>What it does to the net</th></tr></thead>
                <tbody>
                  <tr><td>UV light</td><td>Slowly weakens and fades the fibers</td></tr>
                  <tr><td>Heat</td><td>Adds stress to a net that is already in full sun</td></tr>
                  <tr><td>Wind</td><td>Moves the net and loads the border, cable and poles</td></tr>
                  <tr><td>Ball impact</td><td>Wears the areas that are hit again and again</td></tr>
                  <tr><td>Tension and rubbing</td><td>Chafes the netting where it touches branches, plants or hardware</td></tr>
                </tbody>
              </table>
            </div>
            <p>Two nets of the same age can look very different. A net on a quiet side yard may be in good shape long after one behind a busy tee box shows wear.</p>
          </>
        ),
      },
      {
        id: 'material',
        heading: 'How do material and construction affect net life?',
        body: (
          <>
            <p>Our golf nets are high-performance sports netting made of polyester or nylon, chosen for strong UV ratings, and they typically have a polypropylene rope border. On driving ranges we use 100% knotless polyester.</p>
            <p>UV stabilizers are additives mixed into the fiber to slow the damage sunlight does. Stabilizers slow the damage but do not stop it, so no outdoor net lasts forever.</p>
            <p>When you compare quotes, look past the price. Ask what the fiber is, how it is protected from UV, how the border is built and what the warranty covers. A product name alone does not tell you these things.</p>
          </>
        ),
      },
      {
        id: 'arizona',
        heading: 'Why is the Arizona desert hard on golf netting?',
        body: (
          <>
            <p>Arizona gives outdoor netting long hours of strong sun and very hot summers. Summer storms can bring sudden high winds, dust and falling branches. A net here works in tough conditions for much of the year.</p>
            <p>That is why the whole system matters, not only the netting. The poles, footings, cable and border all have to be suited to the height of the net and to how exposed your site is. Our structures use schedule 40 galvanized steel poles, and the post size goes up with the height of the structure.</p>
          </>
        ),
      },
      {
        id: 'maintenance',
        heading: 'How do you maintain a golf net so it lasts longer?',
        body: (
          <>
            <p>Routine maintenance should not normally be needed on our systems as long as plants are kept well trimmed and away from the net. A few simple habits help you catch problems while they are small:</p>
            <ol>
              <li>Trim shrubs, vines and trees so they do not touch or push on the net.</li>
              <li>Walk the length of the net after storms and high winds.</li>
              <li>Look closely once a year at the netting, the border, the cable and the base of each pole.</li>
              <li>Remove branches or debris caught in the mesh without pulling hard on the netting.</li>
              <li>Take photos from the same spots each time, so changes are easy to see.</li>
            </ol>
            <p>Sport Systems, a Canadian netting company, also recommends checking <Ext href={SPORTSYS}>for damage from wind, trees and debris, that poles still stand upright, and that net borders are still properly attached to the cabling</Ext>.</p>
            <Fig
              src="/images/optimized/gallery-09-760.jpg"
              alt="Tall golf barrier netting on steel poles behind a home, seen from the fairway"
              caption="A rear boundary net in full sun. Check the netting, the border and the pole bases at least once a year."
            />
          </>
        ),
      },
      {
        id: 'warning-signs',
        heading: 'What are the signs your golf net needs replacing?',
        body: (
          <>
            <ul>
              <li><strong>Fading.</strong> Color that has clearly washed out can point to sun damage.</li>
              <li><strong>Brittle or stiff twine.</strong> Netting that feels dry or breaks easily has lost strength.</li>
              <li><strong>Sagging.</strong> Loose netting or a drooping cable leaves gaps that a ball can find.</li>
              <li><strong>Tears in many places.</strong> Scattered holes suggest the material as a whole is worn.</li>
              <li><strong>Balls getting through.</strong> If balls now reach areas the net used to protect, inspect it right away.</li>
            </ul>
            <p>Do not climb a pole or a ladder against a net to check it. If something high up looks wrong, take a photo from the ground and ask an installer to look.</p>
          </>
        ),
      },
      {
        id: 'repair-or-replace',
        heading: 'Should you repair or replace a worn golf net?',
        body: (
          <>
            <p>Repair local damage, such as one cut from a fallen branch. Replace the netting when fading, brittleness or tears appear across much of the run. If the poles are still sound, a new net can usually go on the existing structure, which avoids building again from the ground up.</p>
            <p>Our guide on <TextLink page={blogPage('golf-net-repair-or-replacement')} navigate={nav}>golf net repair or replacement</TextLink> has a simple decision table, and our <TextLink page={servicePage('golf-net-replacement-repair')} navigate={nav}>golf net replacement and repair</TextLink> page explains the service. To see how a replacement compares with a new system, read <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>what golf ball netting costs for a home</TextLink>.</p>
          </>
        ),
      },
      {
        id: 'warranty-questions',
        heading: 'What warranty questions should you ask your installer?',
        body: (
          <>
            <ul>
              <li>Does the warranty cover the netting, the structure or both?</li>
              <li>How long does each part last under the warranty, and is it pro-rated?</li>
              <li>Is UV degradation covered?</li>
              <li>Is wind, storm or impact damage excluded?</li>
              <li>What maintenance do I have to do to keep the warranty?</li>
              <li>Who does the work if something fails?</li>
            </ul>
            <p>Golf Nets Unlimited gives a 1-year warranty on material and workmanship for new structures, and the netting carries a 10-year pro-rated warranty against UV degradation. A warranty is a promise about defects and coverage, not a prediction of the exact day a net will wear out. More answers are on our <TextLink page="faq" navigate={nav}>golf netting FAQs</TextLink> page.</p>
          </>
        ),
      },
    ],
  }
}

function poolPost(nav: Nav): BlogBody {
  return {
    intro: <>The most reliable way to protect a pool from golf balls is to stop them before they reach it, usually with a barrier net on poles along the side that faces the course. A patio or seating area under a roof may only need net infill panels. This guide is for homeowners with a pool, lanai or outdoor kitchen on or near a golf course.</>,
    sections: [
      {
        id: 'why-at-risk',
        heading: 'Why are pools, lanais and outdoor kitchens at risk?',
        body: (
          <>
            <p>They usually sit at the back of the house, which on a golf course lot is the side that faces the fairway. Homes beside a tee, at a bend in the fairway or in line with a landing area tend to take the most hits. A slice curves the ball to one side and a hook curves it to the other, so a shot that starts out straight can still finish in your yard.</p>
            <p>These are also the places where people stay for a while. Someone swimming, cooking or sitting down to eat is not watching the tee. That makes safety a stronger reason to act than the cost of a broken tile or a dented grill.</p>
          </>
        ),
      },
      {
        id: 'screens-and-fences',
        heading: 'Will a pool screen or privacy fence stop golf balls?',
        body: (
          <>
            <p>Do not count on it. A rescreening company in Florida writes that a pool cage screen <Ext href={POOL_SCREEN}>can sometimes slow, redirect or catch a golf ball, but performance cannot be guaranteed</Ext>, and that a fast-moving ball can still stretch, tear or dislodge the screen. Ordinary insect screen is made to keep bugs out, not to take golf ball impacts.</p>
            <p>A privacy fence or wall has a different limit. It can stop a low ball, but balls that are still in the air pass over the top. If you find balls in the pool, they have already cleared whatever is at your boundary.</p>
          </>
        ),
      },
      {
        id: 'options',
        heading: 'What are your options for golf ball protection around a pool?',
        body: (
          <>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Option</th><th>Where it fits</th><th>What to keep in mind</th></tr></thead>
                <tbody>
                  <tr><td>Barrier net on poles</td><td>Open pools and yards that face the course</td><td>Covers the widest area and needs approval for the height</td></tr>
                  <tr><td>Net infill panels</td><td>Covered patios, lanais and archways</td><td>Protects only the openings the panels cover</td></tr>
                  <tr><td>Overhead netting</td><td>Small areas where balls drop in from above</td><td>Needs supports, and leaves and debris can collect on it</td></tr>
                  <tr><td>Golf ball resistant screen</td><td>Existing pool cages and screened lanais</td><td>Ask for impact data, and have the frame checked too</td></tr>
                  <tr><td>Retractable screen or shade</td><td>A single opening used part of the time</td><td>Protects only while it is down, so confirm it is rated for golf balls</td></tr>
                </tbody>
              </table>
            </div>
            <p>Netting is what we build. Our <TextLink page={servicePage('window-patio-golf-ball-protection')} navigate={nav}>window and patio golf ball protection</TextLink> covers panels, and our <TextLink page="homeowners" navigate={nav}>residential golf netting</TextLink> page covers full systems.</p>
          </>
        ),
      },
      {
        id: 'pool-cage-and-lanai',
        heading: 'How do you protect a pool cage or a lanai?',
        body: (
          <>
            <p>With a pool cage, you are protecting both the people inside and the enclosure itself. A net placed outside the cage, on the course side, stops balls before they hit the screen or the frame. It needs to stand high and wide enough to cover the flight path, not only the door or the panel that was damaged last.</p>
            <p>On a covered lanai, net infill panels can fit into the openings. For one home, we attached net panels to decorative archways to protect the windows and the seating area under a covered patio. Panels like these add no poles to the yard, but they leave the pool deck beyond them uncovered.</p>
            <Fig
              src="/images/optimized/patio-infill-760.jpg"
              alt="Golf ball netting panels fitted into the archways of a covered patio"
              caption="Net infill panels in the archways of a covered patio."
              height={505}
            />
          </>
        ),
      },
      {
        id: 'outdoor-kitchen',
        heading: 'How do you protect an outdoor kitchen from golf balls?',
        body: (
          <>
            <p>Start with where the cook stands. A grill, a counter and a bar are used by people who often have their backs to the course. Note which direction balls arrive from, then plan the net to cross that path.</p>
            <p>Keep netting well away from grills, fire pits and other heat sources. Synthetic netting can melt or burn. If the kitchen is under a roof, panels in the open side may be enough. If it is out in the open, a pole-mounted net farther from the cooking area is usually the better choice.</p>
          </>
        ),
      },
      {
        id: 'coverage',
        heading: 'How much netting coverage does a backyard pool need?',
        body: (
          <>
            <p>It depends on your distance from the tee, the angle the balls arrive from, the slope of the land and what you want covered. A ball is highest in the middle of its flight and coming down farther out, so two homes on the same hole can need different heights. Our guide to <TextLink page={blogPage('how-tall-should-golf-ball-netting-be')} navigate={nav}>golf ball netting height</TextLink> explains how this works.</p>
            <p>Keep a short record before your site visit: where each ball landed, what it hit and the time of day. A few weeks of notes shows a pattern that a single broken item cannot.</p>
          </>
        ),
      },
      {
        id: 'view-and-hoa',
        heading: 'How do you keep the view and meet HOA standards?',
        body: (
          <>
            <p>Our nets are built to be looked through, much like a window screen. Netting is most often black, beige, white or green, and poles can be powder coated or painted to match your home or your HOA's requirements. Our guide to <TextLink page={blogPage('golf-netting-color-and-appearance')} navigate={nav}>golf netting color and appearance</TextLink> shows how to choose.</p>
            <p>Get approval before anything is built, and ask your city or county whether a permit is needed. A net near a pool must not replace or weaken a required pool barrier, so raise that point with the building department as well. For general window and patio advice, see <TextLink page={blogPage('protect-windows-patio-from-golf-balls')} navigate={nav}>how to protect windows, patios and pools from golf balls</TextLink>.</p>
          </>
        ),
      },
      {
        id: 'safety-and-upkeep',
        heading: 'What safety and seasonal maintenance does a pool net need?',
        body: (
          <>
            <ul>
              <li><strong>Keep plants trimmed.</strong> Shrubs and trees should not touch or push on the net.</li>
              <li><strong>Check after storms.</strong> Look for tears, a loose border, a sagging cable or a leaning pole.</li>
              <li><strong>Fix small holes early.</strong> A ball that finds a gap goes straight through.</li>
              <li><strong>Do not let children climb it.</strong> A barrier net is made to stop golf balls, not to hold people.</li>
              <li><strong>Stay alert.</strong> No net covers every possible shot, so take care when golfers are playing nearby.</li>
            </ul>
          </>
        ),
      },
    ],
  }
}

function courseCostPost(nav: Nav): BlogBody {
  return {
    intro: <>Golf barrier netting installation cost for a course or driving range is set by the height and length of the net, the poles and footings, the ground they stand in, wind loads and what you can reuse. Because these differ on every site, a reliable price comes from a quote for your property, not from a flat rate per foot. This guide is for superintendents, facility owners and capital planners who are building a project budget.</>,
    sections: [
      {
        id: 'cost-drivers',
        heading: 'What drives golf barrier netting installation cost?',
        body: (
          <>
            <div className="gn-table-wrap">
              <table className="gn-table">
                <thead><tr><th>Cost driver</th><th>Why it changes the price</th></tr></thead>
                <tbody>
                  <tr><td>Barrier height</td><td>Taller nets need larger poles, deeper support and more netting</td></tr>
                  <tr><td>Linear footage</td><td>More length means more netting, poles, cable and labor</td></tr>
                  <tr><td>Pole material</td><td>Steel and wood differ in supply cost, handling and upkeep</td></tr>
                  <tr><td>Footings</td><td>Pole height and soil decide how each pole has to be set</td></tr>
                  <tr><td>Soil and terrain</td><td>Rock, caliche, sand and slopes can slow drilling and placement</td></tr>
                  <tr><td>Wind loads</td><td>Exposed sites may need stronger poles, footings or closer spacing</td></tr>
                  <tr><td>Site access</td><td>Equipment may have to reach poles without damaging turf or irrigation</td></tr>
                </tbody>
              </table>
            </div>
            <p>Height and length work together. Adding height along a long boundary raises the cost of every pole in the run, so it pays to know where extra height is really needed. Our <TextLink page={blogPage('driving-range-netting-guide')} navigate={nav}>driving range netting guide</TextLink> explains what the sides, the end and the boundaries of a range each have to do.</p>
          </>
        ),
      },
      {
        id: 'poles',
        heading: 'Should you budget for steel poles or wood poles?',
        body: (
          <>
            <p>We build with both, and the right choice depends on your site. Weigh the full life of the structure, not only the purchase price:</p>
            <ul>
              <li><strong>Steel.</strong> Our steel poles are schedule 40 galvanized steel, and the post size goes up with the height of the structure. They can be powder coated or painted.</li>
              <li><strong>Wood.</strong> Wood poles can suit some courses and locations. Ask how the pole is treated, how it will be inspected and how it behaves in your climate.</li>
            </ul>
            <p>In either case, ask who designs the poles and footings, and what wind conditions the design assumes.</p>
          </>
        ),
      },
      {
        id: 'new-or-renet',
        heading: 'What is the difference between a new installation and re-netting existing poles?',
        body: (
          <>
            <p>A new installation includes design, poles, footings, cable, netting and labor. Re-netting keeps the structure and replaces the net and related hardware, so it can cost much less when the poles are sound.</p>
            <p>Sound is the important word. Have the poles checked for lean, corrosion, rot and movement at the base before you budget for a net only. A new net can also load an old structure differently if its height, mesh or material changes. See <TextLink page={blogPage('golf-net-repair-or-replacement')} navigate={nav}>golf net repair or replacement</TextLink> for what to check, or <TextLink page={servicePage('golf-netting-only')} navigate={nav}>order the netting only</TextLink> if your own crew will hang it.</p>
          </>
        ),
      },
      {
        id: 'materials-and-labor',
        heading: 'How do netting, hardware and labor add up in a bid?',
        body: (
          <>
            <p>Ask for a bid that separates the main parts, so you can see what you are paying for:</p>
            <ol>
              <li><strong>Netting.</strong> Fiber, mesh size, border and any sewn reinforcement. Our driving range nets are 100% knotless polyester.</li>
              <li><strong>Structure.</strong> Poles, coating and footings, including drilling and concrete where used.</li>
              <li><strong>Hardware.</strong> Cable, anchors, fittings and attachment points.</li>
              <li><strong>Rigging and labor.</strong> Setting poles, hanging the net and working at height.</li>
              <li><strong>Site work.</strong> Equipment access, removal of old material and repair of turf.</li>
            </ol>
            <p>We come on site and install everything from the posts to the nets. For cart paths and similar areas, we often use black polyester 7/8 inch netting on a black steel structure.</p>
            <Fig
              src="/images/optimized/cart-path-760.jpg"
              alt="Black golf netting on black steel frames along both sides of a golf course cart path"
              caption="Cart path protection: black netting on a black steel structure."
            />
          </>
        ),
      },
      {
        id: 'engineering-and-permits',
        heading: 'How do engineering, permits and lead time affect the budget?',
        body: (
          <>
            <p>A tall barrier catches the wind, so ask early whether your project needs stamped engineering drawings, a soils report or a building permit. Requirements differ from one city or county to the next. These items cost money and take time, so they belong in the budget from the start.</p>
            <p>Lead time matters too. Our netting is custom made, so ask for the fabrication time together with the price. Then plan the installation around tournaments, peak season and turf work, so you lose as little playing time as possible.</p>
          </>
        ),
      },
      {
        id: 'compare-bids',
        heading: 'How should facility managers compare contractor bids?',
        body: (
          <>
            <p>A lower total can simply mean less is included. Put each bid side by side and check the same points:</p>
            <ul>
              <li>Net height, length, material, mesh size and border.</li>
              <li>Pole material, size, spacing, coating and footing depth.</li>
              <li>The wind and soil assumptions behind the design.</li>
              <li>Who handles drawings, engineering and permits.</li>
              <li>What happens if drilling hits rock or buried lines.</li>
              <li>Removal and disposal of the old net or poles.</li>
              <li>Warranty terms for the netting and for the structure.</li>
              <li>Proof of license and insurance.</li>
            </ul>
            <p>Golf Nets Unlimited is a division of Nets Unlimited, Inc., a licensed, bonded and insured contractor (AZ ROC #236070). New structures carry a 1-year warranty on material and workmanship, and our netting carries a 10-year pro-rated warranty against UV degradation.</p>
          </>
        ),
      },
      {
        id: 'request-a-quote',
        heading: 'What should you send with a request for a quote?',
        body: (
          <>
            <p>The more a contractor knows before the site visit, the closer the first budget figure will be. Gather what you can:</p>
            <ul>
              <li>A site plan or aerial image with the proposed net line marked.</li>
              <li>The approximate length, and the areas you need to protect beyond the line.</li>
              <li>Where balls are leaving the property now, with photos.</li>
              <li>The age, material and condition of any existing poles and netting.</li>
              <li>Any soil report, survey or drawings of buried irrigation and utility lines.</li>
              <li>Your preferred schedule and the dates when work cannot take place.</li>
            </ul>
            <p>You do not need every item to start. Call us with what you have, and we can talk through budget by phone before anyone visits.</p>
          </>
        ),
      },
      {
        id: 'protect-the-investment',
        heading: 'How do you protect the investment after installation?',
        body: (
          <>
            <p>Put inspections on the maintenance calendar from the first day. Walk the run after high winds, do a closer check before your busiest season, and keep trees and shrubs away from the net. Sport Systems, a Canadian netting company, recommends checking <Ext href={SPORTSYS}>for damage from wind, trees and debris, that poles still stand upright, and that net borders are still properly attached to the cabling</Ext>.</p>
            <p>Keep a log with dates and photos. It helps you repair small problems early and forecast when the net will need replacing, so the expense does not arrive as a surprise. If you manage a residential lot instead of a facility, our <TextLink page={blogPage('golf-ball-netting-cost')} navigate={nav}>home golf netting cost guide</TextLink> is the better starting point. For examples of course work, visit our <TextLink page="driving-range" navigate={nav}>driving range and golf course netting</TextLink> page.</p>
          </>
        ),
      },
    ],
  }
}
