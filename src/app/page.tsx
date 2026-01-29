import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <main className="scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur border-b z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">Munazza</h1>
          <div className="space-x-5 text-sm">
            <a href="#home" className="hover:text-slate-900">Home</a>
            <a href="#about" className="hover:text-slate-900">About</a>
            <a href="#skills" className="hover:text-slate-900">Skills</a>
            <a href="#projects" className="hover:text-slate-900">Projects</a>
            <a href="#contact" className="hover:text-slate-900">Contact</a>
          </div>
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="min-h-screen flex items-center pt-24">
        <div className="max-w-6xl mx-auto px-6 md:flex items-center gap-12">
          <Image
            src="/munazza.jpeg"
            alt="Munazza"
            width={220}
            height={220}
            className="rounded-full mx-auto"
          />
          <div className="text-center md:text-left space-y-4">
            <h2 className="text-4xl font-bold">Munazza Javed</h2>
            <p className="text-slate-600">Frontend Developer | Next.js</p>
            <p className="text-slate-500 max-w-md">
              I create modern, responsive, and clean websites using Next.js &
              Tailwind CSS.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#contact" className="px-6 py-2 bg-slate-900 text-white rounded-lg">
                Contact
              </a>
              <a href="#about" className="px-6 py-2 border rounded-lg">
                About Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <h2 className="text-2xl font-bold">About Me</h2>
          <p className="text-slate-600">
            I am a passionate frontend developer focused on creating elegant,
            user-friendly interfaces with clean code and smooth experience.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-8 text-center">Skills & Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Next.js", "React", "TypeScript", "Tailwind CSS", "UI Design", "Responsive Design"].map(
              (skill) => (
                <div
                  key={skill}
                  className="p-6 bg-white rounded-xl shadow hover:shadow-md transition text-center"
                >
                  {skill}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 bg-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-8 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <h3 className="font-semibold">Portfolio Website</h3>
              <p className="text-slate-600 text-sm mt-2">
                Next.js + Tailwind CSS
              </p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-md transition">
              <h3 className="font-semibold">Landing Page</h3>
              <p className="text-slate-600 text-sm mt-2">
                Responsive UI design
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20">
        <div className="max-w-md mx-auto px-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Contact Me</h2>
          <form className="space-y-4">
            <input className="w-full p-3 border rounded-lg" placeholder="Name" />
            <input className="w-full p-3 border rounded-lg" placeholder="Email" />
            <textarea
              className="w-full p-3 border rounded-lg"
              placeholder="Message"
              rows={4}
            />
            <button className="w-full bg-slate-900 text-white py-3 rounded-lg">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-sm text-slate-500">
        © 2026 Munazza Javed. All rights reserved.
      </footer>

    </main>
  );
}
