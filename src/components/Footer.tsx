import Link from "next/link"

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Column 1: About Projexo */}
                    <div>
                        <Link href="/" className="inline-block mb-4">
                            <img src="/images/logo.png" alt="PROJEXO" className="h-8 md:h-10 w-auto object-contain filter brightness-0 invert" />
                        </Link>
                        <p className="text-sm text-slate-300 font-medium mb-2">
                            Write Better. Build Better. Submit Smarter.
                        </p>
                        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                            Expert project help — code, reports, research for students.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">In</a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">Li</a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">Tw</a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">Wa</a>
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-lg">Services</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#services" className="hover:text-primary transition-colors">Project Report</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Research Paper</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Technical Project</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Combo Package</Link></li>
                            <li className="pt-2"><Link href="#services" className="text-primary font-medium hover:underline">View Pricing</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Support */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-lg">Support</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#faq" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#faq" className="hover:text-primary transition-colors">FAQs</Link></li>
                            <li><Link href="#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="#contact" className="hover:text-success transition-colors">Emergency Support</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Company */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-lg">Company</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Refund Policy</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500">
                        © 2026 Projexo. All rights reserved.
                    </p>
                    <p className="text-sm text-slate-500 font-medium">
                        Made with ❤️ in India
                    </p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

