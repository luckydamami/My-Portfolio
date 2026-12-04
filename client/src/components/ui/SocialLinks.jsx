import { Mail, ArrowUpRight } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";

function SocialLinks({ email, githubUrl, linkedinUrl }) {
  const links = [
    {
      name: "GitHub",
      href: githubUrl,
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: linkedinUrl,
      icon: Linkedin,
    },
    {
      name: "Email",
      href: email ? `mailto:${email}` : "",
      icon: Mail,
    },
  ].filter((link) => Boolean(link.href));

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.name}
            href={link.href}
            target={link.name === "Email" ? undefined : "_blank"}
            rel={link.name === "Email" ? undefined : "noopener noreferrer"}
            aria-label={link.name}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm text-white/80 transition hover:border-accent hover:bg-accent hover:text-white"
          >
            <Icon size={17} />

            {link.name}

            {link.name !== "Email" && (
              <ArrowUpRight
                size={14}
                className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            )}
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;
