import {
  Music2,
  Palette,
  PartyPopper,
  Sparkles,
  Utensils,
} from 'lucide-react-native';
import { colors } from '../theme/tokens';

export const categories = [
  { label: 'Music', icon: Music2, color: colors.accent },
  { label: 'Arts', icon: Palette, color: colors.coral },
  { label: 'Food', icon: Utensils, color: colors.teal },
  { label: 'Culture', icon: Sparkles, color: colors.gold },
];

export const events = [
  {
    id: 'jazz-night',
    title: 'International Jazz Day',
    subtitle: 'An evening of live jazz',
    date: 'DEC 10',
    time: 'Sat · 7:00 PM',
    location: 'The Grand Hall · New York',
    category: 'Music',
    attendees: 128,
    price: 42,
    icon: Music2,
    color: '#E8DFFD',
    accent: colors.accent,
  },
  {
    id: 'summer-festival',
    title: 'Summer Sounds Festival',
    subtitle: 'A night under the stars',
    date: 'DEC 14',
    time: 'Wed · 6:30 PM',
    location: 'Pier 36 · New York',
    category: 'Music',
    attendees: 246,
    price: 58,
    icon: PartyPopper,
    color: '#FDE7DE',
    accent: colors.coral,
  },
  {
    id: 'creative-people',
    title: 'Creative People Summit',
    subtitle: 'Ideas worth sharing',
    date: 'DEC 18',
    time: 'Sun · 10:00 AM',
    location: 'Radius Gallery · New York',
    category: 'Arts',
    attendees: 84,
    price: 35,
    icon: Palette,
    color: '#DFF3EE',
    accent: colors.teal,
  },
];
