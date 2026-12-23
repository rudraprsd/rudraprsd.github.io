export default function TheBitterLesson() {
  return (
    <div className="space-y-6">
      <p className="text-[16px] leading-[1.7] font-normal text-foreground">
        The most effective approach in seventy years of AI research is the use of general methods
        that leverage computation. The central thesis —{' '}
        <a
          href="http://www.incompleteideas.net/IncIdeas/BitterLesson.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline hover:opacity-70"
        >
          The Bitter Lesson
        </a>{' '}
        by Rich Sutton — is based on historical observation in fields like computer chess, Go,
        speech recognition, and computer vision.
      </p>

      <hr className="border-border opacity-40" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'The Problem',
            text: 'Most AI research historically focused on leveraging human knowledge of a domain to improve short-term performance, often by encoding how researchers think minds work. This complicates methods and makes them less suited to utilising general computational power.',
          },
          {
            label: 'The Lesson',
            text: 'Human-knowledge-based approaches eventually plateau and even inhibit further progress. Breakthrough progress consistently comes from scaling computation through search and learning.',
          },
          {
            label: 'The Cause',
            text: "The ultimate reason the computational approach prevails is the continued exponential fall in the cost per unit of computation — a generalisation of Moore's law. Over time, massively more computation inevitably becomes available.",
          },
        ].map(({ label, text }) => (
          <div key={label} className="p-4 rounded-xl border border-border bg-card space-y-2">
            <p className="text-sm font-semibold text-foreground">{label}</p>
            <p className="text-sm leading-relaxed text-foreground">{text}</p>
          </div>
        ))}
      </div>

      <hr className="border-border opacity-40" />

      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Historical examples
        </p>

        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          <span className="font-semibold">Computer Chess:</span> Methods based on massive, deep
          search defeated the world champion in 1997, overcoming earlier methods that leveraged
          human understanding of the game's structure.
        </p>

        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          <span className="font-semibold">Computer Go:</span> Search and learning through self-play
          were applied effectively at scale. This shook the world. You can watch the documentary{' '}
          <a
            href="https://youtu.be/WXuK6gekU1Y"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:opacity-70"
          >
            AlphaGo — The Movie
          </a>{' '}
          on YouTube. There are more board configurations than atoms in the universe — yet AlphaGo,
          built by the DeepMind team led by Demis Hassabis, defeated the world champions. The
          greatest achievement in the history of AI.
        </p>

        <p className="text-[16px] leading-[1.7] font-normal text-foreground">
          Similarly in <span className="font-semibold">speech recognition</span> and{' '}
          <span className="font-semibold">computer vision</span> — the same pattern holds.
        </p>
      </div>
    </div>
  );
}
