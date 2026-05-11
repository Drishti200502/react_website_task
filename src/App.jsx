export default function HackathonLandingPage() {
  const challenges = [
    'AI-driven traffic signal optimization using live camera feeds.',
    'Wearable-integrated health insights and medication reminder app.',
    'NLP-based legal contract summarizer with key clause extraction.',
    'Flood prediction system using remote sensing and live hydrology feeds.',
    'Secure decentralized digital certificate verification platform.',
    'Immersive remote university campus exploration prototype.',
    'ML-powered smart waste classification using computer vision.',
    'Offline-capable communication app using peer-to-peer protocols.',
    'ISL gesture translator using AI and computer vision.',
    'Mental health conversational assistant with emergency support.',
    'Crop disease detection using aerial imagery analysis.',
    'Spatial audio navigation assistant for visually impaired users.'
  ];

  const timeline = [
    {
      title: 'Registrations Open',
      date: 'Thu, Jul 04, 2025'
    },
    {
      title: 'Problem Statement Session',
      date: 'Thu, Jul 08, 2025'
    },
    {
      title: 'Mentor Connect Begins',
      date: 'Thu, Jul 08, 2025'
    },
    {
      title: 'Mentor Connect Ends',
      date: 'Tue, Jul 16, 2025'
    }
  ];

  const participation = [
    'Undergraduate Students',
    'Graduate / Postgraduate Students',
    'PhD Students / Research Scholars'
  ];

  const faq = [
    {
      q: 'Who can participate in the hackathon?',
      a: 'Undergraduate, Graduate/Postgraduate, and PhD students currently enrolled in an Indian institution.'
    },
    {
      q: 'What should be the ideal team size?',
      a: 'Each team must consist of 3 to 4 members, possibly from different colleges or universities.'
    },
    {
      q: 'What is the cost of participating?',
      a: 'Participation is entirely free. No registration or submission fee is required.'
    },
    {
      q: 'Can a recent graduate participate?',
      a: 'Only current students from the 2024–25 academic year are eligible.'
    }
  ];

  return (
    <div className="bg-black text-white overflow-hidden min-h-screen font-sans selection:bg-cyan-400 selection:text-black">
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulseGlow {
          0%,100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .floating {
          animation: float 6s ease-in-out infinite;
        }

        .glow {
          animation: pulseGlow 4s ease-in-out infinite;
        }

        .spin-slow {
          animation: spinSlow 20s linear infinite;
        }

        .card-hover {
          transition: all 0.4s ease;
        }

        .card-hover:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 0 40px rgba(34,211,238,0.2);
        }

        .image-hover {
          transition: transform 0.5s ease, filter 0.5s ease;
        }

        .image-hover:hover {
          transform: scale(1.08) rotate(2deg);
          filter: brightness(1.15);
        }

        .timeline-slider {
          scrollbar-width: none;
        }

        .timeline-slider::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/60 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">Code the Future</h1>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-cyan-300 transition">About</a>
            <a href="#challenges" className="hover:text-cyan-300 transition">Challenges</a>
            <a href="#timeline" className="hover:text-cyan-300 transition">Schedule</a>
            <a href="#faq" className="hover:text-cyan-300 transition">FAQs</a>
          </nav>

          <button className="bg-cyan-400 text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition-transform">
            Register Now
          </button>
        </div>
      </header>

      <main>
        <section className="relative px-6 py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl glow" />
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl glow" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_50%)]" />
          </div>

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm text-cyan-300 mb-6">
                Where Innovation Becomes Reality
              </span>

              <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
                Code the
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
                  Future
                </span>
              </h2>

              <p className="text-lg text-gray-300 max-w-xl leading-relaxed mb-8">
                Join the Lorem Ipsum Innovation Hackathon and build futuristic solutions powered by AI, machine learning, immersive technologies, and next-generation systems.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="bg-cyan-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                  Apply Now
                </button>

                <button className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative flex justify-center items-center min-h-[700px]">
              <div className="absolute w-[620px] h-[620px] border border-cyan-500/20 rounded-full spin-slow" />
              <div className="absolute w-[500px] h-[500px] border border-cyan-500/20 rounded-full spin-slow" />
              <div className="absolute w-[380px] h-[380px] border border-cyan-400/20 rounded-full spin-slow" />

              <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-20">
                <div className="bg-cyan-600/90 rounded-r-3xl p-6 w-64 backdrop-blur-xl border border-white/10 card-hover">
                  <h4 className="font-bold mb-2">Mentorship from Experts</h4>
                  <p className="text-sm text-gray-200">Gain valuable insights from experienced mentors.</p>
                </div>

                <div className="bg-cyan-600/90 rounded-r-3xl p-6 w-64 backdrop-blur-xl border border-white/10 card-hover">
                  <h4 className="font-bold mb-2">Networking</h4>
                  <p className="text-sm text-gray-200">Connect with innovators and professionals.</p>
                </div>
              </div>

              <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-20">
                <div className="bg-cyan-600/90 rounded-l-3xl p-6 w-64 backdrop-blur-xl border border-white/10 card-hover">
                  <h4 className="font-bold mb-2">Internship Opportunities</h4>
                  <p className="text-sm text-gray-200">Stand a chance to secure internships.</p>
                </div>

                <div className="bg-cyan-600/90 rounded-l-3xl p-6 w-64 backdrop-blur-xl border border-white/10 card-hover">
                  <h4 className="font-bold mb-2">Real World Impact</h4>
                  <p className="text-sm text-gray-200">Build solutions that improve lives.</p>
                </div>
              </div>

              <img
                src="/astronaut.png"
                alt="Astronaut"
                className="floating image-hover w-full max-w-md relative z-10 object-contain"
              />
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-20 bg-white/[0.03] border-y border-white/10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-4xl font-bold mb-6">About the Hackathon</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                The Lorem Ipsum Innovation Hackathon is designed to foster innovation and creativity in advanced technology domains. Participants collaborate on impactful challenges focused on AI, immersive experiences, sustainability, accessibility, and futuristic systems.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              {participation.map((item, index) => (
                <div
                  key={index}
                  className="card-hover bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
                >
                  <div className="text-cyan-300 text-4xl font-black mb-4">0{index + 1}</div>
                  <p className="text-gray-200 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="challenges" className="px-6 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <span className="text-cyan-300 uppercase tracking-[0.3em] text-sm">Innovation Tracks</span>
                <h3 className="text-4xl md:text-5xl font-bold mt-3">Hackathon Challenges</h3>
              </div>

              <button className="border border-white/10 px-6 py-3 rounded-full hover:bg-white/10 transition w-fit">
                Explore All
              </button>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {challenges.map((challenge, index) => (
                <div
                  key={index}
                  className="card-hover group relative overflow-hidden bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-3xl p-8"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <span className="text-cyan-300 text-5xl font-black opacity-40">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="mt-6 text-gray-200 leading-relaxed text-lg">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="timeline" className="px-6 py-24 bg-white/[0.03] border-y border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="text-cyan-300 uppercase tracking-[0.3em] text-sm">Interactive Timeline</span>
              <h3 className="text-4xl md:text-5xl font-bold mt-3">Hackathon Schedule</h3>
            </div>

            <div className="overflow-x-auto timeline-slider pb-6 pt-6">
              <div className="flex gap-10 min-w-max">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className="relative w-[320px]"
                  >
                    <h4 className="text-cyan-500 text-3xl font-semibold mb-8 leading-snug min-h-[100px]">
                      {item.title}
                    </h4>

                    <div className="h-[10px] border border-cyan-500 relative overflow-hidden mb-8">
                      <div className={`absolute left-0 top-0 h-full bg-cyan-500 transition-all duration-700 ${index === 0 ? 'w-full' : 'w-0 hover:w-full'}`} />
                    </div>

                    <p className="text-gray-300 text-2xl font-medium">
                      {item.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 text-gray-400 text-sm">
              Swipe horizontally on touch devices or use trackpad scrolling to navigate the timeline.
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
            <div className="card-hover bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-400/20 rounded-[32px] p-10">
              <h3 className="text-3xl font-bold mb-6">Why Participate?</h3>

              <ul className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <li>✔ Mentorship from industry experts and researchers.</li>
                <li>✔ Networking opportunities with innovators nationwide.</li>
                <li>✔ Internship and collaboration opportunities.</li>
                <li>✔ Build impactful real-world solutions.</li>
              </ul>
            </div>

            <div className="card-hover bg-white/[0.03] border border-white/10 rounded-[32px] p-10">
              <h3 className="text-3xl font-bold mb-6">How to Participate?</h3>

              <div className="grid sm:grid-cols-2 gap-5">
                {['Register', 'Form a Team', 'Choose Challenge', 'Build Solution'].map((step, index) => (
                  <div
                    key={index}
                    className="bg-black/40 rounded-2xl p-6 border border-white/10"
                  >
                    <div className="text-cyan-300 font-black text-3xl mb-3">
                      0{index + 1}
                    </div>
                    <div className="text-lg">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="px-6 py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(168,85,247,0.15),transparent_40%)]" />

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
              <div className="relative overflow-hidden image-hover md:translate-y-16 gallery-card">
                <img src="/gallery1.jpg" alt="Gallery" className="w-full h-full object-cover" />
              </div>

              <div className="relative overflow-hidden image-hover gallery-card">
                <img src="/gallery2.jpg" alt="Gallery" className="w-full h-full object-cover" />
              </div>

              <div className="relative overflow-hidden image-hover md:translate-y-20 gallery-card">
                <img src="/gallery3.jpg" alt="Gallery" className="w-full h-full object-cover" />
              </div>

              <div className="relative overflow-hidden image-hover md:-translate-y-10 gallery-card">
                <img src="/gallery4.jpg" alt="Gallery" className="w-full h-full object-cover" />
              </div>

              <div className="hidden md:block absolute left-[25%] top-[30%] w-[150px] h-[1px] bg-white/80" />
              <div className="hidden md:block absolute left-[50%] top-[55%] w-[150px] h-[1px] bg-white/80" />
              <div className="hidden md:block absolute left-[25%] top-[30%] h-[150px] w-[1px] bg-white/80" />
              <div className="hidden md:block absolute left-[50%] top-[55%] h-[150px] w-[1px] bg-white/80" />
            </div>
          </div>
        </section>

        <section id="faq" className="px-6 py-24 bg-white/[0.03] border-t border-white/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-cyan-300 uppercase tracking-[0.3em] text-sm">Support</span>
              <h3 className="text-4xl md:text-5xl font-bold mt-3">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-5">
              {faq.map((item, index) => (
                <details
                  key={index}
                  className="group bg-black/50 border border-white/10 rounded-2xl p-6 cursor-pointer"
                >
                  <summary className="flex items-center justify-between list-none text-lg font-semibold">
                    {item.q}
                    <span className="group-open:rotate-45 transition-transform text-cyan-300 text-2xl">+</span>
                  </summary>

                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 py-10 border-t border-white/10 text-center text-gray-500 text-sm">
        © 2026 Lorem Ipsum Innovation Hackathon. All rights reserved.
      </footer>
    </div>
  );
}
