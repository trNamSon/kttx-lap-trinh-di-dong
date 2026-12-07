import { events } from './events';

export const searchResults = [
  ...events,
  {
    ...events[2],
    id: 'leaders',
    title: 'Women’s leadership conference',
    date: 'DEC 21',
    location: 'San Jose, CA',
  },
  {
    ...events[1],
    id: 'jazz-live',
    title: 'A virtual evening of smooth jazz',
    location: 'Santa Cruz, CA',
  },
];

export const notifications = [
  ['D', 'David Silbia', 'invited you to Jo Malone London’s Mother’s Day', 'Just now', true],
  ['A', 'Adnan Safi', 'started following you', '5 min ago', true],
  ['J', 'Joan Bauer', 'invited you to A Virtual Evening of Smooth Jazz', '20 min ago', true],
  ['R', 'Ronald C. Kinch', 'liked your event', '1 hr ago', false],
  ['C', 'Clara Tuckon', 'joined your Gala Music Festival', '9 hr ago', false],
];

export const friends = [
  'Alex Lee',
  'Michael Ullasi',
  'Cristofer',
  'David Silbia',
  'Ashraf Sayem',
  'Rocks Velkeinjen',
  'Roman Kutepov',
  'Cristofer Nolan',
  'Zenfero Bora',
];
