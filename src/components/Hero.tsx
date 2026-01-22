import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { storeInfo } from '@/lib/data';

export const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Slide config
    const SLIDES_COUNT = 6;

    useEffect(() => {
        let duration = 5000;
        if (currentSlide === 0) duration = 7000; // Main slide longer

        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES_COUNT);
        }, duration);

        return () => clearTimeout(timer);
    }, [currentSlide]);

    return (
        <section className="relative bg-foreground text-background min-h-[90vh] flex items-center overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-foreground to-foreground opacity-30" />

            {/* Grid overlay */}
            <div className="absolute inset-0 grid-pattern opacity-[0.03]" />

            {/* Dynamic Content */}
            <div className="container relative z-10 py-20 h-full flex flex-col justify-center">

                {/* Slide 0: Ambika Main Store Branding */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 0 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent text-sm font-semibold tracking-wider uppercase border border-accent/20 animate-fade-up">Trusted Since 2010</span>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.9] text-white animate-fade-up animate-delay-100">
                                AMBIKA<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-500">HARDWARE</span>
                            </h1>

                            <p className="text-xl text-white/70 max-w-lg font-light animate-fade-up animate-delay-200">
                                Building foundations with premium quality materials. The one-stop destination for plywood, laminates, and fittings.
                            </p>

                            <div className="flex gap-4 pt-4 animate-fade-up animate-delay-300">
                                <Link to="/products">
                                    <Button size="lg" className="bg-accent text-foreground hover:bg-accent/90 text-lg px-8 py-6 rounded-full font-bold">
                                        Explore Collection
                                    </Button>
                                </Link>
                                <a href={`tel:${storeInfo.phone}`}>
                                    <Button variant="outline" size="lg" className="bg-transparent text-white border-white/20 hover:bg-white/10 text-lg px-8 py-6 rounded-full">
                                        Contact Us
                                    </Button>
                                </a>
                            </div>
                        </div>
                        {/* Abstract Visual */}
                        <div className="hidden lg:block relative animate-float justify-self-center">
                            <div className="glass-panel p-6 rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-500 max-w-md bg-white/5 border border-white/10 backdrop-blur-sm">
                                <img src="/ambika-logo.png" alt="Ambika Logo" className="w-full object-contain drop-shadow-2xl rounded-2xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slide 1: Astral Pipes */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display leading-none text-white">
                                ASTRAL<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">PIPES</span>
                            </h1>
                            <p className="text-2xl text-white/80 font-light">India's No. 1 Plumbing Solution</p>
                            <ul className="space-y-2 text-white/60">
                                {['Leak-proof Technology', 'Advance CPVC Materials', 'Lifetime Durability'].map((item) => (
                                    <li key={item} className="flex items-center gap-2"><CheckCircle2 className="text-emerald-400 h-5 w-5" /> {item}</li>
                                ))}
                            </ul>
                            <div className="flex gap-4 pt-4">
                                <Button className="bg-emerald-500 text-white hover:bg-emerald-600 rounded-full px-8 py-6 text-lg">View Products</Button>
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center">
                            <div className="relative group max-w-md w-full p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl">
                                <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full opacity-50" />
                                <img src="/astral-pipes.png" alt="Astral" className="relative z-10 w-full object-contain animate-float rounded-xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slide 2: Finolex */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 2 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display leading-none text-white">
                                FINOLEX<br />
                                <span className="text-[#00aeef]">PVC</span>
                            </h1>
                            <p className="text-2xl text-white/80 font-light">Generations of Trust</p>
                            <div className="flex gap-4 pt-4">
                                <Button className="bg-[#00aeef] text-white hover:brightness-110 rounded-full px-8 py-6 text-lg">Check Pricing</Button>
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center">
                            <div className="relative group max-w-md w-full p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl">
                                <div className="absolute inset-0 bg-[#00aeef]/20 blur-3xl rounded-full opacity-50" />
                                <img src="/finolex-pipes.png" alt="Finolex" className="relative z-10 w-full object-contain animate-float rounded-xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slide 3: Plywood */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 3 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display leading-none text-white">
                                PREMIUM<br />
                                <span className="text-[#deb887]">PLYWOOD</span>
                            </h1>
                            <p className="text-2xl text-white/80 font-light">Furniture that lasts forever.</p>
                            <div className="flex gap-4 pt-4">
                                <Button className="bg-[#deb887] text-black hover:brightness-110 rounded-full px-8 py-6 text-lg">Browse Sheets</Button>
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center">
                            <div className="relative group max-w-md w-full p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl">
                                <div className="absolute inset-0 bg-[#deb887]/20 blur-3xl rounded-full opacity-50" />
                                <img src="/plywood.jpg" alt="Plywood" className="relative z-10 w-full object-cover animate-float rounded-xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slide 4: Dr. Fixit */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 4 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 lg:pr-12">
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display leading-none text-white uppercase">
                                DR. FIXIT<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">EXPERT</span>
                            </h1>
                            <p className="text-2xl text-white/80 font-light">Complete Waterproofing Solutions</p>
                            <div className="flex gap-4 pt-4">
                                <Button className="bg-yellow-400 text-black hover:brightness-110 rounded-full px-8 py-6 text-lg">Get Solutions</Button>
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center">
                            <div className="relative group max-w-md w-full p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl">
                                <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full opacity-50" />
                                <img src="/dr-fixit-brand.png" alt="Dr Fixit" className="relative z-10 w-full object-contain animate-float rounded-xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slide 5: DongCheng */}
                <div className={`transition-all duration-1000 absolute inset-0 flex items-center justify-center ${currentSlide === 5 ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
                    <div className="container grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display leading-none text-white">
                                DONGCHENG<br />
                                <span className="text-blue-600">TOOLS</span>
                            </h1>
                            <p className="text-2xl text-white/80 font-light">Industrial Grade Power Tools</p>
                            <div className="flex gap-4 pt-4">
                                <Button className="bg-blue-600 text-white hover:brightness-110 rounded-full px-8 py-6 text-lg">Shop Tools</Button>
                            </div>
                        </div>
                        <div className="hidden lg:flex justify-center">
                            <div className="relative group max-w-md w-full p-6 bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl">
                                <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full opacity-50" />
                                <img src="/dongcheng.png" alt="Dongcheng" className="relative z-10 w-full object-contain animate-float rounded-xl" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1 transition-all duration-300 rounded-full ${currentSlide === idx ? 'w-8 bg-accent' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                    />
                ))}
            </div>
        </section>
    );
};
