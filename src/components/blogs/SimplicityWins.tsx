export default function SimplicityWins() {
  return (
    <div className="space-y-6">
      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        Nowadays, from writing code to making major architectural decisions, people depend heavily on AI. We have a mountain of models and tools at our fingertips, yet they all tell a different story.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        Recently, I was making a decision regarding my server design. The options are endless. It seems we've entered an era where people create problems just to sell a solution, or build solutions for problems that don't exist. Once a few people adapt to these complex systems, others follow blindly. We end up in a cycle of human-made complexity that shouldn't exist in the first place.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        Every technology must evolve to stay relevant, but there is a catch: eventually, developers stop maintaining it. By then, the industry has already pivoted to the "next big thing," which might solve one problem but introduces three more. In this chaotic world, nothing is perfect.
      </p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground font-medium">So, how do we choose?</p>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        If you ask three different LLMs for a decision, you will get three different perspectives. There is no single source of truth. Ultimately, we must decide based on experience — either our own or the collective experience of others.
      </p>

      <hr className="border-border opacity-40" />

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">My approach</p>
        <div className="space-y-3">
          {[
            'Ask different AIs to list all available options with their pros and cons.',
            'Use their recommendations as a starting point, then dive into the internet myself.',
            'Look for the nuances that AI misses — read the raw reviews, study the source code, and consult books.',
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-foreground font-bold shrink-0">{i + 1}.</span>
              <p className="text-[16px] leading-[1.7] font-normal text-foreground">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        It takes time, but the learning is invaluable. When it comes down to the final choice, I follow a simple set of criteria: Is it cost-effective? Is it fast? Does it minimise dependencies? As Leonardo da Vinci said, <span className="italic">"Simplicity is the ultimate sophistication."</span> In a world of over-engineering, the simplest path is usually the right one.
      </p>
    </div>
  );
}
