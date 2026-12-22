// src/components/blogs/TheThirdDoor.tsx
export default function TheThirdDoor() {
  return (
    <div className="space-y-6">
      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        Two months ago, I finished reading{' '}
        <a href="https://www.amazon.in/Third-Door-Alex-Banayan/dp/0804136661" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:opacity-70">The Third Door by Alex Banayan</a>.
        There are countless books on success and self-mastery, but this one is different. It chronicles the author's own journey alongside the life lessons of legends — athletes, singers, world-class directors, founders, and CEOs. It doesn't just celebrate their triumphs; it exposes their failures.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        The common thread? They all took the Third Door.
      </p>

      <hr className="border-border opacity-40" />

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">In life, there are always three ways in</p>
        <div className="space-y-3">
          {[
            { label: 'The First Door', desc: 'The main entrance, where the line curves around the block and 99% of people wait, hoping to get in.' },
            { label: 'The Second Door', desc: 'The VIP entrance, where billionaires and celebrities slip through.' },
            { label: 'The Third Door', desc: "The one no one tells you about. It's the door where you jump out of line, run down the alley, bang on the door a hundred times, crack open the window, or sneak through the kitchen. There is always a way in." },
          ].map(({ label, desc }, i) => (
            <div key={label} className="flex gap-4">
              <span className="text-foreground font-bold shrink-0">{i + 1}.</span>
              <p className="text-[16px] leading-[1.7] font-normal text-foreground"><span className="font-semibold">{label}:</span> {desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-border opacity-40" />

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        For months, I was lost. I knew I wanted to do something significant, but I didn't know what. My mind was a battlefield of competing futures: Should I pursue a PhD in Physics or AI? Should I aim for a stable AI/ML Engineering job? Become a Quant? Or dive into Entrepreneurship?
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        I explored everything, but I lacked conviction. I switched my plan every single day. Literally, every day.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        After much reflection — influenced by the philosophy in The Third Door — I finally made my choice: <span className="font-semibold text-foreground">Entrepreneurship</span>.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        I believe we are witnessing a fundamental shift in how value is created. In the near future, the era of the massive corporate workforce will come to an end. As AI and robotics reach maturity, the roles that once required thousands of employees will be automated. We are heading toward a period of massive layoffs and a shrinking traditional job market.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        However, this isn't just an end; it's a transformation. While big companies struggle to pivot, we will see the rise of the "micro-startup" — companies of just 1 to 3 people that can outperform traditional giants. Software startups will become as common as neighbourhood grocery shops. Software engineering isn't being replaced; it is being democratised. Now that it is so easy to build, anyone with a real problem to solve can create a solution. We are entering a period of initial chaos, but for those willing to find their own way, the opportunity is limitless.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        Everyone's dream is unique, so the path to achieving it must be unique as well. No one can give you a map for a territory that hasn't been explored yet.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        I am finally working on a problem that I believe matters. It feels right. It feels like I've finally stopped waiting in line and started looking for my own entrance.
      </p>

      <hr className="border-border opacity-40" />

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        The Third Door is a definitive read for anyone feeling stuck. If you've read this far, I truly appreciate your time and respect your hustle.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground italic">Thank you.</p>
    </div>
  );
}
