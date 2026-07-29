import {
  Wrench,
  CalendarClock,
  FileSignature,
  Wind,
  Package,
  Gauge,
  GitBranch,
  Settings2,
  Siren,
  ClipboardCheck,
  HardHat,
  FileText,
  Car,
  Cog,
  Pill,
  Box,
  UtensilsCrossed,
  Recycle,
  Warehouse,
  Factory,
  MapPin,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const PHONE = '+91 98765 43210';
export const PHONE_TEL = '+919876543210';
export const WHATSAPP = '919876543210';

export type NavLink = { id: string; label: string };
export const NAV_LINKS: NavLink[] = [
  { id: 'services', label: 'Services' },
  { id: 'brands', label: 'Brands' },
  { id: 'process', label: 'Process' },
  { id: 'amc', label: 'AMC' },
  { id: 'work', label: 'Work' },
  { id: 'areas', label: 'Coverage' },
  { id: 'faq', label: 'FAQ' },
  { id: 'enquiry', label: 'Enquiry' },
];

export type ServiceCard = {
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
};
export const SERVICE_SELECTOR: ServiceCard[] = [
  { icon: Siren, title: 'Emergency Breakdown Repair', desc: 'Rapid-response diagnostics and field repair for sudden compressor failures stopping your line.', tag: '24h response' },
  { icon: CalendarClock, title: 'Preventive Maintenance', desc: 'Scheduled servicing, oil changes, filter swaps and inspections planned around your shifts.', tag: 'Scheduled' },
  { icon: FileSignature, title: 'Annual Maintenance Contract', desc: 'Planned maintenance support with documented service cycles and priority attention.', tag: 'AMC' },
  { icon: Wind, title: 'Air-Dryer Servicing', desc: 'Refrigerated and desiccant dryer service to protect dewpoint and downstream air quality.', tag: 'Dryers' },
  { icon: Package, title: 'Spare Parts & Consumables', desc: 'Filters, separators, valves, kits and consumables matched to your compressor model.', tag: 'Parts' },
  { icon: Gauge, title: 'Leakage & Efficiency Inspection', desc: 'Systematic leak detection, pressure-loss mapping and efficiency reporting.', tag: 'Audit' },
];

export type Capability = { icon: LucideIcon; title: string; desc: string };
export const CAPABILITIES: Capability[] = [
  { icon: GitBranch, title: 'Multi-Brand Technical Support', desc: 'Screw, reciprocating, centrifugal and vane compressors across major OEM platforms.' },
  { icon: CalendarClock, title: 'Planned Maintenance Schedules', desc: 'Service cycles built around your operating hours and duty pattern.' },
  { icon: FileText, title: 'Service Documentation', desc: 'Every visit logged with findings, parts and recommendations for your records.' },
  { icon: MapPin, title: 'Industrial-Area Coverage', desc: 'Field teams based for fast mobilisation across the Pune industrial belt.' },
];

export type ServiceLine = { icon: LucideIcon; title: string; desc: string };
export const SERVICE_LINES: ServiceLine[] = [
  { icon: Wrench, title: 'Compressor Repair', desc: 'On-site and workshop repair for rotary screw, reciprocating, centrifugal and vane compressors — mechanical, electrical and control faults.' },
  { icon: CalendarClock, title: 'Preventive Maintenance', desc: 'Oil, filters, valves, consumables and inspection routines scheduled to keep uptime high and surprises low.' },
  { icon: FileSignature, title: 'AMC Support', desc: 'Annual maintenance contracts with planned visits, priority response and documented service history.' },
  { icon: Wind, title: 'Air-Dryer Service', desc: 'Refrigerated and desiccant dryer servicing — dewpoint stability, heat-exchanger cleaning and desiccant replacement.' },
  { icon: Package, title: 'Spare Parts', desc: 'OEM-spec and equivalent parts — air/oil separators, filters, valves, seals, couplings and service kits.' },
  { icon: Gauge, title: 'Leakage Inspection', desc: 'Compressed-air leak detection, pressure-loss mapping and a prioritised fix list with estimated recovery.' },
  { icon: GitBranch, title: 'Piping Support', desc: 'Compressed-air piping modification, rerouting and connection work to reduce drop and improve flow.' },
  { icon: Settings2, title: 'Installation & Commissioning', desc: 'New compressor set-up, alignment, first-fill, load testing and handover with baseline readings.' },
];

export type BrandGroup = { name: string; items: string[] };
export const BRAND_GROUPS: BrandGroup[] = [
  { name: 'Screw Compressors', items: ['Atlas Copco', 'Ingersoll Rand', 'Kaishan', 'ELGi', 'Boge', 'Chicago Pneumatic'] },
  { name: 'Reciprocating', items: ['Atlas Copco', 'Ingersoll Rand', 'Chicago Pneumatic', 'CompAir', 'Bauer'] },
  { name: 'Air Treatment', items: ['Atlas Copco', 'Ingersoll Rand', 'Parker', 'Beko', 'Zeks'] },
];

export type ProcessStep = { step: string; icon: LucideIcon; title: string; desc: string };
export const PROCESS_STEPS: ProcessStep[] = [
  { step: '01', icon: ClipboardCheck, title: 'Share the Problem', desc: 'Call, WhatsApp or submit the enquiry form with symptoms, photos or a fault video.' },
  { step: '02', icon: Wrench, title: 'Initial Assessment', desc: 'Our team reviews the fault, checks model history and plans the right response level.' },
  { step: '03', icon: HardHat, title: 'Technician Visit', desc: 'A field technician is mobilised with the tools and likely parts for your equipment.' },
  { step: '04', icon: FileText, title: 'Inspection & Quotation', desc: 'On-site diagnosis, a clear quotation and your approval before any major work begins.' },
  { step: '05', icon: ClipboardCheck, title: 'Repair & Service Record', desc: 'Repair completed, tested under load, and a documented service record handed over.' },
];

export type AmcBenefit = { icon: LucideIcon; title: string; desc: string };
export const AMC_BENEFITS: AmcBenefit[] = [
  { icon: CalendarClock, title: 'Planned Inspections', desc: 'Visits scheduled across the year so wear is caught early, not after a breakdown.' },
  { icon: FileText, title: 'Service Visibility', desc: 'A maintained service log you can show auditors, management and insurance.' },
  { icon: ClipboardCheck, title: 'Maintenance Records', desc: 'Parts, hours, oil and findings tracked visit-to-visit for every machine on contract.' },
  { icon: Siren, title: 'Less Emergency Dependence', desc: 'Planned care reduces the chance of sudden failures and costly emergency callouts.' },
  { icon: Package, title: 'Spare-Parts Planning', desc: 'Consumables forecast ahead of time so critical kits are available, not sourced in a panic.' },
];

export type ProjectCard = {
  tag: string;
  title: string;
  desc: string;
  meta: string;
  image: string;
};
export const PROJECTS: ProjectCard[] = [
  {
    tag: 'Repair',
    title: 'Rotary Screw Compressor Service',
    desc: 'Full service on a 55 kW screw unit — airend inspection, oil change, separator and filter replacement, then load-tested.',
    meta: 'Screw · 55 kW · Bhosari',
    image: 'https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    tag: 'Inspection',
    title: 'Refrigerated Air-Dryer Inspection',
    desc: 'Dewpoint drift diagnosed — condenser cleaning, refrigerant check and sensor calibration restored stable dewpoint.',
    meta: 'Dryer · Chakan',
    image: 'https://images.pexels.com/photos/586019/pexels-photo-586019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    tag: 'Replacement',
    title: 'Filter & Separator Replacement',
    desc: 'Blocked air/oil separator and line filters swapped on a scheduled visit, restoring pressure and protecting downstream kit.',
    meta: 'Consumables · Pimpri',
    image: 'https://images.pexels.com/photos/17728787/pexels-photo-17728787.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    tag: 'Modification',
    title: 'Compressed-Air Piping Modification',
    desc: 'Rerouted a restriction in the main header, added a take-off and balanced flow across two production lines.',
    meta: 'Piping · Ranjangaon',
    image: 'https://images.pexels.com/photos/33514501/pexels-photo-33514501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Industry = { icon: LucideIcon; name: string };
export const INDUSTRIES: Industry[] = [
  { icon: Car, name: 'Automotive' },
  { icon: Cog, name: 'Engineering' },
  { icon: Pill, name: 'Pharmaceutical' },
  { icon: Box, name: 'Packaging' },
  { icon: UtensilsCrossed, name: 'Food Processing' },
  { icon: Recycle, name: 'Plastics' },
  { icon: Warehouse, name: 'Warehousing' },
  { icon: Factory, name: 'General Manufacturing' },
];

export const SERVICE_AREAS: string[] = [
  'Bhosari',
  'Chakan',
  'Pimpri-Chinchwad',
  'Talegaon',
  'Ranjangaon',
  'Hadapsar',
  'Pirangut',
  'Pune',
];

export type Faq = { q: string; a: string };
export const FAQS: Faq[] = [
  {
    q: 'Which compressor brands do you service?',
    a: 'We service major industrial brands including Atlas Copco, Ingersoll Rand, Kaishan, ELGi, Boge, Chicago Pneumatic, CompAir and others. Brands shown on this site are for demonstration of service categories and do not imply a partnership or authorisation.',
  },
  {
    q: 'Do you provide emergency breakdown support?',
    a: 'Yes. Breakdown support is a core part of what we do. When a compressor stops your line, call or WhatsApp us and we will assess the fault and mobilise a technician as quickly as we can for your area.',
  },
  {
    q: 'Can we send photographs or fault videos?',
    a: 'Please do. Photos and short videos of the fault, model plate or error display help us triage faster and send the right technician and likely parts on the first visit.',
  },
  {
    q: 'Do you offer annual maintenance contracts?',
    a: 'Yes. Our AMC is structured as planned maintenance support — scheduled inspections, documented service records, priority attention and spare-parts planning across the contract period.',
  },
  {
    q: 'Do you supply spare parts?',
    a: 'Yes. We supply and fit air/oil separators, line and intake filters, valves, seals, couplings and service kits matched to your compressor model. Parts can also be supplied separately on request.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We cover the Pune industrial belt including Bhosari, Chakan, Pimpri-Chinchwad, Talegaon, Ranjangaon, Hadapsar, Pirangut and wider Pune. For sites outside these areas, please ask — we will confirm whether we can support you.',
  },
  {
    q: 'Can you guarantee a repair in one visit?',
    a: 'No responsible service company can guarantee a single-visit fix for every fault. Many issues are resolved on the first visit, but some require ordered parts or workshop work. We will always tell you clearly what is needed and why.',
  },
];

export const URGENCY_OPTIONS = [
  'Emergency — line is down',
  'Urgent — within 24 hours',
  'This week',
  'Planned / scheduling',
];

export const CALLBACK_OPTIONS = [
  'Anytime',
  'Morning (9–12)',
  'Afternoon (12–4)',
  'Evening (4–7)',
];

export const SERVICE_OPTIONS = [
  'Emergency breakdown repair',
  'Preventive maintenance',
  'Annual maintenance contract',
  'Air-dryer servicing',
  'Spare parts and consumables',
  'Leakage and efficiency inspection',
  'Piping support',
  'Installation and commissioning',
];
