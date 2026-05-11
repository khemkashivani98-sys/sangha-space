export default function SanghaSpace() {
  const categories = [
    'Biology',
    'Neuroscience',
    'Synthetic Biology',
    'Genomics',
    'Bioengineering',
    'Climate Biology',
    'Cognition',
    'Open Science',
  ];

  const images = [
    'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="min-h-screen bg-[#05060a] text-[#f5f5f4] overflow-hidden relative">

      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-violet-500/20 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute top-[40%] right-0 w-[700px] h-[500px] bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute bottom-0 left-[10%] w-[600px] h-[400px] bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* Navbar */}
      <header className="border-b border-white/5 backdrop-blur-md bg-[#05060a]/80 sticky top-0 z-50">

        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>

            <h1 className="text-2xl tracking-tight font-medium">
              Sangha Space
            </h1>

            <p className="text-sm text-neutral-500 mt-1">
              Early interdisciplinary science collective
            </p>

          </div>

          <div className="flex items-center gap-4">

            <a
              href="#research"
              className="text-sm text-neutral-500 hover:text-white transition"
            >
              Research Directions
            </a>

            <a
              href="https://tally.so/r/7R1Z0P"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 px-5 py-2 rounded-full text-sm hover:bg-white/[0.03] transition"
            >
              Join Collective
            </a>

          </div>

        </div>

      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-36 pb-28 relative z-10">

        <div className="max-w-5xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-sm text-neutral-400 bg-white/[0.03] mb-10">
            Early interdisciplinary science collective
          </div>

          <h2 className="text-6xl md:text-7xl leading-[0.92] tracking-tight font-medium max-w-5xl text-[#f5f5f4]">

            Find people worth
            thinking, researching,
            and discovering with.

          </h2>

          <p className="text-xl text-neutral-400 leading-relaxed mt-10 max-w-3xl">

            Sangha Space is an early network for people drawn toward
            biology, neuroscience, cognition, genomics, systems thinking,
            climate science, and frontier research.

            <br /><br />

            A space for intellectually curious researchers, scientists,
            designers, bioengineers, and ambitious thinkers looking
            for meaningful collaboration and deeper scientific conversation.

          </p>

          {/* Hero Buttons */}
          <div className="flex flex-wrap gap-4 mt-14">

            <a
              href="https://tally.so/r/7R1Z0P"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-full text-sm font-semibold shadow-lg hover:scale-[1.02] hover:opacity-95 transition-all duration-300"
            >
              <span className="text-black">
                Join Sangha Space
              </span>
            </a>

            <a
              href="https://tally.so/r/zx2eBa"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 px-7 py-4 rounded-full text-sm text-white hover:bg-white/[0.03] transition"
            >
              Share Research Interest
            </a>

          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 mt-16">

            {categories.map((item, index) => (
              <div
                key={index}
                className="px-4 py-2 border border-white/10 rounded-full text-sm text-neutral-400 bg-white/[0.03]"
              >
                {item}
              </div>
            ))}

          </div>

          {/* Images */}
          <div className="grid md:grid-cols-3 gap-5 mt-20">

            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[30px] border border-white/10 h-[320px] relative"
              >

                <img
                  src={image}
                  alt="Scientific collaboration"
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent" />

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Research Directions */}
      <section
        id="research"
        className="max-w-6xl mx-auto px-6 py-28 relative z-10"
      >

        <div className="max-w-3xl">

          <div className="text-sm uppercase tracking-[0.2em] text-neutral-500 mb-6">
            Research Directions
          </div>

          <h3 className="text-5xl leading-tight tracking-tight font-medium">

            Frontier questions explored
            by the community.

          </h3>

          <p className="text-xl text-neutral-400 leading-relaxed mt-8">

            Sangha Space exists for people interested in biological systems,
            cognition, scientific discovery, and interdisciplinary thinking —
            especially those searching for deeper intellectual communities
            beyond traditional institutional boundaries.

          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-24">

          <div className="research-card rounded-[36px] p-10">

            <div className="text-sm text-emerald-300 mb-6">
              Frontier Biology
            </div>

            <h4 className="text-4xl leading-tight font-medium">

              Biological systems,
              emergence, evolution,
              and the architecture of life.

            </h4>

            <p className="text-neutral-400 leading-relaxed mt-8 text-lg">

              Exploring life through systems biology,
              synthetic biology, bioengineering,
              and computational understanding.

            </p>

          </div>

          <div className="research-card rounded-[36px] p-10">

            <div className="text-sm text-violet-300 mb-6">
              Neuroscience & Cognition
            </div>

            <h4 className="text-4xl leading-tight font-medium">

              Consciousness, cognition,
              intelligence, and neural systems.

            </h4>

            <p className="text-neutral-400 leading-relaxed mt-8 text-lg">

              Intersections between neuroscience,
              psychology, computation, philosophy,
              and human understanding.

            </p>

          </div>

          <div className="research-card rounded-[36px] p-10">

            <div className="text-sm text-cyan-300 mb-6">
              Genomics & Bioinformatics
            </div>

            <h4 className="text-4xl leading-tight font-medium">

              Computation applied
              to biological discovery.

            </h4>

            <p className="text-neutral-400 leading-relaxed mt-8 text-lg">

              Sequencing, modeling, data-driven biology,
              and new tools for understanding living systems.

            </p>

          </div>

          <div className="research-card rounded-[36px] p-10">

            <div className="text-sm text-pink-300 mb-6">
              Open Science
            </div>

            <h4 className="text-4xl leading-tight font-medium">

              Building new forms
              of interdisciplinary research communities.

            </h4>

            <p className="text-neutral-400 leading-relaxed mt-8 text-lg">

              Scientific collaboration, intellectual exchange,
              research collectives, and meaningful long-term inquiry.

            </p>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-28 relative z-10">

        <div className="border border-white/10 bg-gradient-to-br from-violet-500/[0.12] via-blue-500/[0.06] to-emerald-500/[0.08] rounded-[42px] p-14 md:p-16 relative overflow-hidden">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_35%)]" />

          <div className="relative z-10 max-w-4xl">

            <div className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-6">
              Early Access
            </div>

            <h3 className="text-5xl md:text-6xl leading-tight tracking-tight font-medium">

              Join an early collective of people drawn toward biology,
              cognition, systems, and frontier science.

            </h3>

            <p className="text-xl text-neutral-300 leading-relaxed mt-8 max-w-3xl">

              Sangha Space is being shaped by researchers,
              scientists, designers, bioengineers, and intellectually curious people
              interested in meaningful scientific collaboration.

            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap mt-10">

              <a
                href="https://tally.so/r/7R1Z0P"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-full text-sm font-semibold shadow-lg hover:scale-[1.02] hover:opacity-95 transition-all duration-300"
              >
                <span className="text-black">
                  Join Sangha Space
                </span>
              </a>

              <a
                href="https://tally.so/r/zx2eBa"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/10 px-7 py-4 rounded-full text-sm text-white hover:bg-white/[0.03] transition"
              >
                Share Research Interest
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-14 relative z-10">

        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10">

          <div>

            <h5 className="text-xl font-medium tracking-tight">
              Sangha Space
            </h5>

            <p className="text-neutral-500 mt-4 max-w-md leading-relaxed">

              An early interdisciplinary collective exploring
              biology, cognition, scientific discovery,
              and frontier research.

            </p>

          </div>

          <div className="flex flex-col gap-3 text-sm text-neutral-500">

            <a href="#research">Research Directions</a>
            <a href="https://tally.so/r/7R1Z0P">Join Collective</a>
            <a href="https://tally.so/r/zx2eBa">Research Interests</a>
            <a href="mailto:hello@sanghaspace.com">Contact</a>

          </div>

        </div>

      </footer>

    </div>
  );
}