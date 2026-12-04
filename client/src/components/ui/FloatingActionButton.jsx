import { FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

function FloatingActionButton() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim();

  const message =
    "Hi! I came across your portfolio and would like to connect with you.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const actions = [
    {
      id: "contact",
      label: "Send a message",
      icon: Mail,
      href: "#contact",
      color: "bg-accent hover:bg-blue-700",
      external: false,
    },
    {
      id: "whatsapp",
      label: "Chat on WhatsApp",
      icon: FaWhatsapp,
      href: whatsappUrl,
      color: "bg-[#25D366] hover:bg-[#1EBE5D]",
      external: true,
    },
  ].filter(
    (action) =>
      action.id !== "whatsapp" || /^\d{7,15}$/.test(whatsappNumber || ""),
  );

  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
    >
      {actions.map((action, index) => {
        const Icon = action.icon;

        return (
          <a
            key={action.id}
            href={action.href}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noopener noreferrer" : undefined}
            aria-label={action.label}
            style={{
              animationDelay: `${index * 150}ms`,
            }}
            className={`fab-enter group relative flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transform-none sm:h-14 sm:w-14 ${action.color}`}
          >
            {/* Tooltip */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full mr-4 hidden translate-x-2 whitespace-nowrap rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
            >
              {action.label}
            </span>

            {/* Icon */}
            <Icon
              size={25}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        );
      })}
    </aside>
  );
}

export default FloatingActionButton;
