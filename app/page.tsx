import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import {
    ArrowRight, Check, Columns3, ExternalLink, Filter, History, Move, NotebookPen, Puzzle, Sparkles, Table2,
} from 'lucide-react';
import { AnimatedGridPattern } from '@/components/magicui/animated-grid-pattern';
import { BorderBeam } from '@/components/magicui/border-beam';
import { HeroBoardPreview } from '@/components/landing/HeroBoardPreview';
import { HeroOfferScene } from '@/components/landing/HeroOfferScene';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { Reveal, RevealGroup, RevealItem } from '@/components/common/Reveal';
import { StatsGrid } from '@/components/landing/StatsGrid';

const EXTENSION_URL = 'https://chromewebstore.google.com/detail/job-tracker-extension/gmpcfhjnmladcmlnpemnegmiddeebdce';

const features = [
    {
        icon: Columns3,
        wide: true,
        title: 'Kanban Board View',
        desc: 'Visualize your entire job search pipeline at a glance. Five customizable columns: Applied, Interview, Offer, Rejected and Withdrawn. Drag and drop cards between stages to track your progress effortlessly.',
    },
    {
        icon: Move,
        title: 'Drag & Drop',
        desc: 'Move applications between status columns with simple drag and drop. Update job status instantly by dragging cards to the appropriate column. No forms, no clicks—just natural, intuitive movement.',
    },
    {
        icon: NotebookPen,
        title: 'Notes & Details',
        desc: 'Add notes to each application to track important details. Store company information, job titles, locations, and any other details you need. Keep everything in one place for easy reference.',
    },
    {
        icon: History,
        title: 'Status History',
        desc: 'View complete history of status changes for every application. Track when you applied, when you got interviews, and see the full timeline of your job search journey. Never lose track of important dates.',
    },
    {
        icon: ExternalLink,
        title: 'Direct Job Links',
        desc: 'Save the source URL for each job posting. Click on the source to instantly open the original job listing in a new tab. Quick access to job descriptions whenever you need them for interview prep.',
    },
    {
        icon: Filter,
        title: 'Filter & Sort',
        desc: 'Filter applications by status, company, or applied date. Sort your jobs to find what you need quickly. Focus on specific companies or time periods with powerful filtering options.',
    },
    {
        icon: Table2,
        wide: true,
        title: 'Table View',
        desc: 'Switch between Kanban board and a clean table view with a single click. The table view lets you see all your applications in a compact list with bulk selection and delete — perfect for quick reviews.',
    },
];

const steps = [
    {
        title: 'Add Jobs',
        body: (
            <>
                Create cards manually with company name, position, location, and job posting link — or use the{' '}
                <a href="#extension" className="text-[#00FFA3] hover:underline">Chrome extension</a> to add LinkedIn jobs in one click.
            </>
        ),
    },
    { title: 'Track Progress', body: 'Drag cards between columns as your applications move through different stages of the interview process.' },
    { title: 'Land Offers', body: 'View your application history, filter by company or date, and stay organized until you land your dream job.' },
];

const primaryButton =
    'group inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#00FFA3] text-[#0A0E27] font-bold uppercase border-2 border-[#00FFA3] hover:bg-transparent hover:text-[#00FFA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]';

export default async function Home() {
    const session = await getServerSession(authOptions);
    if (session && !session.error) {
        redirect('/dashboard');
    }
    return (
        <div className="min-h-screen bg-[#050816] text-[#E8F0FF] overflow-x-hidden">
            {/* Background grid */}
            <div className="fixed inset-0 bg-[linear-gradient(90deg,rgba(0,255,163,0.03)_1px,transparent_1px),linear-gradient(rgba(0,255,163,0.03)_1px,transparent_1px)] bg-[length:50px_50px] pointer-events-none" />

            <LandingHeader />

            {/* Hero */}
            <section className="relative z-10 px-[5%] pt-12 pb-20 md:pt-20 md:pb-28">
                {/* Blinking green squares, faded out towards the edges */}
                <AnimatedGridPattern
                    numSquares={30}
                    maxOpacity={0.25}
                    duration={3}
                    repeatDelay={1}
                    className="text-[#00FFA3] fill-[#00FFA3]/20 stroke-[#00FFA3]/10 [mask-image:radial-gradient(600px_circle_at_30%_40%,white,transparent)]"
                />
                <div className="pointer-events-none absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-[#00FFA3]/10 blur-3xl" />

                <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
                    <div>
                        <Reveal y={12}>
                            <span className="inline-flex items-center gap-2 border border-[#00FFA3]/30 bg-[#00FFA3]/10 px-4 py-1.5 text-xs uppercase tracking-widest font-semibold text-[#00FFA3]">
                                <Sparkles size={14} aria-hidden="true" />
                                Free · Chrome extension · AI cover letters
                            </span>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h1 className="mt-6 text-5xl md:text-6xl 2xl:text-7xl font-extrabold leading-[1.05] mb-6 [text-wrap:balance]">
                                Never Lose Track<br />
                                <span className="bg-gradient-to-r from-[#00FFA3] to-[#FFD93D] bg-clip-text text-transparent">
                                    Of Your Dream Job
                                </span>
                            </h1>
                        </Reveal>
                        <Reveal delay={0.16}>
                            <p className="text-lg md:text-xl text-[#8B92B0] max-w-xl mb-10 leading-relaxed">
                                A simple, powerful Kanban board to organize your job applications.
                                Track every opportunity from applied to offer in one clean dashboard.
                            </p>
                        </Reveal>
                        <Reveal delay={0.24} className="flex flex-col sm:flex-row gap-4">
                            <Link href="/login" className={primaryButton}>
                                Get Started
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </Link>
                            <a
                                href="#features"
                                className="inline-flex items-center justify-center px-10 py-4 font-bold uppercase border-2 border-white/15 text-[#E8F0FF] hover:border-[#00FFA3] hover:text-[#00FFA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFA3]"
                            >
                                See Features
                            </a>
                        </Reveal>
                    </div>

                    {/* Many applications in, one offer out */}
                    <Reveal delay={0.3} y={32} className="relative">
                        <div className="pointer-events-none absolute inset-x-10 bottom-6 top-16 rounded-full bg-[#00FFA3]/10 blur-3xl" aria-hidden="true" />
                        <HeroOfferScene />
                    </Reveal>
                </div>
            </section>

            <StatsGrid />

            {/* About */}
            <section id="about" className="relative z-10 py-28 px-[5%] max-w-7xl mx-auto scroll-mt-24">
                <Reveal>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-4">Keep It Simple</h2>
                    <p className="text-center text-[#8B92B0] text-xl mb-12 max-w-3xl mx-auto">
                        Job searching is stressful enough. Your tracker should not be.
                    </p>
                </Reveal>
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                <Reveal delay={0.1}>
                    <div className="p-10 md:p-12 bg-white/5 border border-white/10 border-l-4 border-l-[#00FFA3] space-y-6 text-[#8B92B0] text-lg leading-relaxed">
                        <p>Job Tracker is a straightforward Kanban board designed specifically for job seekers. No bloat, no unnecessary features—just a clean way to visualize and manage your job applications.</p>
                        <p>Track your applications across five stages: Applied, Interview, Offer, Rejected and Withdrawn. Drag and drop cards between columns, add notes, and keep everything organized in one place.</p>
                        <p>Perfect for anyone actively job hunting who wants a simple, visual way to stay on top of their search without the complexity of project management tools.</p>
                    </div>
                </Reveal>
                <Reveal delay={0.2}>
                    <HeroBoardPreview />
                </Reveal>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="relative z-10 py-28 px-[5%] max-w-7xl mx-auto scroll-mt-24">
                <Reveal>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-4">Everything You Need</h2>
                    <p className="text-center text-[#8B92B0] text-xl mb-16 max-w-2xl mx-auto">
                        Simple, focused features that actually help you land your next role.
                    </p>
                </Reveal>

                <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {/* Kanban and Table span two columns so the seven cards fill three full rows */}
                    {features.map(({ icon: Icon, title, desc, wide }) => (
                        <RevealItem
                            key={title}
                            className={`${wide ? "lg:col-span-2" : ""} group relative overflow-hidden bg-gradient-to-br from-[#0A0E27]/80 to-[#0A0E27]/40 border border-white/10 p-10 hover:border-[#00FFA3]/60 hover:-translate-y-1.5 transition-[border-color,transform] duration-300`}
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00FFA3] to-[#FFD93D] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#00FFA3]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#00FFA3]/15" />
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center border border-[#00FFA3]/30 bg-[#00FFA3]/10 transition-transform duration-300 group-hover:scale-110">
                                <Icon size={28} strokeWidth={1.5} className="text-[#00FFA3]" aria-hidden="true" />
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">{title}</h3>
                            <p className="text-[#8B92B0] leading-relaxed">{desc}</p>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </section>

            {/* AI Cover Letter */}
            <section id="ai" className="relative z-10 py-28 px-[5%] max-w-7xl mx-auto scroll-mt-24">
                <Reveal>
                    <div className="bg-gradient-to-br from-[#FFD93D]/10 to-[#FF6B6B]/5 border border-[#FFD93D]/30 p-10 md:p-16 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-72 h-72 bg-[#FFD93D]/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <div className="inline-flex items-center gap-2 bg-[#FFD93D]/10 border border-[#FFD93D]/30 px-4 py-2 mb-6 text-[#FFD93D] text-sm uppercase tracking-widest font-bold">
                                    <Sparkles size={16} aria-hidden="true" />
                                    <span>AI-Powered</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                                    Cover Letters<br />
                                    <span className="bg-gradient-to-r from-[#FFD93D] to-[#FF6B6B] bg-clip-text text-transparent">
                                        Written in Seconds
                                    </span>
                                </h2>
                                <p className="text-[#8B92B0] text-lg leading-relaxed mb-8 max-w-xl">
                                    Stop spending hours writing the same cover letter with different company names. Upload your CV once — then generate a fully tailored cover letter for any job with a single click, powered by Llama AI.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {[
                                        'Reads your CV to highlight your most relevant experience',
                                        'Analyses the job description to match the role',
                                        'Generates a natural, personalised cover letter instantly',
                                        'Available directly inside the Chrome extension popup',
                                    ].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-[#8B92B0]">
                                            <Check size={18} strokeWidth={3} className="text-[#FFD93D] shrink-0" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/login"
                                    className="group inline-flex items-center gap-3 px-10 py-4 bg-[#FFD93D] text-[#0A0E27] font-bold uppercase hover:bg-transparent hover:text-[#FFD93D] border-2 border-[#FFD93D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD93D]"
                                >
                                    Try It Free
                                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                </Link>
                            </div>
                            <div className="flex-shrink-0 flex flex-col items-center gap-6">
                                <div className="relative w-60 bg-gradient-to-br from-[#0A0E27] to-[#0A0E27]/60 border border-[#FFD93D]/40 p-6 space-y-3 overflow-hidden">
                                    <div className="text-[#FFD93D] text-xs uppercase tracking-widest font-bold mb-4">Cover Letter Preview</div>
                                    {['w-full', 'w-4/5', 'w-full', 'w-3/4', 'w-full', 'w-5/6', 'w-full', 'w-2/3'].map((w, i) => (
                                        <div key={i} className={`h-2 rounded ${w} ${i % 2 ? 'bg-[#FFD93D]/15' : 'bg-[#FFD93D]/25'}`} />
                                    ))}
                                    <BorderBeam size={80} duration={6} colorFrom="#FFD93D" colorTo="#FF6B6B" />
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#FFD93D]">~5s</div>
                                    <div className="text-[#8B92B0] text-xs uppercase tracking-widest mt-1">Generation Time</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* Chrome Extension */}
            <section id="extension" className="relative z-10 py-28 px-[5%] max-w-7xl mx-auto scroll-mt-24">
                <Reveal>
                    <div className="bg-gradient-to-br from-[#00FFA3]/10 to-[#FFD93D]/5 border border-[#00FFA3]/30 p-10 md:p-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FFA3]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <div className="inline-flex items-center gap-2 bg-[#00FFA3]/10 border border-[#00FFA3]/30 px-4 py-2 mb-6 text-[#00FFA3] text-sm uppercase tracking-widest font-bold">
                                    <span>New</span>
                                    <span className="text-xs">Chrome Extension</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                                    Add Jobs in<br />
                                    <span className="bg-gradient-to-r from-[#00FFA3] to-[#FFD93D] bg-clip-text text-transparent">
                                        One Click
                                    </span>
                                </h2>
                                <p className="text-[#8B92B0] text-lg leading-relaxed mb-8 max-w-xl">
                                    Stop copying and pasting job details manually. Our Chrome extension detects job postings on LinkedIn — and sends them straight to your tracker with a single click.
                                </p>
                                <ul className="space-y-3 mb-10">
                                    {[
                                        'Auto-fills company, title, location & job URL',
                                        'Works on LinkedIn job postings',
                                        'One click to log any job instantly',
                                        'No copy-paste, no switching tabs',
                                    ].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-[#8B92B0]">
                                            <Check size={18} strokeWidth={3} className="text-[#00FFA3] shrink-0" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href={EXTENSION_URL} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                                    <Puzzle size={18} aria-hidden="true" />
                                    Add to Chrome — Free
                                </a>
                            </div>
                            <div className="flex-shrink-0 flex flex-col items-center gap-6">
                                <div className="relative w-48 h-48 bg-gradient-to-br from-[#0A0E27] to-[#0A0E27]/60 border border-[#00FFA3]/40 flex items-center justify-center overflow-hidden">
                                    <div className="text-center">
                                        <Puzzle size={64} strokeWidth={1.5} className="mx-auto mb-3 text-[#00FFA3]" aria-hidden="true" />
                                        <div className="text-[#00FFA3] font-bold text-sm uppercase tracking-widest">Extension</div>
                                    </div>
                                    <BorderBeam size={70} duration={5} colorFrom="#00FFA3" colorTo="#FFD93D" reverse />
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-extrabold text-[#00FFA3]">1-Click</div>
                                    <div className="text-[#8B92B0] text-xs uppercase tracking-widest mt-1">Job Logging</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* How It Works */}
            <section className="relative z-10 py-28 px-[5%] max-w-7xl mx-auto">
                <Reveal>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-4">How It Works</h2>
                    <p className="text-center text-[#8B92B0] text-xl mb-20 max-w-2xl mx-auto">
                        Three simple steps to organize your job search
                    </p>
                </Reveal>

                <RevealGroup className="relative grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                    {/* Line joining the three step numbers */}
                    <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-[#00FFA3] via-[#00FFA3]/40 to-[#FFD93D]" aria-hidden="true" />
                    {steps.map((step, i) => (
                        <RevealItem key={step.title} className="relative text-center">
                            <div className="relative w-20 h-20 bg-[#00FFA3] text-[#0A0E27] rounded-full flex items-center justify-center text-3xl font-bold mb-6 mx-auto shadow-lg shadow-[#00FFA3]/30 ring-8 ring-[#050816]">
                                {i + 1}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                            <p className="text-[#8B92B0]">{step.body}</p>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </section>

            {/* CTA */}
            <section className="relative z-10 py-28 px-[5%]">
                <Reveal>
                    <div className="relative max-w-5xl mx-auto overflow-hidden text-center border border-white/10 bg-gradient-to-r from-[#00FFA3]/5 to-[#FF3D71]/5 px-6 py-20">
                        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">Ready to Get Organized?</h2>
                        <p className="text-[#8B92B0] text-xl mb-12 max-w-3xl mx-auto">
                            Start tracking your job applications with a simple, visual Kanban board.
                            No credit card required. No complicated setup.
                        </p>
                        <Link href="/login" className={primaryButton}>
                            Start Tracking
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                        <BorderBeam size={200} duration={10} colorFrom="#00FFA3" colorTo="#FF3D71" borderWidth={2} />
                    </div>
                </Reveal>
            </section>

            {/* Footer */}
            <footer className="relative z-10 py-12 px-[5%] text-center text-[#8B92B0] text-sm border-t border-white/10">
                <p>
                    &copy; 2026 Job Tracker. A simple tool for job seekers.{' '}
                    <Link href="/privacy" className="text-[#00FFA3] hover:underline">Privacy Policy</Link> |{' '}
                    <a href="#" className="text-[#00FFA3] hover:underline">Terms</a>
                </p>
            </footer>
        </div>
    );
}
