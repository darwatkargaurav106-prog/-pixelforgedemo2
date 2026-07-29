import type { LucideIcon } from 'lucide-react';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  align?: 'left' | 'center';
  id?: string;
};

export default function SectionHeader({ eyebrow, title, description, icon: Icon, align = 'left', id }: Props) {
  return (
    <div
      id={id}
      className={[
        'reveal max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      ].join(' ')}
    >
      <div className={['mb-3 flex items-center gap-2', align === 'center' ? 'justify-center' : 'justify-start'].join(' ')}>
        <span className="h-px w-8 bg-flame-500" />
        {Icon ? <Icon className="h-4 w-4 text-flame-500" /> : null}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-title text-3xl sm:text-4xl lg:text-[44px]">{title}</h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-steel-400 sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}
