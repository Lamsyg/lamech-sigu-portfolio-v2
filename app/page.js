
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-6 border-b border-white/10">
        <a href="#" className="text-2xl font-bold">
          LAMECH<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Expertise</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#blog">Blog</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>

        <a href="#contact"
          className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center px-8 md:px-16 py-20 md:py-28">

        <div>
          <p className="text-cyan-400 uppercase tracking-widest text-sm mb-6">
            Systems Administrator | IT Infrastructure
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Lamech Sigu
            <span className="block text-cyan-400 mt-3">
              Technology. Infrastructure. Security.
            </span>
          </h1>

          <p className="text-gray-400 text-lg leading-8 mt-8 max-w-xl">
            I am an IT professional specializing in systems administration,
            healthcare IT, enterprise networking, infrastructure management
            and cybersecurity. I build and maintain secure, reliable
            technology environments.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a href="#projects"
              className="bg-cyan-400 text-black px-7 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition">
              Explore My Work
            </a>

            <a href="#contact"
              className="border border-white/20 px-7 py-3 rounded-lg hover:border-cyan-400 transition">
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Photograph */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-cyan-400/20 blur-xl"></div>

            <div className="relative border-2 border-cyan-400/60 rounded-3xl overflow-hidden">
              <Image
                src="/profile.jpg"
                alt="Lamech Odhiambo Sigu"
                width={500}
                height={600}
                priority
                className="w-full max-w-md h-[480px] object-cover object-top"
              />
            </div>
          </div>
        </div>

      </section>

      {/* Professional Areas */}
      <section className="px-8 md:px-16 py-12 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          {[
            "Systems Administration",
            "Healthcare IT",
            "Network Infrastructure",
            "Cybersecurity"
          ].map((item) => (
            <div key={item}>
              <h3 className="text-cyan-400 font-semibold text-lg">
                {item}
              </h3>
            </div>
          ))}

        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-16 py-24 bg-[#0b192b]">
        <p className="text-cyan-400 uppercase tracking-widest text-sm">
          About Me
        </p>

        <h2 className="text-4xl font-bold mt-4 mb-8">
          Delivering Reliable IT Solutions
        </h2>

        <p className="text-gray-400 leading-8 max-w-3xl">
          I hold a Bachelor's Degree in Computer Science and Information
          Technology. My professional work focuses on IT infrastructure,
          healthcare information systems, network administration,
          security and technology operations.
        </p>
      </section>
   
<section id="expertise" className="py-24 px-6 md:px-12 bg-[#0b1120]">
  <div className="max-w-7xl mx-auto">
    <p className="text-cyan-400 uppercase tracking-widest text-sm mb-3">
      What I Do
    </p>

    <h2 className="text-4xl font-bold text-white mb-5">
      Technical Expertise
    </h2>

    <p className="text-gray-400 max-w-2xl mb-12">
      Building, securing and managing reliable IT environments
      through practical technical solutions.
    </p>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {[
        {
          title: "Systems Administration",
          description: "Windows Server, Linux, user management, Active Directory, virtualization and server maintenance."
        },
        {
          title: "Network Infrastructure",
          description: "LAN/WAN, VLANs, routing, switching, wireless networks, firewalls and network monitoring."
        },
        {
          title: "Cybersecurity",
          description: "Firewall management, access control, MFA, endpoint security, vulnerability management and data protection."
        },
        {
          title: "Healthcare IT",
          description: "HMIS administration, healthcare system integration, laboratory connectivity and user support."
        },
        {
          title: "Backup & Disaster Recovery",
          description: "NAS administration, backup strategies, data recovery and business continuity."
        },
        {
          title: "IT Service Management",
          description: "IT support, incident management, documentation, asset management and technical reporting."
        }
      ].map((item, index) => (
        <div key={index} className="border border-gray-800 rounded-xl p-7 bg-[#111827] hover:border-cyan-400 transition duration-300">
          <h3 className="text-xl font-semibold text-cyan-400 mb-4">
            {item.title}
          </h3>
          <p className="text-gray-400 leading-7">
            {item.description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

{/* TECHNICAL INSIGHTS */}
<section id="blog" className="py-20 px-6 bg-[#0a1728]">
  <div className="max-w-6xl mx-auto">
    <p className="text-cyan-400 font-semibold mb-2">
      KNOWLEDGE SHARING
    </p>

    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
      Technical Insights
    </h2>

    <p className="text-gray-400 mb-10 max-w-2xl">
      Sharing practical insights and experiences in IT infrastructure,
      healthcare technology, network administration and cybersecurity.
    </p>

    <div className="grid md:grid-cols-3 gap-6">

      <article className="bg-[#102238] border border-gray-700 rounded-xl p-6">
        <p className="text-cyan-400 text-sm mb-3">NETWORK SECURITY</p>
        <h3 className="text-white text-xl font-semibold mb-3">
          Healthcare Network Security
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          Insights on healthcare cybersecurity, network security
          and protecting critical IT infrastructure.
        </p>
        <a
          href="https://www.linkedin.com/posts/lamech-sigu-b71432216_healthcareit-healthcarecybersecurity-networksecurity-share-7495954458456158208-dAZH/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-white"
        >
          Read on LinkedIn →
        </a>
      </article>

      <article className="bg-[#102238] border border-gray-700 rounded-xl p-6">
        <p className="text-cyan-400 text-sm mb-3">NETWORK ADMINISTRATION</p>
        <h3 className="text-white text-xl font-semibold mb-3">
          Network Administration in Healthcare
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          Practical perspectives on system administration,
          healthcare IT and network infrastructure.
        </p>
        <a
          href="https://www.linkedin.com/posts/lamech-sigu-b71432216_systemadministration-healthcareit-networkadministration-ugcPost-7515884515433730048-7KEr/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-white"
        >
          Read on LinkedIn →
        </a>
      </article>

      <article className="bg-[#102238] border border-gray-700 rounded-xl p-6">
        <p className="text-cyan-400 text-sm mb-3">CYBERSECURITY</p>
        <h3 className="text-white text-xl font-semibold mb-3">
          Cybersecurity in Healthcare
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          Sharing knowledge on cybersecurity, healthcare IT
          and system administration.
        </p>
        <a
          href="https://www.linkedin.com/posts/lamech-sigu-b71432216_cybersecurity-healthcareit-systemadministrator-share-7491081354768605184-2bPz/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-white"
        >
          Read on LinkedIn →
        </a>
      </article>

    </div>
  </div>
</section>

      {/* Footer */}
      <footer id="contact" className="px-8 md:px-16 py-12 text-center">
        <h2 className="text-3xl font-bold">Let's Connect</h2>
        <p className="text-gray-400 mt-4">
          Open to professional connections and technology opportunities.
        </p>

        <a
  href="https://github.com/Lamsyg"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-7 text-cyan-400 hover:underline"
>
  GitHub Profile
</a>

<div className="flex flex-wrap justify-center gap-6 mt-7">
          
          

  <a
    href="mailto:lamechsigu@gmail.com"
    className="text-cyan-400 hover:text-white transition"
  >
    Email Me →
  </a>

  <a
    href="https://www.linkedin.com/in/lamech-sigu-b71432216/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan-400 hover:text-white transition"
  >
    LinkedIn Profile →
  </a>

  <a
    href="https://github.com/Lamsyg"
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan-400 hover:text-white transition"
  >
    GitHub Profile →
  </a>

</div>


        <p className="text-gray-500 text-sm mt-12">
          © 2026 Lamech Sigu. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}
