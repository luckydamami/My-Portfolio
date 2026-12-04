import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { profile } from "../../data/profile.js";
import SocialLinks from "../ui/SocialLinks.jsx";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink px-6 pb-8 pt-20 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Main Footer Content */}
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          {/* Developer Branding */}
          <div>
            <a href="#home" className="text-2xl font-bold tracking-tight">
              {profile.name}
              <span className="text-accent">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              {profile.role} focused on building modern, responsive and
              user-friendly web applications. Always learning, building and
              improving.
            </p>

            {/* Resume Button */}
            {profile.resumePath && (
              <a
                href={profile.resumePath}
                download="Lucky-Damami-Resume.pdf"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Download Resume
                <Download size={17} />
              </a>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-white/60 transition hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest">
              Let's Connect
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/60">
              Interested in working together or discussing an opportunity? Let's
              connect.
            </p>

            <div className="mt-6 text-white">
              <SocialLinks
                email={profile.email}
                githubUrl={profile.githubUrl}
                linkedinUrl={profile.linkedinUrl}
              />
            </div>

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="mt-7 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-accent"
              >
                {profile.email}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/50">
            © {currentYear} {profile.name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-white/80 transition hover:border-accent hover:bg-accent hover:text-white"
          >
            Back to Top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
