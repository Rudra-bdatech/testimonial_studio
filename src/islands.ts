import type { ComponentType } from 'react';
import { Contact, Start } from './sections/Closing';
import { HowItWorks } from './sections/HowItWorks';
import { Inbox } from './sections/Inbox';
import { Letter } from './sections/Letter';
import { Pricing } from './sections/Pricing';
import { Services } from './sections/Services';
import { Try } from './sections/Try';
import { Trust } from './sections/Trust';
import { Widget } from './sections/Widget';

/** Sections that need JavaScript. Each hydrates on its own; everything else stays plain HTML. */
export const islands: Record<string, ComponentType> = { Try, Widget, HowItWorks, Services, Trust, Inbox, Letter, Pricing, Start, Contact };
