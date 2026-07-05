import Link from "next/link";
import Container from "./ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#071a3d]">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <div className="text-xl font-semibold tracking-[0.35em] text-white">
              OBTRIQ
            </div>

            <p className="mt-4 max-w-sm leading-7 text-slate-400">
              Market intelligence, built on evidence.
            </p>

            <p className="mt-6 text-sm text-slate-500">
              © {new Date().getFullYear()} Obtriq. All rights reserved.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white">
              Platform
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>
                <a href="#product" className="hover:text-white transition-colors">
                  Product
                </a>
              </li>

              <li>
                <a href="#research" className="hover:text-white transition-colors">
                  Research
                </a>
              </li>

              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#learn" className="hover:text-white transition-colors">
                  Learning Centre
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white">
              Company
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>

              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  href="/risk-disclaimer"
                  className="hover:text-white transition-colors"
                >
                  Risk Disclaimer
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </Container>
    </footer>
  );
}