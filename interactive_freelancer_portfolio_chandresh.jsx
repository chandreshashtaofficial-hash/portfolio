export default function FreelancerPortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white font-sans">
      {/* Hero Section */}
      <section className="px-6 py-16 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-3">
              IT Support Specialist | Freelancer
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Hi, I'm <span className="text-cyan-400">Chandresh Ashta</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              I help businesses solve technical issues, optimize systems, and maintain smooth IT operations remotely.
              From Windows troubleshooting to Office 365 support and network setup — I provide fast and reliable solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-cyan-500/30">
                Hire Me
              </button>
              <button className="border border-slate-600 hover:border-cyan-400 px-6 py-3 rounded-2xl transition">
                View Services
              </button>
            </div>

            <div className="flex gap-8 mt-10">
              <div>
                <h2 className="text-3xl font-bold text-cyan-400">24/7</h2>
                <p className="text-slate-400">Remote Support</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-cyan-400">100+</h2>
                <p className="text-slate-400">Issues Resolved</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-cyan-400">Fast</h2>
                <p className="text-slate-400">Response Time</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl backdrop-blur-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              </div>

              <div className="space-y-4 text-sm font-mono text-slate-300">
                <p>
                  <span className="text-cyan-400">✔</span> Windows Troubleshooting
                </p>
                <p>
                  <span className="text-cyan-400">✔</span> Office 365 Support
                </p>
                <p>
                  <span className="text-cyan-400">✔</span> Network Setup
                </p>
                <p>
                  <span className="text-cyan-400">✔</span> Antivirus & Security
                </p>
                <p>
                  <span className="text-cyan-400">✔</span> Remote Desktop Assistance
                </p>
                <p>
                  <span className="text-cyan-400">✔</span> System Optimization
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 md:px-16 lg:px-24 py-16 bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">My Services</h2>
            <p className="text-slate-400 text-lg">
              Professional IT support services for individuals and businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Windows & PC Troubleshooting',
                desc: 'Fix system errors, slow performance, crashes, and software issues remotely.',
              },
              {
                title: 'Office 365 & Email Support',
                desc: 'Setup, troubleshoot, and manage Outlook, Teams, OneDrive, and Office apps.',
              },
              {
                title: 'Network Setup & Connectivity',
                desc: 'Resolve WiFi, LAN, IP conflicts, printer sharing, and network issues.',
              },
              {
                title: 'Remote IT Assistance',
                desc: 'Quick remote support for urgent technical problems and maintenance.',
              },
              {
                title: 'Cyber Security Basics',
                desc: 'Antivirus setup, malware removal, and security best practices.',
              },
              {
                title: 'System Optimization',
                desc: 'Improve speed, startup performance, and overall PC health.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-slate-800/70 hover:bg-slate-800 transition border border-slate-700 rounded-3xl p-6 shadow-lg hover:scale-105 duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-cyan-400">
                  {service.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="px-6 md:px-16 lg:px-24 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Why Clients Choose Me</h2>
            <div className="space-y-5">
              {[
                'Fast communication and quick issue resolution',
                'Affordable pricing for startups and individuals',
                'Professional and secure remote support',
                'Hands-on experience in IT infrastructure',
                'Dedicated support until the issue is solved',
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-cyan-500 w-3 h-3 rounded-full mt-2"></div>
                  <p className="text-slate-300 text-lg">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/30 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold mb-6 text-cyan-400">
              Ready to Solve Your IT Problems?
            </h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Whether you need urgent troubleshooting, system setup, or ongoing IT support, I’m here to help remotely.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />
              <textarea
                rows="4"
                placeholder="Describe your issue"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              ></textarea>

              <button className="w-full bg-cyan-500 hover:bg-cyan-400 transition py-3 rounded-xl font-semibold shadow-lg shadow-cyan-500/30">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-400">
        <p>
          © 2026 Chandresh Ashta — Freelance IT Support Specialist
        </p>
      </footer>
    </div>
  );
}
