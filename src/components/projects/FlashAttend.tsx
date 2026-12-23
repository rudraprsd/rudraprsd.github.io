import { ExternalLink, Camera, ShieldCheck, BarChart2, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FlashAttend() {
  return (
    <div className="space-y-10">

      {/* Live link */}
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="default" className="gap-2">
          <a href="https://flashattend.in/" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4" />
            flashattend.in
          </a>
        </Button>
      </div>

      {/* Intro */}
      <div className="space-y-4">
        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          FlashAttend is an AI-powered attendance platform built for schools and colleges — no roll calls, no interruptions. Students are recognised automatically from existing CCTV or PTZ cameras while the lecture continues.
        </p>
        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          This is the first product I am building that is meant for real people and real institutions. After years of personal projects that sharpened my skills, this is my attempt at something that actually helps — solving a problem that has quietly persisted for decades in education.
        </p>
        <p className="text-[16px] leading-[1.7] font-normal text-foreground italic">
          In the search of the Third Door.
        </p>
      </div>

      {/* Divider */}
      <hr className="border-border opacity-40" />

      {/* How it works */}
      <div className="space-y-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: <UserCheck className="w-5 h-5" />,
              title: "One-time registration",
              desc: "Students register their face profile once during setup.",
            },
            {
              icon: <Camera className="w-5 h-5" />,
              title: "Connects to existing cameras",
              desc: "Works with compatible CCTV or PTZ networks already in place.",
            },
            {
              icon: <ShieldCheck className="w-5 h-5" />,
              title: "Recognises silently",
              desc: "AI scans during class hours only. No continuous surveillance.",
            },
            {
              icon: <BarChart2 className="w-5 h-5" />,
              title: "Dashboard for admins",
              desc: "Instant records, proxy alerts, and engagement reports — browser-based.",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-4 p-4 rounded-xl border border-border bg-card"
            >
              <div className="mt-0.5 text-foreground shrink-0">{icon}</div>
              <div>
                <p className="font-medium text-foreground text-sm">{title}</p>
                <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <hr className="border-border opacity-40" />

      {/* Privacy */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Privacy & data</h2>
        <ul className="space-y-2 text-[16px] font-normal text-foreground leading-[1.7]">
          <li>— Raw video is processed locally on the institution's hardware. Nothing leaves the building.</li>
          <li>— No raw images or video are uploaded to cloud servers.</li>
          <li>— Cameras trigger only during scheduled class slots, not all day.</li>
          <li>— Analytics are hosted on MeitY-empanelled cloud infrastructure, entirely within India.</li>
        </ul>
      </div>

      {/* Divider */}
      <hr className="border-border opacity-40" />

      {/* Who it's for */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Who it's for</h2>
        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          Schools, colleges, and coaching institutes tired of attendance being a daily friction — for faculty who'd rather teach, and administrators who need reliable records without the paperwork.
        </p>
        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          Thank you for visiting. I hope this work finds the people it can help.
        </p>
      </div>

    </div>
  );
}
