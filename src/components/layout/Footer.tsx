import Link from "next/link";
import { Globe, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-container text-on-primary">
      <div className="max-w-container-max mx-auto px-4 lg:px-section-gap py-16 grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="space-y-6">
          <div className="text-headline-lg font-headline-lg font-bold text-on-primary">Klaus & Sons</div>
          <p className="text-on-primary-container opacity-80">
            Serving our neighbors since 1973 with integrity, precision, and reliable service. Your home comfort is our mission.
          </p>
          <div className="flex gap-4">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-accent transition-all hover:scale-110"
              aria-label="Website"
            >
              <Globe className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline-md text-headline-md text-on-primary mb-6">Our Services</h4>
          <ul className="space-y-4 font-label-md">
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Plumbing Services</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">HVAC Repair</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Emergency Service</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Financing Options</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline-md text-headline-md text-on-primary mb-6">Quick Links</h4>
          <ul className="space-y-4 font-label-md">
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Privacy Policy</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Terms of Service</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">About Us</Link></li>
            <li><Link href="#" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-colors inline-block hover:translate-x-1">Our History</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline-md text-headline-md text-on-primary mb-6">Contact Us</h4>
          <div className="space-y-4 font-body-md text-on-primary-container">
            <p className="flex items-start gap-3 hover:translate-x-1 transition-transform cursor-default">
              <MapPin className="text-amber-accent shrink-0 h-5 w-5" />
              9400 Benson Ave, Montclair, CA 91763
            </p>
            <p className="flex items-center gap-3 hover:translate-x-1 transition-transform cursor-default">
              <Phone className="text-amber-accent shrink-0 h-5 w-5" />
              909-982-5698
            </p>
            <p className="flex items-center gap-3 hover:translate-x-1 transition-transform cursor-default">
              <Clock className="text-amber-accent shrink-0 h-5 w-5" />
              Open 24/7 for Emergencies
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-8 px-4 lg:px-section-gap max-w-container-max mx-auto text-center text-sm opacity-60">
        © 2024 Klaus & Sons Plumbing, Heating & Air Conditioning. All rights reserved. Licensed & Bonded.
      </div>
    </footer>
  );
}
