import { MapPin, Phone, Instagram } from 'lucide-react';

interface ContactItemProps {
  icon: React.ReactNode;
  title: string;
  info: string;
  link?: string;
}

function ContactItem({ icon, title, info, link }: ContactItemProps) {
  const content = (
    <div className="group text-center">
      <div className="mb-6 inline-flex">
        <div className="w-14 h-14 rounded-full border border-neutral-700 flex items-center justify-center transition-all duration-500 group-hover:border-[#c9a961] group-hover:bg-[#c9a961]/5">
          <div className="text-neutral-400 group-hover:text-[#c9a961] transition-colors duration-500">
            {icon}
          </div>
        </div>
      </div>
      <h3 className="text-xs font-medium uppercase tracking-[0.2em] mb-3 text-neutral-500">
        {title}
      </h3>
      <p className="text-base font-light text-neutral-300">
        {info}
      </p>
    </div>
  );

  if (link) {
    return (
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="block hover:opacity-100 transition-opacity duration-300"
      >
        {content}
      </a>
    );
  }

  return content;
}

export function ContactSection() {
  return (
    <section className="py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6 text-neutral-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Visit Us
          </h2>
          <div className="w-16 h-[1px] bg-[#c9a961] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto">
          <ContactItem
            icon={<MapPin size={24} strokeWidth={1.5} />}
            title="Location"
            info="Uch-Porta, Dilshod kafel"
          />
          <ContactItem
            icon={<Phone size={24} strokeWidth={1.5} />}
            title="Phone"
            info="+998 93 619 80 00"
            link="tel:+998936198000"
          />
          <ContactItem
            icon={<Instagram size={24} strokeWidth={1.5} />}
            title="Instagram"
            info="@ds_coffee_khonqa"
            link="https://instagram.com/ds_coffee_khonqa"
          />
        </div>
      </div>
    </section>
  );
}