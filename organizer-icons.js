// Organizer registry — the ONE curated organizer list shared by this
// page and the app (the app's copy is generated from this file by
// tools/gen_organizer_registry.py in the app project; regenerate it
// whenever this file changes so the two surfaces can't drift).
//
// v43 (Nov 15, 2026): event-card icons. v47: "More from this
// organizer" matching. v48 (Dec 13, 2026): the organizer directory —
// every entry gets a directory card (name, area, links, upcoming
// markets); seeded from the organizers already named on listings,
// and new Submit-an-Event submitters join on approval.
//
// Fields: `match` is the lowercase string looked up in an event's
// title + description; `name` is the display name; `area` is the
// home town/area (most common city of their listed markets);
// `website`/`facebook`/`instagram`/`tiktok` are full URLs, only
// ever filled from the organizer's own published links or their
// form answers — never guessed; `icon` is a logo in icons/.
//
// CARD-ICON RULE (Paul, Nov 15, 2026): a logo on EVENT CARDS is a
// perk ONLY for organizers who submitted through the Submit an
// Event form — that is what `cardIcon: true` means. Directory cards
// may show a sourced logo for any listed organizer, but event cards
// keep the OVE badge fallback for everyone without cardIcon.
// Logo source order: the organizer's own website icon first, then
// Instagram, then Facebook (only when it is actually a logo).
// NO personal photos / faces, ever — anything unusable stays on
// the initials/badge fallback.
window.ORGANIZER_ICONS = [
  { match: 'marie bestie', name: 'Marie Bestie', area: 'Port Perry',
    facebook: 'https://www.facebook.com/Mariebeddaoui' },
  { match: 'costa crafted events', name: 'Costa Crafted Events', area: 'Belleville · Cobourg' },
  { match: 'georgian sunset events', name: 'Georgian Sunset Events', area: 'Owen Sound' },
  { match: 'all things holiday', name: 'All Things Holiday', area: 'Whitby',
    instagram: 'https://www.instagram.com/northpoleholidaymarket/' },
  { match: 'f a f festival ontario', name: 'F.A.F Festival Ontario', area: 'Across Ontario',
    website: 'https://faffestival.com', icon: 'icons/faf-festival.png' },
  { match: 'picks and giggles', name: 'Picks and Giggles', area: 'Ajax',
    website: 'https://picksandgiggles.com',
    instagram: 'https://www.instagram.com/picksandgiggles/',
    tiktok: 'https://www.tiktok.com/@picksandgiggles',
    icon: 'icons/picks-and-giggles.png', cardIcon: true },
  { match: 'the makers market', name: 'The Makers Market', area: 'North Bay' },
  { match: 'toploaders anonymous', name: 'Toploaders Anonymous', area: 'Fonthill' },
  { match: 'made by me market', name: 'Made by Me Market', area: 'Peterborough',
    website: 'https://booksbycher.weebly.com' },
  { match: 'the grateful market', name: 'The Grateful Market', area: 'Toronto' },
  { match: 'toronto dark arts market', name: 'Toronto Dark Arts Market', area: 'Toronto' },
  { match: 'a-z events', name: 'A-Z Events', area: 'Watford',
    website: 'https://azeventsswo.wixsite.com/a-zevents',
    facebook: 'https://www.facebook.com/azeventsswo',
    instagram: 'https://www.instagram.com/azevents.swo/',
    tiktok: 'https://www.tiktok.com/@azevents.swo',
    icon: 'icons/a-z-events.png', cardIcon: true },
  { match: 'stefsea', name: 'Stefsea Co.', area: 'Burlington',
    icon: 'icons/stefsea-co.png', cardIcon: true },
  { match: 'signatures shows', name: 'Signatures Shows', area: 'Ottawa',
    website: 'https://signatures.ca' },
  { match: 'diva squared', name: 'Diva Squared', area: 'Toronto' },
  { match: 'the lodge on queen', name: 'The Lodge on Queen', area: 'Toronto' },
  { match: 'port perry social co', name: 'Port Perry Social Co', area: 'Port Perry' },
  { match: 'octozone', name: 'OctoZone', area: 'Toronto' },
  { match: 'something new', name: 'Something New', area: 'Hamilton' },
  { match: 'casey house', name: 'Casey House', area: 'Fonthill' },
  { match: 'fanfare markets', name: 'Fanfare Markets', area: 'London' },
  { match: 'eleven eleven events', name: 'Eleven Eleven Events', area: 'London',
    website: 'https://www.elevenelevenevents.ca' },
  { match: 'this great city business network', name: 'This Great City Business Network', area: 'Ancaster' },
  { match: 'plantfest ontario', name: 'PlantFest Ontario', area: 'Whitby' },
  { match: 'souq fest events', name: 'Souq Fest Events', area: 'Mississauga' },
  { match: 'serenity guinea pig and friends rescue', name: 'Serenity Guinea Pig & Friends Rescue', area: 'Hamilton' },
  { match: 'stories and sweets', name: 'Stories and Sweets Inc', area: 'Ottawa',
    website: 'https://storiesandsweets.ca', icon: 'icons/stories-and-sweets.png' },
  { match: 'fancon niagara', name: 'FanCon Niagara', area: 'Fort Erie' },
  { match: 'cogsworths corner', name: 'Cogsworth\'s Corner', area: 'Hamilton' },
  { match: 'mhh events and entertainment', name: 'MHH Events & Entertainment', area: 'Dorchester' },
  { match: 'casselman community fundraising', name: 'Casselman Community Fundraising', area: 'Casselman' },
  { match: 'wienerfest', name: 'Wienerfest', area: 'Burford',
    website: 'https://www.wienerfest.ca',
    instagram: 'https://www.instagram.com/wienerfestburford',
    icon: 'icons/wienerfest.png', cardIcon: true },
  { match: 'leamington district agricultural society', name: 'Leamington District Agricultural Society', area: 'Leamington',
    website: 'https://ldasfair.weebly.com/vendors.html', cardIcon: true },
  { match: 'vendor to vendor markets', name: 'Vendor to Vendor Markets', area: 'Ingersoll',
    website: 'https://iron-maiden-weldworks.square.site/vendor-applications',
    facebook: 'https://www.facebook.com/people/Vendor-to-Vendor-Markets/61597714794735/',
    icon: 'icons/vendor-to-vendor-markets.png', cardIcon: true },
  { match: 'willow & wildflower', name: 'Willow & Wildflower Events', area: 'Whitby',
    facebook: 'https://www.facebook.com/profile.php?id=61593940340848',
    instagram: 'https://www.instagram.com/willowandwildflowerevents/',
    icon: 'icons/willow-and-wildflower.png', cardIcon: true }
];
