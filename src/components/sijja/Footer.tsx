export const Footer = () => {
  return (
    <footer className="bg-ink text-ivory pt-20 pb-10">
      <div className="container reveal">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ivory/15">
          <div className="md:col-span-5 reveal reveal-delay-1">
            <div className="font-serif text-3xl mb-4">
              Sijja <span className="italic font-light text-primary-glow">Studio</span>
            </div>
            <p className="text-ivory/60 font-light leading-relaxed max-w-sm text-sm">
              Makeup studio &amp; training center in Bhaktapur.
              Bridal couture, editorial artistry, and a quiet academy
              for the next generation of beauty professionals.
            </p>
          </div>

          <div className="md:col-span-3 reveal reveal-delay-2">
            <p className="eyebrow text-ivory/50 mb-5 text-[10px]">Explore</p>
            <ul className="space-y-3 text-sm">
              {["About", "Services", "Courses", "Gallery", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-ivory/80 hover:text-primary-glow transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 reveal reveal-delay-3">
            <p className="eyebrow text-ivory/50 mb-5 text-[10px]">Studio Hours</p>
            <ul className="space-y-2 text-sm text-ivory/80 font-light">
              <li className="flex justify-between"><span>Sunday – Friday</span><span>10:00 – 19:00</span></li>
              <li className="flex justify-between"><span>Saturday</span><span>By Appointment</span></li>
            </ul>
            <p className="eyebrow text-ivory/50 mt-8 mb-3 text-[10px]">Address</p>
            <p className="text-sm text-ivory/80 font-light">Suryabinayak Road, Bhaktapur 44800, Nepal</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-ivory/50 reveal reveal-delay-4">
          <p>© {new Date().getFullYear()} Sijja Makeup Studio &amp; Training Center. All rights reserved.</p>
          <p className="eyebrow text-[10px]">Crafted with care · Bhaktapur</p>
        </div>
      </div>
    </footer>
  );
};
