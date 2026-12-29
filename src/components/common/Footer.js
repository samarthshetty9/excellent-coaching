import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* LEFT COLUMN: Logo & About */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="relative h-12 w-12 overflow-hidden">
                                <Image
                                    src="/assets/img29.png"
                                    alt="Excellent Coaching Classes Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold uppercase tracking-wide text-[#941932]">Excellent</span>
                                <span className="text-xs font-semibold tracking-wide text-gray-700">Coaching Classes Dharwad</span>
                            </div>
                        </div>

                        <p className="text-sm font-semibold text-gray-800 leading-relaxed mb-6">
                            "The only institution in Karnataka to send the highest number of students to Sainik School every year."
                        </p>

                        <div className="flex gap-3">
                            <a
                                href="https://www.instagram.com/excellent_coaching_dharwad/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Excellent Coaching Classes on Instagram"
                                className="w-9 h-9 rounded-full bg-[#941932] text-white flex items-center justify-center hover:bg-[#6d1226] transition-colors"
                            >
                                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.43-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 3.05A6.75 6.75 0 1 0 18.75 12 6.75 6.75 0 0 0 12 5.25zm0 11.13A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38zM18.9 3.6a1.58 1.58 0 1 0 1.58 1.58A1.58 1.58 0 0 0 18.9 3.6z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* CENTER COLUMN: Contact Info */}
                    <div className="lg:col-span-1 pl-0 lg:pl-10">
                        <h3 className="text-sm font-bold text-black uppercase tracking-wider mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="mailto:excellentdwd@gmail.com" className="text-sm font-bold text-gray-800 hover:text-[#941932]">
                                    excellentdwd@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+919538001300" className="text-sm font-bold text-gray-800 hover:text-[#941932]">
                                    +91 9538001300
                                </a>
                            </li>
                            <li>
                                <span className="text-sm font-bold text-gray-800">Terms and conditions</span>
                            </li>
                            <li>
                                <span className="text-sm font-bold text-gray-800">Privacy &amp; policy</span>
                            </li>
                            <li>
                                <a href="/contact" className="text-sm font-bold text-gray-800 hover:text-[#941932]">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* RIGHT COLUMN: Classroom photo */}
                    <div className="lg:col-span-2">
                        <div className="w-full h-full min-h-[250px] relative overflow-hidden rounded-xl border-2 border-[#c8a24a]/50 shadow-lg">
                            <img
                                src="/assets/img35.ec86f164241358127498.png"
                                alt="A class in progress at Excellent Coaching Classes, Dharwad"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Popular pages */}
                <div className="border-t border-gray-100 pt-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-black mb-3">Popular pages</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-gray-800">
                        <li><Link href="/blog" className="hover:text-[#941932]">Blog</Link></li>
                        <li><Link href="/best-coaching-classes-in-dharwad" className="hover:text-[#941932]">Best coaching classes in Dharwad</Link></li>
                        <li><Link href="/sainik-school-coaching-in-dharwad" className="hover:text-[#941932]">Sainik School coaching in Dharwad</Link></li>
                        <li><Link href="/navodaya-coaching-in-dharwad" className="hover:text-[#941932]">Navodaya coaching in Dharwad</Link></li>
                        <li><Link href="/class-4-and-5-entrance-coaching-dharwad" className="hover:text-[#941932]">Class 4 and Class 5 entrance coaching</Link></li>
                    </ul>
                </div>

                {/* Part of Excellent Group */}
                <div className="rounded-2xl border border-[#f0e6d2] bg-[#fbf7f0] px-6 py-5 text-center">
                    <p className="text-sm font-semibold leading-relaxed text-[#0d1b2a]">
                        Excellent Coaching Classes, Dharwad is part of{" "}
                        <a
                            href="https://excellentgroup.org.in"
                            className="font-bold text-[#941932] underline decoration-[#c8a24a] decoration-2 underline-offset-2 hover:text-[#6d1226]"
                        >
                            Excellent Group of Institutions
                        </a>
                        .
                    </p>
                </div>

                {/* Bottom Copyright */}
                <div className="text-center pt-8 border-t border-gray-100">
                    <p className="text-sm font-semibold text-gray-800">
                        © 2026 <span className="font-bold">Excellent Coaching Classes, Dharwad</span>. All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    )
}

