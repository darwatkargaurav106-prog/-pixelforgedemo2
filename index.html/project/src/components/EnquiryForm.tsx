import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertTriangle, Loader2, Link2, Paperclip } from 'lucide-react';
import { SERVICE_OPTIONS, URGENCY_OPTIONS, CALLBACK_OPTIONS } from '@/data/content';
import SectionHeader from './SectionHeader';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const AREAS = [
  'Bhosari', 'Chakan', 'Pimpri-Chinchwad', 'Talegaon',
  'Ranjangaon', 'Hadapsar', 'Pirangut', 'Pune (other)', 'Outside Pune',
];

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState<string | null>(null);

  function validate(form: HTMLFormElement) {
    const next: Record<string, string> = {};
    const fd = new FormData(form);
    const name = String(fd.get('name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const area = String(fd.get('area') ?? '').trim();
    const service = String(fd.get('service') ?? '').trim();
    const urgency = String(fd.get('urgency') ?? '').trim();
    if (!name) next.name = 'Please enter a contact name.';
    if (!phone) next.phone = 'Phone number is required.';
    else if (!/^[+]?[0-9\s\-()]{7,16}$/.test(phone)) next.phone = 'Enter a valid phone number.';
    if (!area) next.area = 'Select your industrial area.';
    if (!service) next.service = 'Select the service you need.';
    if (!urgency) next.urgency = 'Select an urgency level.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validate(form)) return;

    setStatus('submitting');
    try {
      const fd = new FormData(form);
      const payload = {
        name: fd.get('name'),
        company: fd.get('company'),
        phone: fd.get('phone'),
        email: fd.get('email'),
        area: fd.get('area'),
        service: fd.get('service'),
        brand: fd.get('brand'),
        model: fd.get('model'),
        fault: fd.get('fault'),
        urgency: fd.get('urgency'),
        reference: fd.get('reference'),
        callback: fd.get('callback'),
        file_name: fd.get('file') instanceof File ? (fd.get('file') as File).name : null,
      };

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/enquiry`;
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      form.reset();
      setFileName(null);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <section id="enquiry" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
        <div className="container-x">
          <div className="reveal mx-auto max-w-xl rounded-2xl border border-signal-500/40 bg-signal-500/5 p-10 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-signal-500/50 bg-ink-800">
              <CheckCircle2 className="h-8 w-8 text-signal-500" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-steel-50">
              Enquiry received
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-steel-400">
              Thank you. Our service team will review your requirement and reach out at your
              preferred callback time. For an active breakdown, please call the service line
              directly.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="btn-ghost mt-6"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="enquiry" className="relative border-t border-ink-500/60 bg-ink-800 py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Service enquiry"
              title="Request compressor service"
              description="Tell us about your equipment and the issue. The more detail you share — model, symptom, photos — the faster we can respond."
            />
            <div className="reveal mt-8 space-y-4 text-sm">
              <div className="flex items-start gap-3 rounded-lg border border-ink-500/60 bg-ink-700/40 p-4">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flame-500" />
                <p className="text-steel-400">
                  <span className="font-semibold text-steel-50">Active breakdown?</span> Call or
                  WhatsApp first — do not wait on the form.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-ink-500/60 bg-ink-700/40 p-4">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-flame-500" />
                <p className="text-steel-400">
                  <span className="font-semibold text-steel-50">Photos & videos help.</span> A
                  model plate photo and a short fault clip let us send the right parts first time.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <form onSubmit={onSubmit} noValidate className="reveal rounded-2xl border border-ink-500/70 bg-ink-700/40 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Contact name" required error={errors.name}>
                  <input name="name" type="text" autoComplete="name" placeholder="Your name" className={inputCls(errors.name)} />
                </Field>
                <Field label="Company name">
                  <input name="company" type="text" autoComplete="organization" placeholder="Company / plant" className={inputCls()} />
                </Field>
                <Field label="Phone number" required error={errors.phone}>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="+91 ..." className={inputCls(errors.phone)} />
                </Field>
                <Field label="Email (optional)">
                  <input name="email" type="email" autoComplete="email" placeholder="name@company.com" className={inputCls()} />
                </Field>
                <Field label="Industrial area" required error={errors.area}>
                  <select name="area" defaultValue="" className={inputCls(errors.area)}>
                    <option value="" disabled>Select your area</option>
                    {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </Field>
                <Field label="Service required" required error={errors.service}>
                  <select name="service" id="f-service" defaultValue="" className={inputCls(errors.service)}>
                    <option value="" disabled>Select a service</option>
                    {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Compressor brand">
                  <input name="brand" type="text" placeholder="e.g. Atlas Copco, ELGi" className={inputCls()} />
                </Field>
                <Field label="Compressor model">
                  <input name="model" type="text" placeholder="e.g. GA 55, 75 kW screw" className={inputCls()} />
                </Field>
                <Field label="Fault or requirement" full>
                  <textarea name="fault" rows={3} placeholder="Describe the symptom, error, or what you need done" className={inputCls()} />
                </Field>
                <Field label="Urgency" required error={errors.urgency}>
                  <select name="urgency" defaultValue="" className={inputCls(errors.urgency)}>
                    <option value="" disabled>Select urgency</option>
                    {URGENCY_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </Field>
                <Field label="Preferred callback time">
                  <select name="callback" defaultValue={CALLBACK_OPTIONS[0]} className={inputCls()}>
                    {CALLBACK_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Reference link (optional)" full>
                  <div className="relative">
                    <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-500" />
                    <input name="reference" type="url" placeholder="Link to photo / video / fault clip" className={inputCls('pl-9')} />
                  </div>
                </Field>
                <Field label="File upload (optional)" full>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-ink-400 bg-ink-800 px-4 py-3 transition-colors hover:border-flame-500/50">
                    <Paperclip className="h-4 w-4 text-flame-500" />
                    <span className="text-[13px] text-steel-400">
                      {fileName ?? 'Attach a photo or fault document'}
                    </span>
                    <input
                      name="file"
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                    />
                  </label>
                </Field>
              </div>

              {status === 'error' && (
                <div className="mt-5 flex items-center gap-2 rounded-lg border border-flame-500/40 bg-flame-500/5 p-3 text-[13px] text-flame-400">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  Something went wrong sending your enquiry. Please try again or call the service line.
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wider text-steel-500">
                  We respond during working hours, same day where possible.
                </p>
                <button type="submit" disabled={status === 'submitting'} className="btn-primary disabled:opacity-60">
                  {status === 'submitting' ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="h-4 w-4" /> Submit enquiry</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function inputCls(extra = '') {
  return `w-full rounded-lg border border-ink-400 bg-ink-800 px-4 py-3 text-[14px] text-steel-50 placeholder:text-steel-500 transition-colors focus:border-flame-500/60 focus:outline-none focus:ring-1 focus:ring-flame-500/40 ${extra}`;
}

function Field({
  label, required, error, full, children,
}: {
  label: string; required?: boolean; error?: string; full?: boolean; children: React.ReactNode;
}) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-steel-400">
        {label} {required && <span className="text-flame-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-[12px] text-flame-500">{error}</p>}
    </div>
  );
}
