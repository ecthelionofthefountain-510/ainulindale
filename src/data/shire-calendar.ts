/**
 * The Shire's calendar, and what befell on its days. Dates are read by the same
 * number as ours (22 September is 22 Halimath), as readers have always kept them,
 * rather than shifted by the few days the two reckonings lie apart.
 */
const MONTHS = [
  'Afteryule', 'Solmath', 'Rethe', 'Astron', 'Thrimidge', 'Forelithe',
  'Afterlithe', 'Wedmath', 'Halimath', 'Winterfilth', 'Blotmath', 'Foreyule',
];
const WEEKDAYS = ['Sunday', 'Monday', 'Trewsday', 'Hevensday', 'Mersday', 'Highday', 'Sterday'];
const OUR_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const OUR_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export interface ShireEvent {
  year: string;
  text: string;
}

/** By our month and day, "MM-DD". */
const EVENTS: Record<string, ShireEvent[]> = {
  '01-03': [{ year: '1892', text: 'John Ronald Reuel Tolkien is born in Bloemfontein. Raise a glass at nine this evening: “The Professor!”' }],
  '01-08': [{ year: 'T.A. 3019', text: 'The Company of the Ring comes to Hollin, where the Elven-smiths once lived.' }],
  '01-11': [{ year: 'T.A. 3019', text: 'Snow falls on Caradhras, and the mountain will not let the Company pass.' }],
  '01-13': [{ year: 'T.A. 3019', text: 'At nightfall the Company stands before the West-gate of Moria, looking for the word that opens it.' }],
  '01-15': [{ year: 'T.A. 3019', text: 'Gandalf holds the Bridge of Khazad-dûm against the Balrog, and falls. The others come weeping into the sunlight.' }],
  '01-16': [{ year: '2020', text: 'Christopher Tolkien dies, who spent his life bringing his father’s unfinished tales to us.' }],
  '01-17': [{ year: 'T.A. 3019', text: 'The Company comes at evening to Caras Galadhon, the city of trees.' }],
  '01-25': [{ year: 'T.A. 3019', text: 'On the peak of Zirakzigil Gandalf throws down the Balrog, and his own life goes with it.' }],
  '02-14': [{ year: 'T.A. 3019', text: 'Frodo and Sam look into the Mirror of Galadriel. Far away, on a bare mountain-top, Gandalf returns to life.' }],
  '02-16': [{ year: 'T.A. 3019', text: 'The Company says farewell to Lórien and goes down the Great River in grey boats.' }],
  '02-23': [{ year: 'T.A. 3019', text: 'Orcs shoot at the boats by night near the rapids of Sarn Gebir.' }],
  '02-25': [{ year: 'T.A. 3019', text: 'The boats pass between the Argonath, the great stone kings of old.' }],
  '02-26': [{ year: 'T.A. 3019', text: 'The Fellowship is broken. Boromir falls defending Merry and Pippin, and Frodo and Sam go on alone.' }],
  '02-28': [{ year: 'T.A. 3019', text: 'Éomer and his Riders overtake the Orcs at the edge of Fangorn.' }],
  '03-01': [
    { year: 'T.A. 3019', text: 'In Fangorn, Aragorn, Legolas and Gimli meet an old man in white, and find it is Gandalf.' },
    { year: 'T.A. 2931', text: 'Aragorn, son of Arathorn, is born.' },
  ],
  '03-02': [{ year: 'T.A. 3019', text: 'Gandalf wakes King Théoden from his long gloom. The same day the Ents march on Isengard.' }],
  '03-03': [{ year: 'T.A. 3019', text: 'The Battle of the Hornburg begins as the storm breaks over Helm’s Deep.' }],
  '03-05': [{ year: 'T.A. 3019', text: 'Saruman speaks from the balcony of Orthanc, and Gandalf breaks his staff.' }],
  '03-07': [{ year: 'T.A. 3019', text: 'Faramir brings Frodo to Henneth Annûn, the refuge behind the waterfall.' }],
  '03-08': [{ year: 'T.A. 3019', text: 'At daybreak Aragorn takes the Paths of the Dead.' }],
  '03-09': [{ year: 'T.A. 3019', text: 'Gandalf and Pippin ride into Minas Tirith on Shadowfax.' }],
  '03-10': [{ year: 'T.A. 3019', text: 'The Dawnless Day. Darkness comes out of Mordor, and the sun does not rise.' }],
  '03-11': [{ year: 'T.A. 3019', text: 'Gollum finds Frodo and Sam asleep, and for a moment he very nearly repents.' }],
  '03-12': [{ year: 'T.A. 3019', text: 'Gollum leads Frodo into Shelob’s lair.' }],
  '03-13': [{ year: 'T.A. 3019', text: 'Frodo is taken by the Orcs of Cirith Ungol. In the south Aragorn wins the black ships at Pelargir.' }],
  '03-14': [{ year: 'T.A. 3019', text: 'Sam finds Frodo in the Tower of Cirith Ungol.' }],
  '03-15': [{ year: 'T.A. 3019', text: 'The Battle of the Pelennor Fields. The horns of Rohan come at dawn, and the Witch-king is slain.' }],
  '03-17': [{ year: 'T.A. 3019', text: 'War in the North too: King Brand and King Dáin Ironfoot fall in the Battle of Dale.' }],
  '03-18': [{ year: 'T.A. 3019', text: 'The Host of the West sets out from Minas Tirith for the Black Gate.' }],
  '03-22': [{ year: '1916', text: 'Ronald Tolkien marries Edith Bratt, his Lúthien.' }],
  '03-24': [{ year: 'T.A. 3019', text: 'Frodo and Sam come to the foot of Mount Doom.' }],
  '03-25': [
    { year: 'T.A. 3019', text: 'The Ring goes into the Fire, and Sauron falls. In Gondor the new year has begun on this day ever since.' },
    { year: 'S.R. 1421', text: 'Elanor the Fair is born, the first child of Sam and Rose.' },
  ],
  '03-28': [{ year: 'T.A. 3019', text: 'Celeborn crosses the Anduin, and the destruction of Dol Guldur begins.' }],
  '04-06': [{ year: 'T.A. 3019', text: 'Celeborn and Thranduil meet in the midst of Mirkwood, and the forest is given a new name.' }],
  '04-08': [{ year: 'T.A. 3019', text: 'Frodo and Sam are honoured before the whole host on the Field of Cormallen.' }],
  '04-12': [{ year: 'T.A. 3018', text: 'Gandalf comes back to Hobbiton, with grave news about a ring.' }],
  '05-01': [
    { year: 'T.A. 3019', text: 'Aragorn is crowned King Elessar before the gates of Minas Tirith.' },
    { year: 'S.R. 1420', text: 'Sam marries Rose Cotton.' },
  ],
  '05-08': [{ year: 'T.A. 3019', text: 'Éomer and Éowyn ride home to Rohan.' }],
  '06-14': [{ year: 'T.A. 3019', text: 'Arwen comes to Edoras with her brothers, on her way to Minas Tirith.' }],
  '06-20': [{ year: 'T.A. 3018', text: 'Sauron attacks Osgiliath, and the War of the Ring begins in earnest.' }],
  '06-25': [{ year: 'T.A. 3019', text: 'High on the mountain King Elessar finds a sapling of the White Tree.' }],
  '07-01': [{ year: 'T.A. 3019', text: 'On Mid-year’s Day, between June and July, King Elessar marries Arwen in Minas Tirith.' }],
  '07-04': [{ year: 'T.A. 3018', text: 'Boromir sets out from Minas Tirith to seek the answer to a dream.' }],
  '07-10': [{ year: 'T.A. 3018', text: 'Saruman shuts Gandalf up on the pinnacle of Orthanc.' }],
  '07-19': [{ year: 'T.A. 3019', text: 'The funeral escort of King Théoden leaves Minas Tirith.' }],
  '07-29': [{ year: '1954', text: 'The Fellowship of the Ring is published.' }],
  '08-07': [{ year: 'T.A. 3019', text: 'King Théoden comes home to Edoras for the last time.' }],
  '08-10': [{ year: 'T.A. 3019', text: 'Théoden is laid in his mound, and the Riders sing as they circle it.' }],
  '08-18': [{ year: 'T.A. 3019', text: 'The travellers rest at Helm’s Deep. Legolas goes with Gimli to see the Glittering Caves, as he promised.' }],
  '08-22': [{ year: 'T.A. 3019', text: 'At sunset the hobbits take leave of King Elessar.' }],
  '08-28': [{ year: 'T.A. 3019', text: 'On the road north they overtake Saruman, dressed as a beggar.' }],
  '09-02': [{ year: '1973', text: 'J.R.R. Tolkien dies, aged 81. He lies beside Edith in Oxford, under the names Beren and Lúthien.' }],
  '09-15': [{ year: '1977', text: 'The Silmarillion is published.' }],
  '09-18': [{ year: 'T.A. 3018', text: 'In the small hours Gwaihir the eagle carries Gandalf away from Orthanc.' }],
  '09-20': [{ year: 'T.A. 3018', text: 'Théoden lets Gandalf into Edoras, and tells him to take any horse and be gone. He takes Shadowfax.' }],
  '09-21': [
    { year: '1937', text: 'The Hobbit is published. It begins with a hole in the ground.' },
    { year: 'T.A. 3019', text: 'The hobbits come back to Rivendell, and find Bilbo there.' },
  ],
  '09-22': [{ year: 'The Birthday', text: 'Bilbo and Frodo Baggins were both born on this day. In the Shire you give presents on your birthday, so give somebody something.' }],
  '09-23': [{ year: 'T.A. 3018', text: 'Frodo leaves Bag End at dusk, with Sam and Pippin.' }],
  '09-26': [{ year: 'T.A. 3018', text: 'The hobbits lose their way in the Old Forest, and Tom Bombadil finds them.' }],
  '09-28': [{ year: 'T.A. 3018', text: 'Fog on the Barrow-downs. A wight takes the hobbits into its mound.' }],
  '09-29': [
    { year: 'T.A. 3018', text: 'The hobbits reach the Prancing Pony at Bree, where a stranger called Strider is watching them.' },
    { year: 'T.A. 3021', text: 'Frodo and Bilbo sail from the Grey Havens, and Sam goes home.' },
  ],
  '09-30': [{ year: 'T.A. 3018', text: 'Strider leads the hobbits out of Bree and into the wild.' }],
  '10-03': [{ year: 'T.A. 3018', text: 'Gandalf fights the Ringwraiths on Weathertop. The hobbits see the flashes from far off.' }],
  '10-05': [{ year: 'T.A. 3019', text: 'Gandalf and the hobbits leave Rivendell and turn for home.' }],
  '10-06': [{ year: 'T.A. 3018', text: 'The camp below Weathertop is attacked by night, and Frodo is wounded by the Witch-king.' }],
  '10-09': [{ year: 'T.A. 3018', text: 'Glorfindel rides out from Rivendell to look for the Ring-bearer.' }],
  '10-11': [{ year: 'T.A. 3018', text: 'Glorfindel drives the Black Riders from the Bridge of Mitheithel.' }],
  '10-18': [{ year: 'T.A. 3018', text: 'At dusk Glorfindel finds Frodo on the road.' }],
  '10-20': [
    { year: 'T.A. 3018', text: 'Frodo rides for the Ford of Bruinen, and the river rises against the Nine.' },
    { year: '1955', text: 'The Return of the King is published.' },
  ],
  '10-24': [{ year: 'T.A. 3018', text: 'Frodo wakes in Rivendell, with Gandalf beside the bed. Boromir arrives that night.' }],
  '10-25': [{ year: 'T.A. 3018', text: 'The Council of Elrond. “I will take the Ring, though I do not know the way.”' }],
  '10-28': [{ year: 'T.A. 3019', text: 'The hobbits come back to the Prancing Pony, and hear that all is not well at home.' }],
  '10-30': [{ year: 'T.A. 3019', text: 'They reach the Brandywine Bridge after dark, and find it barred.' }],
  '11-01': [{ year: 'T.A. 3019', text: 'The hobbits are arrested at Frogmorton, and find it very funny.' }],
  '11-02': [{ year: 'T.A. 3019', text: 'Merry blows the horn of Rohan in Bywater, and the Shire wakes up.' }],
  '11-03': [{ year: 'T.A. 3019', text: 'The Battle of Bywater, and the end of Saruman on the doorstep of Bag End. The War of the Ring is over.' }],
  '11-11': [{ year: '1954', text: 'The Two Towers is published.' }],
  '11-21': [{ year: '1924', text: 'Christopher Tolkien is born.' }],
  '11-29': [{ year: '1971', text: 'Edith Tolkien dies. Ronald has the name Lúthien cut on her stone.' }],
  '12-25': [{ year: 'T.A. 3018', text: 'At dusk the Company of the Ring leaves Rivendell.' }],
};

const parts = (key: string) => key.split('-').map(Number) as [number, number, number];
const dateOf = (key: string) => {
  const [y, m, d] = parts(key);
  return new Date(y, m - 1, d);
};

/** "30 Foreyule", for a day "2026-12-30". The Shire's months all have thirty days. */
export function shireDate(key: string): string {
  const [, m, d] = parts(key);
  if (m === 12 && d === 31) return '1 Yule';
  if (d === 31) return `The day after 30 ${MONTHS[m - 1]}`;
  return `${d} ${MONTHS[m - 1]}`;
}

export const shireWeekday = (key: string) => WEEKDAYS[dateOf(key).getDay()];

/** "Wednesday 30 December" */
export function ourDate(key: string): string {
  const [, m, d] = parts(key);
  return `${OUR_WEEKDAYS[dateOf(key).getDay()]} ${d} ${OUR_MONTHS[m - 1]}`;
}

export const eventsOn = (key: string): ShireEvent[] => EVENTS[key.slice(5)] ?? [];
