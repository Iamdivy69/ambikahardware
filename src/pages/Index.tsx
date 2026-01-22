import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle, Wrench, Shield, Truck, Award, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CategoryCard } from '@/components/CategoryCard';
import { categories, storeInfo } from '@/lib/data';
import { useProducts } from '@/context/ProductContext';
import { ProductCard } from '@/components/ProductCard';
import { Hero } from '@/components/Hero';
import OfferSection from '@/components/OfferSection';

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Certified materials from top global brands"
  },
  {
    icon: Truck,
    title: "Express Delivery",
    description: "Same-day shipping for local orders"
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Direct wholesale pricing for everyone"
  }
];

const Index = () => {
  const { products } = useProducts();
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I want to know more about your products.");
    window.open(`https://wa.me/${storeInfo.whatsapp}?text=${message}`, '_blank');
  };

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen overflow-hidden bg-background tracking-wide">
      {/* Hero Section */}
      <Hero />

      {/* Features Floating Strip */}
      <section className="relative z-20 -mt-16 px-4">
        <div className="container max-w-5xl">
          <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between gap-8 md:gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-start md:items-center gap-4 group opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors text-accent">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-foreground">{feature.title}</div>
                  <div className="text-sm text-muted-foreground">{feature.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Section - Asymmetric Layout */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            {/* Image Side */}
            <div className="md:col-span-5 relative group order-2 md:order-1">
              <div className="absolute inset-0 bg-accent rounded-br-[4rem] rounded-tl-[2rem] translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 opacity-20" />
              <img
                src="/owner.jpg"
                alt="Mehul Prajapati"
                className="relative z-10 rounded-br-[4rem] rounded-tl-[2rem] shadow-2xl w-full object-cover aspect-[3/4] grayscale group-hover:grayscale-0 transition-all duration-700"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 z-20 bg-card p-4 rounded-xl shadow-xl glass-panel animate-float">
                <div className="flex gap-1 text-accent mb-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <div className="font-display font-bold text-lg">Excellence</div>
                <div className="text-xs text-muted-foreground">Since 2010</div>
              </div>
            </div>

            {/* Content Side */}
            <div className="md:col-span-7 space-y-8 relative order-1 md:order-2">
              <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none -translate-y-1/2 translate-x-1/4">
                <img src="/logo.jpg" alt="" className="w-96 h-96 object-contain grayscale" />
              </div>

              <div>
                <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase mb-4">
                  The Visionary
                </span>
                <h2 className="text-5xl md:text-7xl font-display text-foreground leading-[0.9]">
                  MEHUL<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-600">PRAJAPATI</span>
                </h2>
              </div>

              <blockquote className="text-2xl md:text-3xl font-light text-muted-foreground leading-relaxed border-l-4 border-accent pl-6 py-2">
                "Quality is not just a standard, it's our <span className="text-foreground font-medium">commitment</span> to your foundation."
              </blockquote>

              <p className="text-lg text-muted-foreground leading-relaxed">
                With over a decade of expertise in the hardware and plywood industry, Mehul has established Ambika as a synonym for trust.
                His dedication to sourcing only the finest materials ensures that every structure built with our products stands the test of time.
              </p>

              <div className="pt-4">
                <img src="/logo.jpg" alt="Ambika Hardware" className="h-16 object-contain opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Dark Strip */}
      <section className="py-24 bg-foreground relative text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <p className="text-accent font-medium tracking-widest uppercase mb-2">Our Collections</p>
              <h2 className="text-4xl md:text-6xl font-display text-white">
                Curated Categories
              </h2>
            </div>
            <Link to="/products" className="group flex items-center gap-2 text-white/70 hover:text-white transition-colors">
              <span className="font-medium text-lg">View All</span>
              <div className="p-2 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                <ChevronRight className="h-5 w-5" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Minimal Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase mb-4">
              Best Sellers
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-6 text-balance">
              Building Essentials
            </h2>
            <p className="text-muted-foreground text-lg">
              Expertly selected products that contractors and architects trust for their most critical projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="opacity-0 animate-reveal"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/products">
              <Button size="lg" variant="outline" className="font-display text-lg px-8 py-6 rounded-full border-2 hover:bg-foreground hover:text-background transition-colors">
                Browse Full Catalog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Magazine Style */}
      <section className="py-32 relative overflow-hidden bg-foreground text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1581094794329-cd1361ddee2e?q=80&w=2727&auto=format&fit=crop')] bg-cover bg-fixed bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-transparent" />

        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-8xl font-display mb-8 leading-[0.9] opacity-0 animate-fade-up">
              LET'S BUILD<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fff] via-[#ccc] to-[#999]">TOMORROW</span>
            </h2>
            <p className="text-2xl text-white/60 mb-12 font-light opacity-0 animate-fade-up animate-delay-200">
              Ready to start your project? We are here to help.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 opacity-0 animate-fade-up animate-delay-300">
              <a href={`tel:${storeInfo.phone}`}>
                <Button size="xl" className="w-full sm:w-auto bg-accent text-accent-foreground font-bold text-xl px-10 py-8 rounded-full shadow-[0_0_40px_-10px_rgba(242,166,49,0.5)] hover:scale-105 transition-transform">
                  <Phone className="h-6 w-6 mr-3" />
                  +91 {storeInfo.phone}
                </Button>
              </a>
              <Button
                size="xl"
                onClick={handleWhatsApp}
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold text-xl px-10 py-8 rounded-full hover:bg-white/20 transition-all"
              >
                <MessageCircle className="h-6 w-6 mr-3" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
