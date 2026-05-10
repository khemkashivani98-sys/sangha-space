export default function SanghaSpacePreview() {
  const categories = [
    'AI',
    'Climate',
    'Robotics',
    'Hackathons',
    'Open Source',
    'Biotech',
  ];

  const heroImages = [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans overflow-hidden relative">

      {/* Ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-500/10 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-fuchsia-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[700px] h-[400px] bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* Navbar */}
      <header className="border-b border-white/10 sticky top-0 bg-black/70 backdrop-blur z-50 relative">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Sangha Space
            </h1>

            <p className="text-neutral-400 mt-1 text-sm">
              Build ambitious projects with the right people.
            </p>
          </div>

          <div className="flex gap-3">

            <a
              href="#community"
              className="border border-white/10 px-5 py-2 rounded-2xl hover:bg-white/5 transition"
            >
              Explore
            </a>

            <a
              href="https://tally.so/r/7R1Z0P"
              target="_blank"
              className="bg-white text-black px-5 py-2 rounded-2xl font-medium hover:opacity-90 transition"
            >
              Join Community
            </a>

          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-32 relative z-10">

        <div className="max-w-5xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] border border-white/10 text-sm mb-8">
            Early builder community
          </div>

          <h2 className="text-6xl md:text-7xl font-bold leading-[0.95] tracking-tight max-w-4xl">
            Find the right people
            <span className="block text-neutral-500">
              to build ambitious things with.
            </span>
          </h2>

          <p className="text-xl text-neutral-400 mt-8 leading-relaxed max-w-3xl">
            Sangha Space is an early community for students, developers,
            researchers, designers, and founders looking for serious collaborators.
          </p>

          <div className="flex gap-4 mt-12 flex-wrap">

            <a
              href="https://tally.so/r/zx2eBa"
              target="_blank"
              className="bg-white text-black px-7 py-4 rounded-2xl text-lg font-medium hover:opacity-90 transition"
            >
              Start a Project
            </a>

            <a
              href="https://tally.so/r/7R1Z0P"
              target="_blank"
              className="border border-white/10 px-7 py-4 rounded-2xl text-lg hover:bg-white/5 transition"
            >
              Join Community
            </a>

          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 mt-10">
            {categories.map((cat, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-full border border-white/10 bg-[#141414] text-sm text-neutral-300"
              >
                {cat}
              </div>
            ))}
          </div>

          {/* Images */}
          <div className="grid md:grid-cols-3 gap-5 mt-16 mb-16">

            {heroImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[28px] border border-white/10 h-[260px]"
              >
                <img
                  src={image}
                  alt="Builders collaborating"
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
            ))}

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">

            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6">
              <div className="text-4xl font-bold">AI</div>
              <div className="text-neutral-400 mt-2">
                Builders & research
              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6">
              <div className="text-4xl font-bold">Climate</div>
              <div className="text-neutral-400 mt-2">
                Sustainability ideas
              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6">
              <div className="text-4xl font-bold">Robotics</div>
              <div className="text-neutral-400 mt-2">
                Hardware & engineering
              </div>
            </div>

            <div className="bg-[#141414] border border-white/10 rounded-3xl p-6">
              <div className="text-4xl font-bold">Startups</div>
              <div className="text-neutral-400 mt-2">
                Founders & hackathons
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Community Themes */}
      <section
        id="community"
        className="max-w-6xl mx-auto px-6 pb-28 relative z-10"
      >

        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] border border-white/10 text-sm mb-6">
            Community Themes
          </div>

          <h3 className="text-5xl md:text-6xl font-bold leading-tight">
            What people are building.
          </h3>

          <p className="text-xl text-neutral-400 mt-6 leading-relaxed">
            Early members are exploring startups, research collaborations,
            hackathon teams, climate projects, robotics labs, AI tooling,
            and open-source ideas.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          <div className="bg-[#141414] border border-white/10 rounded-[32px] p-8">

            <div className="text-sm text-fuchsia-300 mb-5">
              AI & Research
            </div>

            <h4 className="text-3xl font-semibold leading-snug">
              ML tools, research collaborations, startup ideas.
            </h4>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Connect with developers, researchers, and students exploring
              applied AI and ambitious technical ideas.
            </p>

          </div>

          <div className="bg-[#141414] border border-white/10 rounded-[32px] p-8">

            <div className="text-sm text-cyan-300 mb-5">
              Climate & Hardware
            </div>

            <h4 className="text-3xl font-semibold leading-snug">
              Robotics, climate systems, engineering teams.
            </h4>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Meet people building ambitious hardware projects,
              sustainability tools, and deep-tech ideas.
            </p>

          </div>

          <div className="bg-[#141414] border border-white/10 rounded-[32px] p-8">

            <div className="text-sm text-orange-300 mb-5">
              Startups & Hackathons
            </div>

            <h4 className="text-3xl font-semibold leading-snug">
              Find teammates for startups and hackathons.
            </h4>

            <p className="text-neutral-400 mt-6 leading-relaxed">
              Discover builders, designers, developers, and founders
              looking for serious collaborators.
            </p>

          </div>

        </div>

      </section>

      {/* Features */}
      <section className="bg-[#f5f5f4] text-black py-28 relative z-10">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">

          <div className="bg-[#e7e5e4] rounded-[32px] p-8">

            <div className="text-4xl">👥</div>

            <h4 className="text-3xl font-bold mt-6">
              Meet People
            </h4>

            <p className="mt-5 text-[#57534e] leading-relaxed text-lg">
              Meet ambitious builders, hackers, researchers, and startup teammates.
            </p>

          </div>

          <div className="bg-[#e7e5e4] rounded-[32px] p-8">

            <div className="text-4xl">🚀</div>

            <h4 className="text-3xl font-bold mt-6">
              Build Together
            </h4>

            <p className="mt-5 text-[#57534e] leading-relaxed text-lg">
              Turn side projects and hackathons into real companies with the right team.
            </p>

          </div>

          <div className="bg-[#e7e5e4] rounded-[32px] p-8">

            <div className="text-4xl">🛡️</div>

            <h4 className="text-3xl font-bold mt-6">
              Serious Community
            </h4>

            <p className="mt-5 text-[#57534e] leading-relaxed text-lg">
              Curated builders, focused collaboration, and ambitious ideas.
            </p>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-28 relative z-10">

        <div className="bg-gradient-to-br from-fuchsia-600 to-purple-700 rounded-[40px] p-12 md:p-16 overflow-hidden relative shadow-2xl">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]" />

          <div className="relative z-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-6 backdrop-blur">
              Early Community Access
            </div>

            <h3 className="text-5xl md:text-6xl font-bold leading-tight">
              Meet people worth building with.
            </h3>

            <p className="text-xl text-white/80 mt-8 leading-relaxed">
              Join students, hackers, developers, researchers,
              and founders building ambitious ideas together.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">

              <a
                href="https://tally.so/r/7R1Z0P"
                target="_blank"
                className="bg-white text-black px-7 py-4 rounded-2xl text-lg font-semibold hover:opacity-90 transition"
              >
                Join Sangha Space
              </a>

              <a
                href="https://tally.so/r/zx2eBa"
                target="_blank"
                className="border border-white/30 px-7 py-4 rounded-2xl text-lg hover:bg-white/10 transition"
              >
                Start a Project
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-black relative z-10">

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

          <div>

            <h5 className="text-2xl font-semibold">
              Sangha Space
            </h5>

            <p className="text-neutral-400 mt-3 leading-relaxed">
              Built for people who actually want to create things together.
            </p>

          </div>

          <div className="flex flex-col gap-3 text-neutral-400 text-sm">

            <a href="#">About</a>
            <a href="#community">Community</a>
            <a href="#">Builders</a>
            <a href="#">Collaborate</a>
            <a href="mailto:hello@sanghaspace.com">Contact</a>

          </div>

          <div>

            <p className="text-neutral-400 text-sm mb-4">
              Join the early builder community.
            </p>

            <a
              href="https://tally.so/r/7R1Z0P"
              target="_blank"
              className="inline-flex bg-white text-black px-5 py-3 rounded-2xl font-medium"
            >
              Apply to Join
            </a>

          </div>

        </div>

      </footer>

    </div>
  );
}