import { useState } from "react";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Contact = () => {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thank you. We'll be in touch shortly.");
    }, 800);
  };

  return (
    <section id="contact" className="py-28 lg:py-40 bg-ink text-ivory relative overflow-hidden">
      <div className="absolute -top-36 -right-36 w-[420px] h-[420px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-accent/15 blur-3xl pointer-events-none" />

      <div className="container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left: copy + details */}
        <div className="lg:col-span-5 slide-left slide-left-delay-1">
          <p className="eyebrow text-ivory/50 mb-5">— Get in Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance mb-8">
            Visit the studio,
            <em className="italic font-light text-primary-glow"> or write to us.</em>
          </h2>
          <p className="text-ivory/70 font-light leading-relaxed mb-10 max-w-md reveal reveal-delay-1">
            For consultations, bridal bookings, course enrolment or studio
            tours reach out below. We typically reply within a day.
          </p>

          <ul className="space-y-6">
            <li className="flex gap-4 reveal reveal-delay-2">
              <span className="mt-1 w-9 h-9 flex items-center justify-center border border-primary-glow/45 text-primary-glow shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <div className="eyebrow text-ivory/50 text-[10px] mb-1">Studio</div>
                <div className="text-ivory/90">
                  Suryabinayak Road, Bhaktapur 44800
                  <br />
                  Nepal
                </div>
              </div>
            </li>
            <li className="flex gap-4 reveal reveal-delay-3">
              <span className="mt-1 w-9 h-9 flex items-center justify-center border border-primary-glow/45 text-primary-glow shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <div className="eyebrow text-ivory/50 text-[10px] mb-1">Telephone</div>
                <a href="tel:+9779800000000" className="text-ivory/90 hover:text-primary-glow transition-colors">
                  +977 980-0000000
                </a>
              </div>
            </li>
            <li className="flex gap-4 reveal reveal-delay-4">
              <span className="mt-1 w-9 h-9 flex items-center justify-center border border-primary-glow/45 text-primary-glow shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <div className="eyebrow text-ivory/50 text-[10px] mb-1">Email</div>
                <a href="mailto:hello@sijjastudio.com" className="text-ivory/90 hover:text-primary-glow transition-colors">
                  hello@sijjastudio.com
                </a>
              </div>
            </li>
          </ul>

          <div className="flex gap-4 mt-10 pt-8 border-t border-ivory/15 reveal reveal-delay-5">
            <a aria-label="Instagram" href="#" className="w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory/80 hover:border-primary-glow hover:text-primary-glow transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a aria-label="Facebook" href="#" className="w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory/80 hover:border-primary-glow hover:text-primary-glow transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: form */}
        <form
          onSubmit={onSubmit}
          className="lg:col-span-7 bg-gradient-to-br from-black/40 to-black/30 border border-primary/30 p-8 md:p-12 rounded-lg shadow-lg slide-right slide-right-delay-2 space-y-7 backdrop-blur-sm hover:border-primary/50 transition-all duration-300"
        >
          <div className="reveal reveal-delay-1">
            <h3 className="text-xl font-serif text-ivory mb-2">Send us a Message</h3>
            <p className="text-ivory/70 text-sm font-light">We'd love to hear from you. Fill out the form below.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field className="reveal reveal-delay-2" name="name" label="Your Name" required />
            <Field className="reveal reveal-delay-3" name="phone" label="Phone" type="tel" />
          </div>
          <Field className="reveal reveal-delay-4" name="email" label="Email" type="email" required />
          <div className="reveal reveal-delay-5">
            <label className="eyebrow text-[10px] block mb-3 text-ivory/70">Interested In</label>
            <Select defaultValue="">
              <SelectTrigger className="w-full bg-white/5 border-primary/25 text-white">
                <SelectValue placeholder="Please select…" />
              </SelectTrigger>
              <SelectContent className="bg-ink border-primary/25 text-white">
                <SelectItem value="bridal" className="text-white">Bridal Booking</SelectItem>
                <SelectItem value="editorial" className="text-white">Editorial / Event Makeup</SelectItem>
                <SelectItem value="course" className="text-white">Course Enrolment</SelectItem>
                <SelectItem value="workshop" className="text-white">Self-Grooming Workshop</SelectItem>
                <SelectItem value="other" className="text-white">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="reveal reveal-delay-6">
            <label className="eyebrow text-[10px] block mb-3 text-ivory/70">Message</label>
            <textarea
              name="message"
              rows={5}
              required
              className="w-full bg-white/5 border border-primary/25 rounded-lg px-4 py-3 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-white/10 transition-all duration-300 font-light resize-none"
            />
          </div>
          <div className="pt-4 reveal reveal-delay-7">
            <button
              type="submit"
              disabled={sending}
              className="w-full group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-primary to-primary/80 text-ivory text-sm uppercase tracking-[0.25em] font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-500 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {sending ? "Sending…" : "Send Enquiry"}
                <span className={`transition-transform duration-500 ${sending ? 'opacity-0' : 'group-hover:translate-x-1'}`}>→</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const Field = ({
  name, label, type = "text", required, className = "",
}: { name: string; label: string; type?: string; required?: boolean; className?: string }) => (
  <div className={className}>
    <label className="eyebrow text-[10px] block mb-3 text-ivory/70">{label}</label>
    <input
      type={type}
      name={name}
      required={required}
      placeholder={type === "email" ? "your@email.com" : ""}
      className="w-full bg-white/5 border border-primary/25 rounded-lg px-4 py-3 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 focus:bg-white/10 transition-all duration-300 font-light hover:border-primary/40"
    />
  </div>
);
