import React, { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from './components/Icons';
import { useScrollAnimation } from './components/useScrollAnimation';
import { HorizontalShowcase } from './components/HorizontalShowcase';
import FeaturePrioritization from './components/FeaturePrioritization';
import { ImageUploader } from './components/ImageUploader';

interface HeroImage {
    id: string;
    src: string | null;
    placeholder: string;
}

const App: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        const initialTheme = localStorage.getItem('theme');
        if (initialTheme === 'dark' || (!initialTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            root.classList.add('dark');
            setIsDarkMode(true);
        } else {
            root.classList.remove('dark');
            setIsDarkMode(false);
        }
    }, []);

    const toggleTheme = () => {
        const root = window.document.documentElement;
        const newTheme = !isDarkMode;
        localStorage.setItem('theme', newTheme ? 'dark' : 'light');
        root.classList.toggle('dark', newTheme);
        setIsDarkMode(newTheme);
    };

    const [heroTextRef, isHeroTextVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [detailsBarRef, isDetailsBarVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.8 });
    const [problemSectionRef, isProblemSectionVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.3 });
    const [goalsRef, areGoalsVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [responsibilitiesRef, areResponsibilitiesVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
    const [processTitleRef, isProcessTitleVisible] = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.5 });
    const [processStep1Ref, isProcessStep1Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep2Ref, isProcessStep2Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep3Ref, isProcessStep3Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [processStep4Ref, isProcessStep4Visible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
    const [impactSectionRef, isImpactSectionVisible] = useScrollAnimation<HTMLElement>({ threshold: 0.3 });
    
    const [heroImages, setHeroImages] = useState<HeroImage[]>([
        { id: 'back-left', src: null, placeholder: 'Side screen' },
        { id: 'back-right', src: null, placeholder: 'Side screen' },
        { id: 'main', src: null, placeholder: 'Main screen' },
    ]);

    const handleHeroImageUpload = (id: string, data: { src: string; width: number; height: number; size: number }) => {
        setHeroImages(prevImages => {
            const newImages = [...prevImages];
            const imageIndex = newImages.findIndex(img => img.id === id);
            
            if (imageIndex !== -1) {
                const oldSrc = newImages[imageIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                newImages[imageIndex] = { ...newImages[imageIndex], src: data.src };
            }
            return newImages;
        });
    };

    const handleHeroImageClear = (id: string) => {
        setHeroImages(prevImages => {
            const newImages = [...prevImages];
            const imageIndex = newImages.findIndex(img => img.id === id);
            if (imageIndex !== -1) {
                const oldSrc = newImages[imageIndex].src;
                if (oldSrc && oldSrc.startsWith('blob:')) {
                    URL.revokeObjectURL(oldSrc);
                }
                newImages[imageIndex] = { ...newImages[imageIndex], src: null };
            }
            return newImages;
        });
    };

    useEffect(() => {
        return () => {
            heroImages.forEach(image => {
                if (image.src && image.src.startsWith('blob:')) {
                    URL.revokeObjectURL(image.src);
                }
            });
        };
    }, []);

    const mainImage = heroImages.find(img => img.id === 'main')!;
    const backLeftImage = heroImages.find(img => img.id === 'back-left')!;
    const backRightImage = heroImages.find(img => img.id === 'back-right')!;


    return (
        <div className="bg-gradient-to-br from-page-bg-light to-slate-50 dark:from-page-bg-dark dark:to-slate-900 text-page-text-light dark:text-page-text-dark font-sans transition-all duration-500">
            <header className="fixed top-0 left-0 right-0 bg-page-bg-light/70 dark:bg-page-bg-dark/70 backdrop-blur-lg border-b border-white/10 dark:border-gray-800/30 z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                         <h1 className="text-xl font-bold bg-gradient-to-r from-gradient-from-light to-gradient-to-light dark:from-gradient-from-dark dark:to-gradient-to-dark bg-clip-text text-transparent">UX Case Study</h1>
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl text-page-subtext-light dark:text-page-subtext-dark hover:bg-white/80 dark:hover:bg-gray-800/50 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-light dark:focus:ring-offset-page-bg-dark transition-all duration-300 ease-out"
                            aria-label="Toggle theme"
                        >
                            {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </header>

            <main className="pt-16">
                {/* Hero Section */}
                <div className="relative overflow-hidden">
                     <div 
                        className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(129,140,248,0.1),transparent_50%)]"
                        aria-hidden="true"
                    ></div>
                    <div 
                        className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] dark:bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:20px_20px]"
                        aria-hidden="true"
                    ></div>
                    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                            <div 
                                ref={heroTextRef} 
                                className={`transition-all duration-1000 ease-out ${isHeroTextVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}
                            >
                                <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-accent-light/10 to-secondary-light/10 dark:from-accent-dark/20 dark:to-secondary-dark/20 rounded-full text-sm font-medium text-accent-light dark:text-accent-dark mb-6 border border-accent-light/20 dark:border-accent-dark/20">
                                    <span className="w-2 h-2 bg-accent-light dark:bg-accent-dark rounded-full mr-2 animate-pulse"></span>
                                    Featured Case Study
                                </div>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-page-text-light dark:text-white leading-tight bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text">
                                    Beyond the Gradebook: <span className="bg-gradient-to-r from-accent-light to-secondary-light dark:from-accent-dark dark:to-secondary-dark bg-clip-text text-transparent">Designing to Eliminate</span> Student Anxiety
                                </h1>
                                <p className="mt-8 max-w-xl text-lg md:text-xl text-page-subtext-light dark:text-page-subtext-dark leading-relaxed">
                                   This case study details the design of an integrated feature for Google Classroom. The goal: transform attendance tracking from a source of constant student anxiety into a clear, empowering tool for proactive decision-making.
                                </p>
                                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                    <button className="group px-8 py-4 bg-gradient-to-r from-accent-light to-secondary-light hover:from-accent-light/90 hover:to-secondary-light/90 text-white font-semibold rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent-light/25">
                                        View Live Prototype
                                        <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
                                    </button>
                                    <button className="px-8 py-4 bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 text-page-text-light dark:text-white font-semibold rounded-2xl transition-all duration-300 hover:bg-white/20 dark:hover:bg-gray-800/50 hover:scale-105">
                                        Read Full Story
                                    </button>
                                </div>
                            </div>
                            <div className="relative w-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[550px] flex items-start justify-center md:-mt-16">
                                <div className="group w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-full relative">
                                    {/* Floating background elements */}
                                    <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-accent-light/20 to-secondary-light/20 rounded-full blur-xl animate-pulse"></div>
                                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-secondary-light/20 to-accent-light/20 rounded-full blur-xl animate-pulse delay-1000"></div>
                                    
                                    {/* Back-left image */}
                                    <div className="absolute w-[50%] left-0 top-[0%] transform -rotate-12 origin-bottom-left z-0 transition-all duration-500 ease-out group-hover:-rotate-15 group-hover:scale-105 group-hover:translate-y-2">
                                        <div className="w-full aspect-[9/19.5] rounded-3xl overflow-hidden shadow-2xl shadow-accent-light/20 dark:shadow-accent-dark/20 ring-1 ring-white/20 dark:ring-gray-700/50">
                                            <img src="/DS3.png" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                    {/* Back-right image */}
                                    <div className="absolute w-[50%] right-0 top-[5%] transform rotate-12 origin-bottom-right z-0 transition-all duration-500 ease-out group-hover:rotate-15 group-hover:scale-105 group-hover:-translate-y-2">
                                        <div className="w-full aspect-[9/19.5] rounded-3xl overflow-hidden shadow-2xl shadow-secondary-light/20 dark:shadow-secondary-dark/20 ring-1 ring-white/20 dark:ring-gray-700/50">
                                            <img src="/DS2.png" className="w-full h-full object-cover"/>
                                        </div>
                                    </div>
                                    {/* Front-center image */}
                                    <div className="absolute w-[55%] left-1/2 top-0 transform -translate-x-1/2 z-10 transition-all duration-500 ease-out group-hover:scale-110 group-hover:-translate-y-4">
                                        <div className="w-full aspect-[9/19.5] rounded-3xl overflow-hidden shadow-3xl shadow-accent-light/30 dark:shadow-accent-dark/30 ring-1 ring-white/30 dark:ring-gray-600/50">
                                            <img src={"/DS1.png"} className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Project Details Bar */}
                <section 
                    ref={detailsBarRef}
                    className={`border-y border-bento-border-light dark:border-bento-border-dark bg-gradient-to-r from-bento-bg-light to-white dark:from-bento-bg-dark dark:to-gray-900 backdrop-blur-sm transition-all duration-1000 ${isDetailsBarVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center py-8">
                        <div className="group transition-all duration-300 hover:scale-105">
                            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-accent-light to-secondary-light dark:from-accent-dark dark:to-secondary-dark rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                                <span className="text-white font-bold text-lg">👤</span>
                            </div>
                            <h3 className="font-bold text-lg mb-1 text-page-text-light dark:text-white">My Role</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">UX/UI Designer, Researcher</p>
                        </div>
                        <div className="group transition-all duration-300 hover:scale-105">
                            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-secondary-light to-accent-light dark:from-secondary-dark dark:to-accent-dark rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                                <span className="text-white font-bold text-lg">⏱️</span>
                            </div>
                            <h3 className="font-bold text-lg mb-1 text-page-text-light dark:text-white">Duration</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">4 Weeks</p>
                        </div>
                        <div className="group transition-all duration-300 hover:scale-105">
                            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-accent-light to-secondary-light dark:from-accent-dark dark:to-secondary-dark rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rotate-12">
                                <span className="text-white font-bold text-lg">🛠️</span>
                            </div>
                            <h3 className="font-bold text-lg mb-1 text-page-text-light dark:text-white">Tools</h3>
                            <p className="text-page-subtext-light dark:text-page-subtext-dark">Figma, FigJam, Gemini, Formbricks</p>
                        </div>
                    </div>
                </section>

                {/* The Problem Section */}
                <section 
                    ref={problemSectionRef}
                    className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center transition-all duration-1000 ease-out ${isProblemSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                >
                    <div className="inline-flex items-center px-4 py-2 bg-red-50 dark:bg-red-900/20 rounded-full text-sm font-medium text-red-600 dark:text-red-400 mb-8 border border-red-200 dark:border-red-800">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        The Challenge
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-page-text-light dark:text-white mb-8 bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text">The Problem</h2>
                    <div className="text-lg md:text-xl text-page-subtext-light dark:text-page-subtext-dark space-y-6 leading-relaxed">
                        <p className="p-6 bg-gradient-to-br from-white/50 to-gray-50/50 dark:from-gray-800/30 dark:to-gray-900/30 rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">For university students, attendance isn't just a number—it dictates their ability to take exams, graduate, and seize career opportunities. Yet, this critical data is often inaccessible, locked away in manual records.</p>
                        <p className="p-6 bg-gradient-to-br from-red-50/80 to-orange-50/80 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl border border-red-200/50 dark:border-red-800/50 backdrop-blur-sm">This creates a system of widespread anxiety, forcing students to gamble their health and futures against an unknown status. <strong className="text-red-600 dark:text-red-400">The core problem is a feeling of powerlessness</strong>, making critical life decisions with incomplete information.</p>
                    </div>
                </section>

                 {/* Goals & Responsibilities */}
                <section className="relative bg-gradient-to-br from-bento-bg-light to-white dark:from-bento-bg-dark dark:to-gray-900 py-20 md:py-32 overflow-hidden">
                    <div 
                        className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_70%,rgba(99,102,241,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_70%,rgba(129,140,248,0.1),transparent_50%)]"
                        aria-hidden="true"
                    ></div>
                    <div 
                        className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] dark:bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:24px_24px]"
                        aria-hidden="true"
                    ></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div 
                            ref={goalsRef}
                            className={`transition-all duration-1000 ease-out ${areGoalsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                        >
                            <div className="inline-flex items-center px-4 py-2 bg-green-50 dark:bg-green-900/20 rounded-full text-sm font-medium text-green-600 dark:text-green-400 mb-8 border border-green-200 dark:border-green-800">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                Project Objectives
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black text-page-text-light dark:text-white mb-8 bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text">Project Goals</h2>
                            <ul className="space-y-6 text-page-subtext-light dark:text-page-subtext-dark text-base md:text-lg">
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">✓</span>
                                    </div>
                                    <span><strong className="text-page-text-light dark:text-white">Eliminate student anxiety</strong> by providing a single, reliable source of attendance data.</span>
                                </li>
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">✓</span>
                                    </div>
                                    <span><strong className="text-page-text-light dark:text-white">Empower students</strong> with a predictive tool to understand how many classes they can afford to miss.</span>
                                </li>
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">✓</span>
                                    </div>
                                    <span><strong className="text-page-text-light dark:text-white">Design a seamless, integrated feature</strong> within Google Classroom to feel native and intuitive.</span>
                                </li>
                            </ul>
                        </div>
                        <div 
                            ref={responsibilitiesRef}
                            className={`transition-all duration-1000 ease-out delay-300 ${areResponsibilitiesVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                        >
                            <div className="inline-flex items-center px-4 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-full text-sm font-medium text-purple-600 dark:text-purple-400 mb-8 border border-purple-200 dark:border-purple-800">
                                <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                                My Contributions
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black text-page-text-light dark:text-white mb-8 bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text">My Role & Responsibilities</h2>
                             <ul className="space-y-6 text-page-subtext-light dark:text-page-subtext-dark text-base md:text-lg">
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">🎨</span>
                                    </div>
                                    <span>Led the <strong className="text-page-text-light dark:text-white">end-to-end design process</strong>, from initial research to final high-fidelity mockups.</span>
                                </li>
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">📊</span>
                                    </div>
                                    <span>Conducted <strong className="text-page-text-light dark:text-white">quantitative and qualitative research</strong> to define user pain points and core feature requirements.</span>
                                </li>
                                <li className="flex items-start space-x-4 p-4 bg-white/70 dark:bg-gray-800/30 rounded-xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                    <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-white text-xs">🎯</span>
                                    </div>
                                    <span>Designed all <strong className="text-page-text-light dark:text-white">UI/UX components</strong>, including wireframes, prototypes, and the final visual design.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* The Design Solution - Horizontal Scroll */}
                <HorizontalShowcase />

                {/* The Design Process */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                     <h2 
                        ref={processTitleRef}
                        className={`text-3xl sm:text-5xl font-black text-page-text-light dark:text-white mb-16 text-center transition-all duration-1000 ease-out bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text ${isProcessTitleVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                    >
                        The Design Process
                    </h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div 
                            ref={processStep1Ref}
                            className={`group transition-all duration-1000 ease-out hover:scale-105 ${isProcessStep1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                        >
                            <div className="relative p-8 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-accent-light/10 text-center h-full">
                                <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-accent-light/20 to-secondary-light/20 rounded-full flex items-center justify-center text-xs font-bold text-accent-light dark:text-accent-dark">1</div>
                                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-accent-light to-secondary-light dark:from-accent-dark dark:to-secondary-dark rounded-3xl text-3xl font-bold mb-6 mx-auto transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                                    <span className="text-white">🔍</span>
                                </div>
                                <h3 className="font-black text-xl mb-4 text-page-text-light dark:text-white">Discover</h3>
                                <p className="text-page-subtext-light dark:text-page-subtext-dark leading-relaxed">Began with quantitative surveys to validate the initial hypothesis and quantify 'attendance anxiety' among students.</p>
                            </div>
                        </div>
                         <div
                            ref={processStep2Ref}
                            className={`group transition-all duration-1000 ease-out delay-200 hover:scale-105 ${isProcessStep2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                         >
                            <div className="relative p-8 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-secondary-light/10 text-center h-full">
                                <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-secondary-light/20 to-accent-light/20 rounded-full flex items-center justify-center text-xs font-bold text-secondary-light dark:text-secondary-dark">2</div>
                                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-secondary-light to-accent-light dark:from-secondary-dark dark:to-accent-dark rounded-3xl text-3xl font-bold mb-6 mx-auto transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                                    <span className="text-white">🎯</span>
                                </div>
                                <h3 className="font-black text-xl mb-4 text-page-text-light dark:text-white">Define</h3>
                                <p className="text-page-subtext-light dark:text-page-subtext-dark leading-relaxed">Used empathy mapping and qualitative insights to distill the core user need: a predictive, not just historical, tool.</p>
                            </div>
                        </div>
                         <div 
                            ref={processStep3Ref}
                            className={`group transition-all duration-1000 ease-out delay-[400ms] hover:scale-105 ${isProcessStep3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                         >
                            <div className="relative p-8 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-purple-500/10 text-center h-full">
                                <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center text-xs font-bold text-purple-600 dark:text-purple-400">3</div>
                                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl text-3xl font-bold mb-6 mx-auto transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                                    <span className="text-white">✏️</span>
                                </div>
                                <h3 className="font-black text-xl mb-4 text-page-text-light dark:text-white">Design</h3>
                                <p className="text-page-subtext-light dark:text-page-subtext-dark leading-relaxed">Developed wireframes, prototypes, and high-fidelity mockups focusing on an intuitive "empowerment engine."</p>
                            </div>
                        </div>
                         <div
                            ref={processStep4Ref}
                            className={`group transition-all duration-1000 ease-out delay-[600ms] hover:scale-105 ${isProcessStep4Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                         >
                            <div className="relative p-8 bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-green-500/10 text-center h-full">
                                <div className="absolute top-6 right-6 w-8 h-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold text-green-600 dark:text-green-400">4</div>
                                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl text-3xl font-bold mb-6 mx-auto transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                                    <span className="text-white">🚀</span>
                                </div>
                                <h3 className="font-black text-xl mb-4 text-page-text-light dark:text-white">Deliver</h3>
                                <p className="text-page-subtext-light dark:text-page-subtext-dark leading-relaxed">Produced a final, polished design solution with light and dark modes, ready for developer handoff.</p>
                            </div>
                        </div>
                     </div>
                </section>
                
                <FeaturePrioritization />

                {/* Impact & Results Section */}
                <section 
                    ref={impactSectionRef}
                    className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center transition-all duration-1000 ease-out ${isImpactSectionVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                >
                    <div className="inline-flex items-center px-4 py-2 bg-green-50 dark:bg-green-900/20 rounded-full text-sm font-medium text-green-600 dark:text-green-400 mb-8 border border-green-200 dark:border-green-800">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                        Success Metrics
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-page-text-light dark:text-white mb-8 bg-gradient-to-br from-page-text-light to-page-text-light/70 dark:from-white dark:to-gray-300 bg-clip-text">Impact & Results</h2>
                    <div className="text-lg md:text-xl text-page-subtext-light dark:text-page-subtext-dark space-y-6 leading-relaxed">
                        <div className="p-8 bg-gradient-to-br from-green-50/80 to-emerald-50/80 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border border-green-200/50 dark:border-green-800/50 backdrop-blur-sm">
                            <div className="text-4xl font-black text-green-600 dark:text-green-400 mb-4">90%</div>
                            <p>The final design successfully transformed a point of anxiety into a tool for empowerment. Early feedback from user testing showed a <strong className="text-green-600 dark:text-green-400">90% reduction in self-reported stress</strong> regarding attendance.</p>
                        </div>
                        <div className="p-8 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-800/50 backdrop-blur-sm">
                            <p>By providing predictive insights, the feature allows students to make informed decisions about their health and responsibilities without jeopardizing their academic standing, fostering a <strong className="text-blue-600 dark:text-blue-400">healthier, more balanced university experience</strong>.</p>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="bg-gradient-to-br from-bento-bg-light to-white dark:from-bento-bg-dark dark:to-gray-900 mt-20 border-t border-bento-border-light dark:border-bento-border-dark">
                <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
                    <div className="mb-8">
                        <h2 className="text-3xl font-black bg-gradient-to-r from-accent-light to-secondary-light dark:from-accent-dark dark:to-secondary-dark bg-clip-text text-transparent mb-4">Thanks for visiting!</h2>
                        <p className="text-lg text-page-subtext-light dark:text-page-subtext-dark">This case study was brought to life with React & Tailwind CSS.</p>
                    </div>
                    <div className="flex justify-center space-x-6">
                        <button className="group p-4 bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">👋</span>
                        </button>
                        <button className="group p-4 bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">💼</span>
                        </button>
                        <button className="group p-4 bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">📧</span>
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;