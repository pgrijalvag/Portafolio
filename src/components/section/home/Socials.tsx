import { Icon } from "@iconify/react";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/Samuel19012002",
    icon: "mdi:github",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/tuusuario",
    icon: "mdi:instagram",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/samuel-rivadeneira-3478341a7",
    icon: "mdi:linkedin",
  },
];

export default function Socials() {
  return (
    <div
      id="socials__container"
      className="hidden w-screen justify-center items-center md:w-fit
        md:flex md:h-screen">

      <div className="flex flex-row py-2 px-2 rounded-2xl gap-6 items-center
        md:gap-6 md:py-4 md:px-2 md:flex-col md:h-fit 
        bg-purple-steel-200/20 backdrop-blur-lg">
        {/* Línea superior */}
        <div className="h-px w-24 md:w-px md:h-24 bg-gray-400 " />

        {socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-accent-cyan transition"
            aria-label={social.name}
          >
            <Icon icon={social.icon} width="28" height="28" />
          </a>
        ))}

        {/* Línea inferior */}
        <div className="h-px w-24 md:w-px md:h-24 bg-gray-400" />
      </div>
    </div>
  );
}
