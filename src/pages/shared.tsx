import { Gauge, RotateCcw, UsersRound, Wallet } from 'lucide-react';
import { CONCERNS } from '../content/series';
import type { Concern } from '../content/types';

const ICONS = { wallet: Wallet, gauge: Gauge, users: UsersRound, rotate: RotateCcw };

export function ConcernIcon({ concern, className }: { concern: Concern; className?: string }) {
  const Icon = ICONS[CONCERNS[concern].icon];
  return <Icon className={className} aria-hidden="true" />;
}
