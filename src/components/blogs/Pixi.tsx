export default function Pixi() {
  return (
    <div className="space-y-6">
      <p className="text-base leading-relaxed text-foreground">
        For a long time, I relied on{' '}
        <code className="text-sm bg-muted px-1.5 py-0.5 rounded">venv</code> and Conda environments
        to manage my Python projects. While Conda offers many advantages, I often ran into
        frustrating dependency conflicts — especially when mixing packages from{' '}
        <code className="text-sm bg-muted px-1.5 py-0.5 rounded">conda-forge</code> and PyPI.
        Reproducing environments could become a headache, and as the number of projects grew, so did
        the clutter of forgotten Conda environments.
      </p>

      <p className="text-base leading-relaxed text-foreground">
        Enter <span className="font-semibold">pixi</span>: a modern, Rust-based tool that has
        transformed my workflow. Pixi is fast, robust, and — most importantly — handles dependency
        conflicts gracefully. It supports multiple languages and treats each project directory as its
        own isolated environment. Instead of duplicating packages, pixi uses hard links, making
        environment creation both efficient and lightweight.
      </p>

      <hr className="border-border opacity-40" />

      <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Getting started
      </p>

      <div className="space-y-5">
        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">1. Install pixi</p>
          <p className="text-sm text-muted-foreground">
            Visit the{' '}
            <a
              href="https://pixi.prefix.dev/latest/installation/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              official installation guide
            </a>{' '}
            to get started.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">2. Verify your installation</p>
          <pre className="bg-muted rounded-lg px-4 py-3 text-sm font-mono overflow-x-auto">
            <code>pixi --version</code>
          </pre>
        </div>

        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">
            3. Initialise pixi in your project directory
          </p>
          <pre className="bg-muted rounded-lg px-4 py-3 text-sm font-mono overflow-x-auto">
            <code>pixi init</code>
          </pre>
        </div>

        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">4. Add required Python packages</p>
          <pre className="bg-muted rounded-lg px-4 py-3 text-sm font-mono overflow-x-auto">
            <code>pixi add numpy matplotlib</code>
          </pre>
          <p className="text-sm text-muted-foreground">
            By default, pixi installs packages from the{' '}
            <code className="text-sm bg-muted px-1.5 py-0.5 rounded">conda-forge</code> channel.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">5. Run your Python code</p>
          <pre className="bg-muted rounded-lg px-4 py-3 text-sm font-mono overflow-x-auto">
            <code>pixi run python file.py</code>
          </pre>
          <p className="text-sm text-muted-foreground">
            Pixi automatically installs Python. You can pin a version with{' '}
            <code className="text-sm bg-muted px-1.5 py-0.5 rounded">pixi add python=3.12</code>.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-base text-foreground font-medium">6. Set up a Jupyter kernel</p>
          <pre className="bg-muted rounded-lg px-4 py-3 text-sm font-mono overflow-x-auto">
            <code>{`pixi add ipykernel jupyterlab\npixi run python -m ipykernel install \\\n  --user \\\n  --name project-name \\\n  --display-name "Pixi (project name)"`}</code>
          </pre>
          <p className="text-sm text-muted-foreground">
            In VS Code, select your new pixi kernel from the kernel picker.
          </p>
        </div>
      </div>

      <hr className="border-border opacity-40" />

      <p className="text-base leading-relaxed text-foreground">
        I'm still exploring pixi, but so far it's been a game-changer for my development workflow.
        If I encounter any issues or discover useful troubleshooting tips, I'll update this post. If
        you have experiences or suggestions, feel free to reach out via{' '}
        <a
          href="https://github.com/rudraprsd/rudraprsd.github.io/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          GitHub Issues
        </a>
        .
      </p>

      <p className="text-base leading-relaxed text-foreground">
        Thank you for reading. I hope this helps you streamline your own project environments.
      </p>

      <p className="text-sm text-muted-foreground italic">
        This article reflects my personal experience and is intended for informational purposes only.
      </p>
    </div>
  );
}
