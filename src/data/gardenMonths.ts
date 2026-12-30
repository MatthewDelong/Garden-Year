import type { MonthData, TaskCategory } from '../types';

export const TASK_CATEGORIES: TaskCategory[] = [
  'Fruit & Veg',
  'Flowers & Bulbs',
  'Pruning & Trees',
  'Lawn & Soil',
  'Greenhouse & Tools',
  'Wildlife & Pond',
];

export const GARDEN_MONTHS: MonthData[] = [
  {
    index: 0,
    name: 'January',
    shortName: 'Jan',
    season: 'Winter',
    tagline: 'Dormancy, winter pruning & planning ahead',
    weatherTip:
      'Keep off lawns when frozen or waterlogged to avoid compacting soil and leaving brown footprints on brittle grass.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/january',
    tasks: [
      {
        id: 'jan-prune-apples-pears',
        title: 'Winter prune apple and pear trees',
        detail:
          'Prune free-standing apples and pears while fully dormant to maintain an open, goblet-shaped framework and encourage fruiting spurs. Avoid pruning stone fruits (plums, cherries) in winter due to silver leaf disease risk.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'jan-prune-currants',
        title: 'Prune currants and gooseberries',
        detail:
          'Remove dead, crossing, or low-lying stems on blackcurrants, redcurrants, whitecurrants, and gooseberries to keep bushes open and productive.',
        category: 'Pruning & Trees',
      },
      {
        id: 'jan-plant-bareroot',
        title: 'Plant bare-root trees, shrubs and hedging',
        detail:
          'Provided the soil is neither frozen nor waterlogged, plant dormant bare-root fruit bushes, roses, and deciduous hedging. Heel soil in firmly around the roots.',
        category: 'Pruning & Trees',
      },
      {
        id: 'jan-check-stored-tubers',
        title: 'Inspect stored tubers, bulbs and produce',
        detail:
          'Check stored dahlia, begonia, and canna tubers, as well as stored apples and squash. Remove anything showing mould, soft spots, or shrivelling before rot spreads.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'jan-clean-greenhouse-tools',
        title: 'Clean greenhouse glass, pots and service tools',
        detail:
          'Wash greenhouse glazing to maximise low winter light, scrub seed trays and pots with hot soapy water, and sharpen, oil, and clean secateurs and spades.',
        category: 'Greenhouse & Tools',
      },
      {
        id: 'jan-sow-sweet-peas-indoors',
        title: 'Sow sweet peas and early crops under cover',
        detail:
          'Sow sweet peas in deep root trainers in a cold frame or unheated greenhouse, and start early chillies, aubergines, or broad beans in a heated propagator.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jan-frost-protection',
        title: 'Check frost protection, stakes and pot feet',
        detail:
          'Raise terracotta and ceramic pots onto pot feet so winter rain drains freely and frost cannot crack them. Check fleece wraps and tree ties after winter gales.',
        category: 'Lawn & Soil',
      },
      {
        id: 'jan-feed-birds',
        title: 'Feed garden birds and keep water ice-free',
        detail:
          'Top up feeders with high-energy suet, sunflower hearts, and peanuts, and break ice on bird baths daily so birds have drinking and bathing water.',
        category: 'Wildlife & Pond',
      },
    ],
  },
  {
    index: 1,
    name: 'February',
    shortName: 'Feb',
    season: 'Winter',
    tagline: 'Final winter pruning window & early seed prep',
    weatherTip:
      'Soil is still cold and often wet; warm up veg beds with cloches or fleece before attempting any early outdoor sowings.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/february',
    tasks: [
      {
        id: 'feb-finish-winter-pruning',
        title: 'Finish pruning apples, pears and summer raspberries',
        detail:
          'Complete winter pruning of apples, pears, quinces, and autumn/summer raspberry canes before buds swell and sap begins rising.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'feb-prune-clematis-wisteria',
        title: 'Prune late-summer clematis and wisteria',
        detail:
          'Cut Group 3 (late-flowering) clematis hard back to a pair of strong buds 15–30cm above ground. Shorten wisteria side-shoots to 2–3 buds from the main framework.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'feb-cut-grasses',
        title: 'Cut back deciduous ornamental grasses',
        detail:
          'Trim back bleached winter stems of Miscanthus, Calamagrostis, and deciduous sedges to a few centimetres above the crown before fresh green shoots emerge.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'feb-chit-potatoes',
        title: 'Chit early seed potatoes',
        detail:
          'Stand first and second early seed potatoes rose-end up in egg boxes on a cool, bright, frost-free windowsill to grow sturdy, short green shoots.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'feb-sow-undercover',
        title: 'Sow tomatoes, peppers and aubergines indoors',
        detail:
          'Start heat-loving crops like tomatoes, sweet peppers, chillies, and cucumbers in a heated propagator or warm sunny windowsill.',
        category: 'Fruit & Veg',
      },
      {
        id: 'feb-prep-seedbeds',
        title: 'Clear weeds and mulch veg beds',
        detail:
          'When soil is workable, weed empty beds and fork or spread well-rotted compost or manure onto the surface so worms can incorporate it.',
        category: 'Lawn & Soil',
      },
      {
        id: 'feb-divide-snowdrops',
        title: 'Divide crowded snowdrops "in the green"',
        detail:
          'Just as snowdrop flowers fade and leaves are still green, lift congested clumps with a fork, split into smaller clusters, and replant at the same depth.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'feb-bird-boxes',
        title: 'Clean and put up bird nesting boxes',
        detail:
          'Site new nest boxes 2–4m high facing between north and east, sheltered from prevailing wind and midday sun, before prospecting begins.',
        category: 'Wildlife & Pond',
      },
    ],
  },
  {
    index: 2,
    name: 'March',
    shortName: 'Mar',
    season: 'Spring',
    tagline: 'Spring awakening, rose pruning & first outdoor sowings',
    weatherTip:
      'Wait until soil is crumbly rather than sticky before walking on beds or sowing seeds directly outdoors.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/march',
    tasks: [
      {
        id: 'mar-prune-roses-buddleja',
        title: 'Prune bush roses and summer-flowering shrubs',
        detail:
          'Prune hybrid tea, floribunda, and shrub roses just as new buds swell. Cut back Buddleja davidii and Cornus (dogwood) stems hard for vigorous new growth.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'mar-plant-early-potatoes-onions',
        title: 'Plant early potatoes, shallots and onion sets',
        detail:
          'Plant chitted first-early potatoes in trenches or large bags, and push onion sets and shallots into well-drained soil with just the tips showing.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'mar-direct-sow-hardy-veg',
        title: 'Direct sow hardy vegetables and annuals',
        detail:
          'Once soil warms and crumbles, sow peas, broad beans, parsnips, carrots, beetroot, spinach, and hardy annuals like calendula and nigella.',
        category: 'Fruit & Veg',
      },
      {
        id: 'mar-divide-perennials',
        title: 'Lift and divide overgrown herbaceous perennials',
        detail:
          'Split crowded clumps of summer- and autumn-flowering perennials (like asters, phlox, and heleniums) to rejuvenate growth and fill border gaps.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'mar-plant-supports',
        title: 'Install perennial supports and pea sticks early',
        detail:
          'Put herbaceous hoops, hazel twigs, and obelisks in place while shoots are short so plants grow naturally up through them.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'mar-feed-mulch-borders',
        title: 'Feed shrubs, fruit and mulch borders',
        detail:
          'Sprinkle a balanced slow-release organic fertiliser around fruit trees, roses, and shrubs, then top with a 5–7cm mulch of compost or bark.',
        category: 'Lawn & Soil',
      },
      {
        id: 'mar-first-lawn-cut',
        title: 'Give the lawn its first light cut',
        detail:
          'On a dry day when grass is actively growing, mow with blades set high to tidy winter growth without scalping.',
        category: 'Lawn & Soil',
      },
      {
        id: 'mar-summer-bulbs',
        title: 'Plant summer-flowering bulbs',
        detail:
          'Plant lilies, gladioli, and crocosmia in borders or pots with plenty of grit for drainage.',
        category: 'Flowers & Bulbs',
      },
    ],
  },
  {
    index: 3,
    name: 'April',
    shortName: 'Apr',
    season: 'Spring',
    tagline: 'Rapid spring growth, sowing & frost vigilance',
    weatherTip:
      'April brings sharp temperature swings: ventilate greenhouses on sunny days and keep fleece handy for clear, frosty nights.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/april',
    tasks: [
      {
        id: 'apr-direct-sow-veg',
        title: 'Sow carrots, beetroot, peas, lettuce and spinach',
        detail:
          'Make successional sowings of salads, radishes, peas, carrots, and beetroot outdoors. Cover carrot rows with fine insect mesh against carrot fly.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'apr-sow-tender-undercover',
        title: 'Sow courgettes, squash and tomatoes under cover',
        detail:
          'Sow courgettes, pumpkins, runner beans, and sweetcorn in pots indoors or in a warm greenhouse ready for planting out after May frosts.',
        category: 'Fruit & Veg',
      },
      {
        id: 'apr-plant-maincrop-potatoes',
        title: 'Plant maincrop potatoes',
        detail:
          'Plant maincrop seed potatoes 12–15cm deep, spacing tubers ~35cm apart in rows 75cm apart, ready for earthing up as shoots emerge.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'apr-deadhead-daffodils',
        title: 'Deadhead daffodils and tulips (keep foliage)',
        detail:
          'Snap off spent flower heads so energy goes into the bulb rather than seed, but leave leaves intact for at least 6 weeks until they yellow naturally.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'apr-tie-climbing-roses',
        title: 'Tie in climbing and rambling roses',
        detail:
          'Train new flexible shoots horizontally along wires or trellises to encourage more flowering side-shoots along the length of the stem.',
        category: 'Pruning & Trees',
      },
      {
        id: 'apr-weed-seedlings',
        title: 'Hoe and hand-weed while weeds are small',
        detail:
          'Hoe borders on dry, breezy days so young annual weed seedlings shrivel on the surface before they set seed or compete for moisture.',
        category: 'Lawn & Soil',
      },
      {
        id: 'apr-feed-repair-lawn',
        title: 'Feed the lawn and repair bare patches',
        detail:
          'Apply a spring nitrogen-rich lawn feed if grass is growing strongly, and overseed worn patches while soil moisture is reliable.',
        category: 'Lawn & Soil',
      },
      {
        id: 'apr-greenhouse-vents-frost',
        title: 'Ventilate greenhouses daily and protect blossom',
        detail:
          'Open greenhouse vents on warm mornings to prevent scorching, and drape fleece over early-blossoming fruit trees if frost is forecast.',
        category: 'Greenhouse & Tools',
      },
    ],
  },
  {
    index: 4,
    name: 'May',
    shortName: 'May',
    season: 'Spring',
    tagline: 'Hardening off, the Chelsea Chop & frost-free planting',
    weatherTip:
      'Late frosts can still strike until mid-to-late May across much of the UK—wait until local frost risk passes before planting out tender bedding.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/may',
    tasks: [
      {
        id: 'may-harden-off',
        title: 'Harden off tender plants over 7–10 days',
        detail:
          'Move indoor-raised tomatoes, courgettes, dahlias, and bedding outside during the day and back under cover at night to acclimatise them to sun and wind.',
        category: 'Greenhouse & Tools',
        priority: 'Key',
      },
      {
        id: 'may-plant-out-bedding',
        title: 'Plant out summer bedding, dahlias and cannas',
        detail:
          'Once all risk of frost has passed, plant out tender annuals, baskets, dahlia tubers, and cannas, watering thoroughly to settle roots.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'may-chelsea-chop',
        title: 'Perform the "Chelsea Chop" on late perennials',
        detail:
          'Cut back late-summer perennials like Phlox, Helenium, Echinacea, and Sedum by a third to a half to keep plants compact, prevent flopping, and extend bloom.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'may-earth-up-potatoes',
        title: 'Earth up potato shoots',
        detail:
          'Draw soil up into ridges around emerging potato foliage to protect tender shoots from late frosts and stop developing tubers turning green.',
        category: 'Fruit & Veg',
      },
      {
        id: 'may-sow-beans',
        title: 'Sow French and runner beans',
        detail:
          'Direct sow French and runner beans into warmed soil alongside sturdy canes, or plant out pot-raised plants.',
        category: 'Fruit & Veg',
      },
      {
        id: 'may-prune-spring-shrubs',
        title: 'Prune spring-flowering shrubs after bloom',
        detail:
          'Prune Forsythia, Ribes (flowering currant), and Spiraea right after flowering finishes so new wood has all summer to mature for next spring.',
        category: 'Pruning & Trees',
      },
      {
        id: 'may-tie-climbers',
        title: 'Tie in fast-growing clematis and honeysuckle',
        detail:
          'Guide soft new shoots of clematis, wisteria, and honeysuckle onto supports before they tangle or snap in spring breezes.',
        category: 'Pruning & Trees',
      },
      {
        id: 'may-check-hedges-birds',
        title: 'Check hedges for nesting birds before trimming',
        detail:
          'Inspect hedges carefully for active nests—under UK wildlife law it is an offence to disturb nesting birds, so delay trimming until fledglings leave.',
        category: 'Wildlife & Pond',
        priority: 'Key',
      },
    ],
  },
  {
    index: 5,
    name: 'June',
    shortName: 'Jun',
    season: 'Summer',
    tagline: 'Peak growth, watering routines & early harvests',
    weatherTip:
      'Water pots and baskets daily in warm weather, and give borders a deep soak every few days rather than a light daily sprinkle.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/june',
    tasks: [
      {
        id: 'jun-water-pots-borders',
        title: 'Water containers daily and borders deeply',
        detail:
          'Check hanging baskets and pots every day in dry spells. Water established borders less often but deeply at the root zone to encourage deep rooting.',
        category: 'Lawn & Soil',
        priority: 'Key',
      },
      {
        id: 'jun-pinch-tomatoes',
        title: 'Pinch out side shoots on cordon tomatoes',
        detail:
          'Snap out the small shoots growing in the leaf axils of indeterminate (cordon) tomatoes, and tie main stems loosely to canes.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'jun-feed-tomatoes-pots',
        title: 'Feed tomatoes and pots with high-potash feed',
        detail:
          'Once the first tomato truss sets fruit, start weekly feeds of high-potassium liquid tomato fertiliser on tomatoes, peppers, and flowering containers.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jun-thin-tree-fruit',
        title: 'Thin fruit on apples, pears and plums',
        detail:
          'After the natural "June drop", thin congested clusters to 1–2 fruits per spur (spaced 10–15cm apart) for larger, healthier fruit and to prevent branch snap.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jun-straw-strawberries',
        title: 'Tuck straw under strawberries',
        detail:
          'Slide clean straw or strawberry mats beneath ripening berries to keep fruit off damp soil and reduce slug and grey mould damage.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jun-deadhead-roses',
        title: 'Deadhead roses, sweet peas and summer bedding',
        detail:
          'Snip off faded blooms regularly to direct energy into fresh flower buds rather than seed pods.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'jun-stop-rhubarb-asparagus',
        title: 'Stop harvesting rhubarb and asparagus late in month',
        detail:
          'Cease cutting asparagus around mid-June and rhubarb by late June so crowns can build up energy reserves for next year.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jun-mow-raise-blades',
        title: 'Mow weekly, raising blades in dry spells',
        detail:
          'Raise the mower cutting height during hot, dry weeks so longer grass shades the soil and stays greener.',
        category: 'Lawn & Soil',
      },
    ],
  },
  {
    index: 6,
    name: 'July',
    shortName: 'Jul',
    season: 'Summer',
    tagline: 'Midsummer care, harvesting & summer pruning',
    weatherTip:
      'Water early in the morning or in the evening to minimise evaporation and keep foliage dry overnight.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/july',
    tasks: [
      {
        id: 'jul-water-morning-evening',
        title: 'Water efficiently morning or evening',
        detail:
          'Prioritise newly planted trees, shrubs, containers, and thirsty veg like courgettes and beans during dry heat, using stored rainwater where possible.',
        category: 'Lawn & Soil',
        priority: 'Key',
      },
      {
        id: 'jul-summer-prune-restricted-fruit',
        title: 'Summer prune restricted apples and pears',
        detail:
          'Prune trained cordons, espaliers, and fans by cutting new side-shoots back to 3 leaves above the basal cluster to let sunlight ripen fruit and curb vigour.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'jul-harvest-beans-courgettes',
        title: 'Harvest courgettes, beans and salads often',
        detail:
          'Pick courgettes while small (10–15cm) and harvest French and runner beans every couple of days so plants keep producing.',
        category: 'Fruit & Veg',
        priority: 'Key',
      },
      {
        id: 'jul-lift-garlic-onions',
        title: 'Lift garlic and onions as foliage yellows',
        detail:
          'When leaves turn yellow and flop over, gently lift bulbs with a fork and cure them in a dry, airy spot for 2–3 weeks before storing.',
        category: 'Fruit & Veg',
      },
      {
        id: 'jul-stake-tall-perennials',
        title: 'Stake tall perennials against summer storms',
        detail:
          'Check ties on delphiniums, lilies, and dahlias so heavy flower spikes do not snap in summer downpours or gusts.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'jul-deadhead-feed-dahlias',
        title: 'Deadhead roses and feed dahlias weekly',
        detail:
          'Keep deadheading repeat-flowering roses and dahlias, and continue weekly high-potash liquid feeds for peak summer colour.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'jul-divide-bearded-irises',
        title: 'Cut back oriental poppies and divide bearded irises',
        detail:
          'Cut ragged poppy foliage to the ground for fresh autumn leaves, and lift and divide congested bearded iris rhizomes about 6 weeks after flowering.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'jul-top-up-ponds',
        title: 'Top up ponds and wildlife water dishes',
        detail:
          'Top up evaporation losses with rainwater if available, and thin excessive blanketweed by twirling it out with a cane and leaving it on the bank overnight for wildlife to escape.',
        category: 'Wildlife & Pond',
      },
    ],
  },
  {
    index: 7,
    name: 'August',
    shortName: 'Aug',
    season: 'Summer',
    tagline: 'Late-summer harvests, seed saving & wisteria pruning',
    weatherTip:
      'Keep an eye out for potato and tomato blight during warm, humid spells; lift maincrop potatoes promptly if foliage shows dark spots.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/august',
    tasks: [
      {
        id: 'aug-summer-prune-wisteria',
        title: 'Summer prune wisteria',
        detail:
          'Cut back this year’s long, whippy green wisteria shoots to 5 or 6 leaves from the main stem to tidy growth and encourage flowering spurs.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'aug-cut-raspberry-canes',
        title: 'Cut out fruited summer raspberry canes',
        detail:
          'As soon as summer-fruiting raspberries finish cropping, cut the old brown fruited canes down to ground level and tie in the fresh green canes for next year.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'aug-harvest-main-crops',
        title: 'Harvest tomatoes, sweetcorn, beans and apples',
        detail:
          'Pick ripe tomatoes, sweetcorn (when tassels brown and kernels yield milky juice), and early/mid-season apples. Lift maincrop potatoes before blight strikes.',
        category: 'Fruit & Veg',
      },
      {
        id: 'aug-trim-lavender',
        title: 'Lightly trim lavender after flowering',
        detail:
          'Shear off spent flower stalks and about 2cm of current-year leafy growth to keep bushes compact, taking care never to cut into bare old wood.',
        category: 'Pruning & Trees',
      },
      {
        id: 'aug-collect-seeds',
        title: 'Collect ripe seeds on a dry day',
        detail:
          'Gather dry seedheads from calendula, poppies, aquilegia, and sweet peas into labelled paper envelopes and store in a cool, dry place.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'aug-take-cuttings',
        title: 'Take cuttings of tender perennials',
        detail:
          'Take non-flowering stem cuttings of pelargoniums, salvias, osteospermum, and fuchsias to overwinter in a frost-free spot.',
        category: 'Greenhouse & Tools',
      },
      {
        id: 'aug-order-spring-bulbs',
        title: 'Order spring-flowering bulbs',
        detail:
          'Order daffodils, crocuses, alliums, and tulips now for the best choice of varieties ahead of autumn planting.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'aug-deadhead-water',
        title: 'Keep deadheading and watering containers',
        detail:
          'Maintain watering on dry days and deadhead penstemons, dahlias, and roses to stretch flowering well into autumn.',
        category: 'Flowers & Bulbs',
      },
    ],
  },
  {
    index: 8,
    name: 'September',
    shortName: 'Sep',
    season: 'Autumn',
    tagline: 'Warm-soil planting, lawn renovation & autumn harvests',
    weatherTip:
      'September’s warm soil and returning autumn rain make it one of the best months of the year for planting evergreens and renovating lawns.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/september',
    tasks: [
      {
        id: 'sep-lawn-renovation',
        title: 'Scarify, aerate and repair lawns',
        detail:
          'Rake out thatch, spike compacted areas with a fork, apply autumn lawn feed, and overseed bare patches while soil is still warm.',
        category: 'Lawn & Soil',
        priority: 'Key',
      },
      {
        id: 'sep-plant-evergreens-shrubs',
        title: 'Plant evergreen hedges, trees and shrubs',
        detail:
          'Plant container-grown evergreens, trees, and shrubs now so roots establish deeply in warm soil before winter cold arrives.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'sep-divide-perennials',
        title: 'Divide congested summer perennials',
        detail:
          'Lift and split overgrown hostas, hardy geraniums, and daylilies to reinvigorate clumps and multiply plants.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'sep-plant-spring-bulbs',
        title: 'Plant daffodils, crocuses and hyacinths',
        detail:
          'Get spring bulbs into borders and containers (wait until late October/November for tulips to help avoid tulip fire disease).',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'sep-harvest-apples-potatoes',
        title: 'Harvest apples, pears and maincrop potatoes',
        detail:
          'Pick apples and pears when they part easily with a gentle lift and twist; store only unblemished fruit. Lift remaining maincrop potatoes.',
        category: 'Fruit & Veg',
      },
      {
        id: 'sep-ripen-green-tomatoes',
        title: 'Bring green outdoor tomatoes indoors to ripen',
        detail:
          'As nights cool, pick remaining full-sized green tomatoes and ripen them indoors on a sunny windowsill or in a paper bag with a banana.',
        category: 'Fruit & Veg',
      },
      {
        id: 'sep-sow-winter-veg-green-manure',
        title: 'Sow winter salads, spring cabbage and green manures',
        detail:
          'Sow hardy winter lettuce, lamb’s lettuce, and winter-hardy green manures (like crimson clover or field beans) on cleared veg beds.',
        category: 'Fruit & Veg',
      },
      {
        id: 'sep-net-ponds',
        title: 'Net ponds before autumn leaf fall',
        detail:
          'Stretch fine netting over garden ponds to catch falling leaves before they sink and decay, keeping water clear and oxygenated.',
        category: 'Wildlife & Pond',
      },
    ],
  },
  {
    index: 9,
    name: 'October',
    shortName: 'Oct',
    season: 'Autumn',
    tagline: 'Autumn bulb planting, leaf mould & frost prep',
    weatherTip:
      'Watch forecasts for the first sharp frosts so tender dahlias, cannas, and citrus can be moved under cover in time.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/october',
    tasks: [
      {
        id: 'oct-plant-spring-bulbs',
        title: 'Plant daffodils, crocus, alliums and early tulips',
        detail:
          'Plant spring bulbs at 2–3 times their own depth in free-draining soil; save the bulk of tulip planting for late October or November.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'oct-protect-tender-plants',
        title: 'Lift dahlias and move tender plants under cover',
        detail:
          'Once first frost blackens dahlia foliage, cut stems down and lift tubers to dry and store frost-free. Move pelargoniums and tender exotics into the greenhouse.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'oct-rake-leaf-mould',
        title: 'Clear fallen leaves to make leaf mould',
        detail:
          'Rake leaves off lawns and paths so grass isn’t smothered, and pack damp leaves into wire cages or pierced bin bags to rot into rich leaf mould.',
        category: 'Lawn & Soil',
      },
      {
        id: 'oct-autumn-lawn-feed',
        title: 'Apply autumn lawn feed (low nitrogen, high potash)',
        detail:
          'Finish autumn scarifying and apply a low-nitrogen, potassium-rich autumn feed to strengthen roots against winter wet and cold.',
        category: 'Lawn & Soil',
      },
      {
        id: 'oct-plant-garlic-onions',
        title: 'Plant garlic cloves and overwintering onion sets',
        detail:
          'Plant autumn garlic cloves (pointy end up) and Japanese onion sets in sunny, well-drained soil so winter cold triggers good bulb splitting.',
        category: 'Fruit & Veg',
      },
      {
        id: 'oct-divide-perennials',
        title: 'Divide herbaceous perennials',
        detail:
          'Lift, split, and replant vigorous perennials while soil still retains a little autumn warmth.',
        category: 'Flowers & Bulbs',
      },
      {
        id: 'oct-order-bareroot',
        title: 'Order or plant bare-root trees, roses and fruit',
        detail:
          'Order bare-root stock for late autumn/winter delivery—it is cheaper, plastic-free, and establishes strongly.',
        category: 'Pruning & Trees',
      },
    ],
  },
  {
    index: 10,
    name: 'November',
    shortName: 'Nov',
    season: 'Autumn',
    tagline: 'Tulip planting, bare-root season & winterising',
    weatherTip:
      'Drain outdoor taps and irrigation lines, and insulate the greenhouse before hard November freezes arrive.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/november',
    tasks: [
      {
        id: 'nov-plant-tulips',
        title: 'Plant tulip bulbs',
        detail:
          'November is the prime RHS-recommended month for planting tulips, as cooler soil reduces the risk of tulip fire fungal disease.',
        category: 'Flowers & Bulbs',
        priority: 'Key',
      },
      {
        id: 'nov-plant-bareroot',
        title: 'Plant bare-root trees, shrubs, roses and hedging',
        detail:
          'Plant dormant bare-root stock whenever the ground is not frozen or waterlogged, staking taller trees securely against winter gales.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'nov-winter-prune-trees',
        title: 'Prune deciduous trees, apples and pears',
        detail:
          'Once leaves have dropped and trees are dormant, begin winter pruning of apples, pears, and overgrown deciduous shrubs.',
        category: 'Pruning & Trees',
      },
      {
        id: 'nov-prune-roses-windrock',
        title: 'Prune tall bush roses lightly against wind rock',
        detail:
          'Shorten tall rose stems by about a third to stop winter gales rocking the roots loose in wet soil; do the main prune in spring.',
        category: 'Pruning & Trees',
      },
      {
        id: 'nov-tools-irrigation',
        title: 'Service tools and drain outdoor taps & hoses',
        detail:
          'Clean, sharpen, and oil secateurs, shears, and mowers for winter storage, and disconnect hoses and drain outdoor taps to prevent burst pipes.',
        category: 'Greenhouse & Tools',
        priority: 'Key',
      },
      {
        id: 'nov-insulate-pots-greenhouse',
        title: 'Raise pots on feet and insulate the greenhouse',
        detail:
          'Stand outdoor pots on bricks or pot feet for drainage, and line greenhouse glass with horticultural bubble wrap to retain heat.',
        category: 'Greenhouse & Tools',
      },
      {
        id: 'nov-clear-leaves-ponds',
        title: 'Clear fallen leaves from lawns and pond nets',
        detail:
          'Keep lawns clear of wet leaves to prevent yellow patches and fungal disease, and empty pond netting regularly.',
        category: 'Lawn & Soil',
      },
      {
        id: 'nov-leave-seedheads-wildlife',
        title: 'Leave some perennial seedheads for wildlife',
        detail:
          'Leave attractive seedheads (like teasels, echinacea, and grasses) standing over winter to provide food for birds and shelter for overwintering insects.',
        category: 'Wildlife & Pond',
      },
    ],
  },
  {
    index: 11,
    name: 'December',
    shortName: 'Dec',
    season: 'Winter',
    tagline: 'Winter protection, dormant pruning & next year’s plans',
    weatherTip:
      'Stay off frosted lawns, check greenhouse heaters and fleece wraps during cold snaps, and enjoy planning next year’s crops.',
    rhsUrl: 'https://www.rhs.org.uk/advice/in-month/december',
    tasks: [
      {
        id: 'dec-winter-prune-apples-pears',
        title: 'Winter prune established apple and pear trees',
        detail:
          'Prune dormant apple and pear trees on dry, frost-free days to maintain an open canopy and spur system.',
        category: 'Pruning & Trees',
        priority: 'Key',
      },
      {
        id: 'dec-stay-off-frosted-lawn',
        title: 'Stay off lawns during heavy frosts',
        detail:
          'Frozen grass blades are brittle and snap underfoot, leaving brown footprints that linger until spring growth resumes.',
        category: 'Lawn & Soil',
      },
      {
        id: 'dec-check-frost-protection',
        title: 'Check frost fleeces, pots and greenhouse insulation',
        detail:
          'Verify fleece wraps on tender plants and borderline-hardy evergreens haven’t blown loose, and check greenhouse heaters or thermostats.',
        category: 'Greenhouse & Tools',
        priority: 'Key',
      },
      {
        id: 'dec-check-stored-fruit-tubers',
        title: 'Check stored fruit, veg and tubers for rot',
        detail:
          'Inspect stored apples, potatoes, squashes, and dahlia tubers weekly, removing any rotten specimens immediately.',
        category: 'Fruit & Veg',
      },
      {
        id: 'dec-harvest-winter-veg',
        title: 'Harvest winter leeks, parsnips and Brussels sprouts',
        detail:
          'Dig parsnips and leeks as needed (frost actually sweetens parsnips!), and pick Brussels sprouts from the bottom of the stalk upwards.',
        category: 'Fruit & Veg',
      },
      {
        id: 'dec-bird-feeders-water',
        title: 'Keep bird feeders and unfrozen water topped up',
        detail:
          'Provide high-fat foods and fresh, ice-free water daily—short winter days mean birds need reliable energy sources.',
        category: 'Wildlife & Pond',
      },
      {
        id: 'dec-plan-order-seeds',
        title: 'Plan crop rotations and order seeds',
        detail:
          'Review what thrived or struggled in your monthly notes, map out next year’s vegetable crop rotation, and order seeds early.',
        category: 'Greenhouse & Tools',
      },
    ],
  },
];
