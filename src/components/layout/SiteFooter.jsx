import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";
import { LINKEDIN_URL } from "@/lib/seo";

// LINKEDIN_URL lives in src/lib/seo.js. If it is ever emptied, the icon is hidden
// (a generic linkedin.com link is worse than no link).

export default function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white/95 pt-14 pb-7">
      <div className="max-w-[1240px] mx-auto px-6 md:px-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <nav className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end">
            <Link to="/services" className="text-sm hover:text-gold-soft transition-colors">Services</Link>
            <Link to="/about" className="text-sm hover:text-gold-soft transition-colors">About</Link>
            <Link to="/portfolio" className="text-sm hover:text-gold-soft transition-colors">Portfolio</Link>
            <Link to="/contact" className="text-sm hover:text-gold-soft transition-colors">Contact</Link>
            <Link to="/privacy" className="text-sm hover:text-gold-soft transition-colors">Privacy</Link>
            <Link to="/terms" className="text-sm hover:text-gold-soft transition-colors">Terms</Link>
          </nav>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xs">Office: 177 SW Range Ave, Madison, FL 32340</span>
            <span className="text-xs">Mailing: PO Box 5642, Tallahassee, FL 32314</span>
            <span className="text-xs">
              Phone:{" "}
              <a href="tel:+18507211804" className="hover:text-gold-soft transition-colors">
                (850) 721-1804
              </a>
            </span>
            <span className="text-xs">
              &copy; {new Date().getFullYear()} Lymnea Group LLC dba LConnectiQ
            </span>
          </div>
          <div className="flex gap-3">
            {LINKEDIN_URL && (
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 border border-white/15 rounded-sm flex items-center justify-center hover:bg-[#9a8200] hover:border-[#9a8200] hover:text-navy transition-all duration-300"
            >
              <Linkedin size={16} />
            </a>
            )}
            <a
              href="mailto:info@lconnectiq.com"
              aria-label="Email"
              className="w-9 h-9 border border-white/15 rounded-sm flex items-center justify-center hover:bg-[#9a8200] hover:border-[#9a8200] hover:text-navy transition-all duration-300"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}