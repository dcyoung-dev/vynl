import type { AlbumSummary } from '../spotify/api';

/** A curated, ordered album selection. Repository-authored: change it by editing this file and deploying. */
export interface Playlist {
  /** Part of the public URL. Keep it stable once published. */
  slug: string;
  title: string;
  description: string;
  /** Display snapshots only. Playback metadata is resolved from Spotify when the listener starts it. */
  albums: readonly AlbumSummary[];
}

type Row = readonly [id: string, name: string, artist: string, totalTracks: number, artworkKey: string];

function album([id, name, artist, totalTracks, artworkKey]: Row): AlbumSummary {
  return {
    id,
    uri: `spotify:album:${id}`,
    name,
    artists: [artist],
    imageUrl: `https://i.scdn.co/image/${artworkKey}`,
    totalTracks,
  };
}

const modernSkaRows: Row[] = [
  ['7jtE0xbYPrmEefrEqKWFha', "The Hand You've Been Dealt", "Joker's Republic", 12, 'ab67616d0000b273aefb1a2c7fb6a49c9d46205c'],
  ['44ASESIE4S1Rw76k8AcRB5', 'Moonflower', 'Flying Raccoon Suit', 13, 'ab67616d0000b27338ba2ace1702ff3a79123f05'],
  ['4r9l0IE5BCE7WUl2f9Jx7e', 'Vending Machine', 'Sad Snack', 9, 'ab67616d0000b27354639539edd0b54d2b5a1f6d'],
  ['2zWSnM4pk3NaTGad8hH78l', 'At Least More Than Half-Way Dead', 'Sgt. Scag', 11, 'ab67616d0000b273b069240261fbd22d8330f16f'],
  ['6Or0QrFbkQ2rkbRJTUoCRz', 'Harmonic Convergence', 'Mega Infinity', 10, 'ab67616d0000b2737b6b5dd577beb99fe357ef15'],
  ['4KQq5k0VTTfRVYqplDihnd', 'Just Devils', 'PWRUP', 12, 'ab67616d0000b273f540297b8d49e417560a0d8c'],
  ['15KlC2f68uX0tH0ccGkI4r', "That's Right!", 'The Agonizers', 10, 'ab67616d0000b273c8f0e81a80a19c60547a2a71'],
  ['582w4ysx1o6rfe291qUciG', 'Treats', 'Poindexter', 10, 'ab67616d0000b273b7a651f64bba5fce52996683'],
  ['3dg4N52mvnw0bOdgakVrWB', 'Disco Lunch', 'The Boy Detective', 10, 'ab67616d0000b2737d80f4c668906b7d4d8b2c6b'],
  ['5pEODhluey5BQStCWB7QlE', 'Work by Day, Skank by Night', 'Swashbuckling Doctors', 11, 'ab67616d0000b2738e364f1c60b03d7819ac0c10'],
];

const bestPunkEmo2026Rows: Row[] = [
  ['50MAcCKr4n9eOA2jPgPZm2', 'Logbook', 'Crash Of Rhinos', 7, 'ab67616d0000b2730b9806ab09ee77fa7db119c6'],
  ['4uSe4VOtRyGa7ogZSeRTTv', 'Nothing To You', 'Start Today', 9, 'ab67616d0000b273eb6b1f5def097474da6386de'],
  ['0KOUxstr7lkocrk2Rq0LVr', 'Keyframe', 'Palette Knife', 10, 'ab67616d0000b273a7c5828c2bdce5e759a9cdf2'],
  ['3UNColIC41CYMlTXK3qGl8', 'Morning Blue', 'Appleseed', 9, 'ab67616d0000b2733575196e1c5e1a187754075f'],
  ['04DDuoCsQipbfl5VhQVwzD', 'Your Version', 'Hew', 11, 'ab67616d0000b273eefd5eff55ae220c93291fb4'],
  ['16bKldUOAJ6ChuDeW4c4wG', 'Bring On The Psychics', 'Quicksand', 10, 'ab67616d0000b2732772db17761e3f7e663fb752'],
  ['70hdn5Yv2a0p3pGyoNBQWc', 'Blurred Away', 'Oakwood', 10, 'ab67616d0000b273666b9185ed532001b23185bc'],
  ['6Xx2GugbRprNzLpleBpepd', 'Still There’s a Glow', 'Sweet Pill', 13, 'ab67616d0000b2736611cc5e8d2f537c708d7469'],
  ['3TFtQB92uZdJiYubiOb7ps', 'Directions', 'Knumears', 10, 'ab67616d0000b2737e121559fd55892273ba9c66'],
  ['3ZLyHzMrcQWGm5CRSy2s0U', 'Kind of Hoping', 'Stars Hollow', 12, 'ab67616d0000b273893f1d9b9beb9777913f0300'],
  ['0PqzFjVtWawwgP4DM3rNUV', 'Between the Sword and the Neck', 'NØ MAN', 10, 'ab67616d0000b27340645fce0ab92017427494de'],
  ['2CENFr9gxUfFTmQ6Juoltj', 'Tales For The Rages', 'Piebald', 13, 'ab67616d0000b273d4dfac1c870799490b0658a2'],
  ['1mficSVPDsJaBQoa5k9fTk', 'No Need To Be Lonely', 'Gladie', 12, 'ab67616d0000b273181525f7f68adae8d1af8a1f'],
  ['5eOAPYE1nsv4BlnapweOpq', 'Bridge of Sacrifice', 'Powerplant', 11, 'ab67616d0000b27367b641cc695b94708ab2abbd'],
  ['7gEAIQDYHY8v1tZI5gluz9', 'Terraform the Afterlife', 'Evil Island', 13, 'ab67616d0000b2737a78ca776b59fbc5796e2029'],
  ['1pJwxjT7wAcMaDa62sKHJ9', 'BLISS', 'Harrison Gordon', 11, 'ab67616d0000b273eb60656266c95e81f38d3f95'],
  ['7taJ0AmKSRDHoyQDCUqarX', 'Sign My Cast', 'Citrus Jr.', 8, 'ab67616d0000b2731b2e54bb9fb6009cf3cf65a9'],
  ['11hZAFYDE9sG2kJtv5x5p0', 'Hymns for the Denial of God', 'Dreamwell', 10, 'ab67616d0000b2738a8de4e1cab10f4ac3c36796'],
  ['5LS1M9xL1LSNfVLvFz3moQ', 'Routines', 'Deer Leap', 8, 'ab67616d0000b273c9f2d828ac7c6177df0e30bb'],
  ['6SpY9zOd1dLWkUOSVi3LFv', 'Everything I Ever Saw', 'The Menzingers', 11, 'ab67616d0000b273165dcfa21e28be4ebc1e7d20'],
  ['08EqB9Whl15UBLnT8TcgKc', 'Alone With Heaven', 'The Saddest Landscape', 16, 'ab67616d0000b27382bbe0cd34625a9d64878240'],
  ['2njmow8kVfBytRC2cUAAkv', 'Under Construction Forever', 'wakelee', 11, 'ab67616d0000b273e4d8cee98b6b3cd9ea874264'],
  ['07NXT7zmWiWL2Lk8baYtKy', 'Weight of the Reality Beneath', 'Train Breaks Down', 10, 'ab67616d0000b2734753ccee88f042246b2cda10'],
  ['78Ymq0pnIrAt7O1ueJFLA9', 'Thread', 'Ostraca', 6, 'ab67616d0000b27351f0a33f1d6363c4cc3569f9'],
  ['6aESxfkQvOIt4KDyO74YvA', 'Permanence', 'FILM', 7, 'ab67616d0000b273e442c52e9e9a6cffcad42df4'],
  ['7cK2pTXJcIC0j12IqTSip2', 'Lost on You', 'Tigers Jaw', 11, 'ab67616d0000b273100ddda181720b5a53763b3c'],
  ['1R9D92vvREtfxAgmxL1AhU', 'Pain Of Truth', 'Pain of Truth', 11, 'ab67616d0000b2732f83b74ff5eaa49471673c52'],
  ['6czdZb41UZqY7bP7IGEGpq', 'July, December', 'Racecourse', 9, 'ab67616d0000b273c42dd0add3f578b0799e066d'],
  ['4DHeXSikXO5IeUA1YKguRT', 'The Last Nail', 'Disfear', 8, 'ab67616d0000b2733ed54c00dd4d5acc6ad72dd1'],
  ['3fhKJU3nUfduKj9YhEAoGf', 'American Football (LP4)', 'American Football', 10, 'ab67616d0000b27359654022fe74df87ff7cf866'],
  ['1mWHUOXoulUP3q8ReXTAkM', "Baby I'll Change", 'Fiddlehead', 3, 'ab67616d0000b2739ba9d7d9afeb5efa5e3e98de'],
  ['4IzQFnaEIseFzvMYgdQvWB', 'Within Dreams', 'Feels Like Heaven', 10, 'ab67616d0000b27343800266e904c0b019a143b4'],
  ['1UCy3IwfcXaz2WTVjYCSZk', 'Future Nausea', 'Spanish Love Songs', 12, 'ab67616d0000b273867ceec64481fd6fde8ef4de'],
  ['336ZRfgCtvRuRPp0THNrYJ', 'How to Count to Five', 'Holidays in United States', 10, 'ab67616d0000b273fb2483ce77c0edaab8aec9eb'],
  ['6dBqqCPNxtdUOJQHfYOycU', 'an exchange of information', 'Oso Oso', 12, 'ab67616d0000b27352bb4573b672d4d78a292484'],
  ['2jfVpSaKBL1aa1jqKHkzst', 'Majority Rule', 'The Ritornello Form', 9, 'ab67616d0000b2737308a01d9cf7aba6a52b487a'],
  ['5wFokgU4mpi34jVo71Zdfe', 'Dead Cold, a Liar', 'Juno Togiak', 13, 'ab67616d0000b2733989607304291e74f2b96c85'],
  ['5vbfeag2sYQY1x22N6W49y', 'Peace In Place', 'Poison The Well', 10, 'ab67616d0000b273f0948613b6d9890cf340e7dc'],
  ['5z68AQ3ZBayUARBTox2qk1', 'Hotwire Trip Switch', 'Prince Daddy & the Hyena', 12, 'ab67616d0000b273260e167fb6fcc53dde647e0c'],
  ['245mQGYp7BRlfIb4RtGr06', 'Modes of Transport', 'Honor Choir', 5, 'ab67616d0000b273d485ef044c25d7b6b89c4152'],
  ['3vUBcLeVjcC2HIztGj0T7F', 'Halcyon Blues', 'Citizen', 11, 'ab67616d0000b273e589e54028ac7b38ba08f6b7'],
  ['0Zv433jFPMYWbdbAe2On25', 'With Love // With Rage', 'Initiate', 5, 'ab67616d0000b27372b0f7f63fa9067607a5c664'],
  ['4L3aQdOW11hKFGRbpkw3wN', 'you made me / skin on linen', 'PISS', 15, 'ab67616d0000b27364dd93c7a3c89fa6dac3f7f6'],
  ['1ZiHuZUECf9saUhmv8vYxm', 'Love Is Not Enough', 'Converge', 10, 'ab67616d0000b2734576b3c0d15b1200011f1dea'],
  ['6lzTD5MBSv7lmxKHVUaXpO', 'Overt', 'popfree', 7, 'ab67616d0000b27365fa585182f22ee868705648'],
  ['2ZOCPqWk1v5UXSBHqOC151', 'WIRED', 'Basement', 12, 'ab67616d0000b273a675d0727fc981040c158baf'],
  ['44isyyACYz1jWZshEBSBAc', "I DON'T WANNA SAY GOODBYE", 'Haywire 617', 9, 'ab67616d0000b2733d180695bc74ab1929c9761a'],
  ['4D1zUsXw30DbfOqY1gVsfT', 'I Built You A Tower', 'Death Cab for Cutie', 11, 'ab67616d0000b2731356b24d48cbabc44384e753'],
  ['2PomJEqfBluQI4uE6hPQEJ', 'I Used To Go To This Bar', 'Joyce Manor', 9, 'ab67616d0000b27335eeb532f1349455528c0a06'],
  ['0crvmPS8wCDZIAKgiSVE6B', 'All The Cages Holding Us Will One Day Turn To Dust', 'Snag', 11, 'ab67616d0000b27394529933404672b1fb54b5a2'],
];

export const playlists: readonly Playlist[] = [
  {
    slug: 'modern-ska',
    title: 'Modern Ska',
    description: 'A selection of modern ska albums to get you skanking.',
    albums: modernSkaRows.map(album),
  },
  {
    slug: 'best-punk-emo-2026',
    title: '50 Best Punk & Emo Albums of 2026',
    description: 'The fifty best punk and emo albums of 2026, to play one after another.',
    albums: bestPunkEmo2026Rows.map(album),
  },
];

/** Returns the curated playlist for a known slug, or `undefined`. Never falls back to another playlist. */
export function findPlaylist(slug: string | null | undefined): Playlist | undefined {
  return playlists.find((playlist) => playlist.slug === slug);
}
