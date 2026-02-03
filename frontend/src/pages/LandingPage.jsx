import { useState } from "react";
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import ExitIntentPopup from "../components/ExitIntentPopup";
import { 
  Sparkles, 
  Clock, 
  DollarSign, 
  Users, 
  BookOpen, 
  Video, 
  MessageCircle,
  ChevronRight,
  Star,
  Heart,
  Zap,
  Target,
  Laptop,
  TrendingUp
} from "lucide-react";

const STAN_STORE_LINK = "https://stan.store/Stephsworld";

// Hero Section
const HeroSection = () => (
  <section className="min-h-screen bg-[#F4F1DE] relative overflow-hidden" data-testid="hero-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center min-h-[80vh]">
        {/* Text Content */}
        <div className="md:col-span-7 space-y-8 animate-fade-in-up">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#E07A5F] bg-[#E07A5F]/10 px-4 py-2 rounded-full">
            Digital Products Community
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-[#3D405B]">
            Escape the 9-5.<br />
            <span className="text-[#E07A5F]">Build Your Freedom.</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#3D405B]/80 max-w-xl">
            Join "Standin on Business"—the community for aspiring digital entrepreneurs ready to leave the rat race behind and create income on their own terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href={STAN_STORE_LINK} target="_blank" rel="noopener noreferrer">
              <Button 
                data-testid="hero-cta-btn"
                className="btn-primary rounded-full px-8 py-6 text-lg font-semibold shadow-lg"
              >
                Join the Community <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#what-inside">
              <Button 
                data-testid="hero-learn-more-btn"
                variant="outline" 
                className="rounded-full px-8 py-6 text-lg font-medium border-2 border-[#3D405B]/20 hover:bg-[#3D405B]/5 text-[#3D405B]"
              >
                See What's Inside
              </Button>
            </a>
          </div>
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1,2,3,4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-[#F2CC8F] border-2 border-[#F4F1DE] flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#3D405B]" />
                </div>
              ))}
            </div>
            <p className="text-[#3D405B]/70 text-sm">
              <span className="font-semibold text-[#3D405B]">500+</span> members already building their freedom
            </p>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="md:col-span-5 relative animate-fade-in-up animation-delay-200">
          <div className="relative">
            <div className="absolute -inset-4 bg-[#E07A5F]/20 rounded-3xl rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1758840734307-aed01ccec284?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwd29ya2luZyUyMG9uJTIwbGFwdG9wJTIwaW4lMjBjb3p5JTIwY2FmZXxlbnwwfHx8fDE3NzAxNTA1Nzl8MA&ixlib=rb-4.1.0&q=85"
              alt="Woman working on laptop in cozy cafe"
              className="relative rounded-3xl shadow-2xl w-full h-auto max-h-[70vh] object-cover"
              data-testid="hero-image"
            />
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-lg animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#81B29A] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-[#3D405B]">Financial Freedom</p>
                  <p className="text-sm text-[#3D405B]/60">Work from anywhere</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Pain Points Section (Dark)
const PainPointsSection = () => (
  <section className="bg-[#3D405B] text-[#F4F1DE] py-20 md:py-32 relative overflow-hidden" data-testid="pain-points-section">
    <div className="absolute inset-0 pattern-dots opacity-5"></div>
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Image */}
        <div className="md:col-span-5 order-2 md:order-1">
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1758598306663-4874b2aff114?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHx0aXJlZCUyMGV4aGF1c3RlZCUyMG9mZmljZSUyMHdvcmtlciUyMGRlc2slMjBidXJub3V0fGVufDB8fHx8MTc3MDE1MTk2Mnww&ixlib=rb-4.1.0&q=85"
              alt="Exhausted office worker at desk"
              className="w-full h-auto rounded-3xl opacity-80"
              data-testid="pain-points-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D405B] to-transparent"></div>
          </div>
        </div>
        
        {/* Content */}
        <div className="md:col-span-7 order-1 md:order-2 space-y-8">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#E07A5F]">
            Sound Familiar?
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Tired of living <span className="text-[#E07A5F]">paycheck to paycheck?</span>
          </h2>
          
          <div className="space-y-6">
            {[
              { icon: Clock, text: "Working long hours with no end in sight" },
              { icon: DollarSign, text: "Never having enough money saved after bills" },
              { icon: Heart, text: "Missing out on life because you're always at work" },
              { icon: Target, text: "Feeling stuck with no way to get ahead" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-[#E07A5F]/20 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#E07A5F]/30 transition-colors">
                  <item.icon className="w-6 h-6 text-[#E07A5F]" />
                </div>
                <p className="text-lg text-[#F4F1DE]/90 pt-2">{item.text}</p>
              </div>
            ))}
          </div>
          
          <p className="text-xl text-[#F2CC8F] font-medium pt-4">
            There's a better way. And it starts today.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Benefits/Transformation Section
const BenefitsSection = () => (
  <section className="bg-[#F4F1DE] py-20 md:py-32" data-testid="benefits-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16 space-y-4">
        <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#81B29A]">
          The Transformation
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#3D405B]">
          Imagine <span className="text-[#E07A5F]">Your Life</span> Looking Like This
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Large Feature Card */}
        <div className="md:col-span-2 bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-[#3D405B]/5 card-hover">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            <div className="space-y-6 flex flex-col justify-center">
              <div className="w-14 h-14 bg-[#81B29A]/20 rounded-2xl flex items-center justify-center">
                <Laptop className="w-7 h-7 text-[#81B29A]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-medium text-[#3D405B]">
                Work from anywhere on your own schedule
              </h3>
              <p className="text-[#3D405B]/70">
                No more commuting, no more asking for time off. Your laptop is your office.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1609805083910-d5af4e1e177c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjByZWxheGluZyUyMG9uJTIwYmVhY2glMjB3aXRoJTIwcGhvbmV8ZW58MHx8fHwxNzcwMTUwNTgzfDA&ixlib=rb-4.1.0&q=85"
                alt="Person relaxing on beach with phone"
                className="w-full h-full object-cover rounded-2xl"
                data-testid="benefits-image"
              />
            </div>
          </div>
        </div>
        
        {/* Small Feature Cards */}
        <div className="space-y-6">
          <div className="bg-[#F2CC8F]/30 p-8 rounded-3xl card-hover">
            <div className="w-14 h-14 bg-[#F2CC8F] rounded-2xl flex items-center justify-center mb-4">
              <DollarSign className="w-7 h-7 text-[#3D405B]" />
            </div>
            <h3 className="text-xl font-medium text-[#3D405B] mb-2">
              Multiple income streams
            </h3>
            <p className="text-[#3D405B]/70">
              Build assets that generate passive income 24/7.
            </p>
          </div>
          
          <div className="bg-[#81B29A]/20 p-8 rounded-3xl card-hover">
            <div className="w-14 h-14 bg-[#81B29A] rounded-2xl flex items-center justify-center mb-4">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-medium text-[#3D405B] mb-2">
              Be your own boss
            </h3>
            <p className="text-[#3D405B]/70">
              Take control of your time, your income, and your life.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// What's Inside Section
const WhatsInsideSection = () => (
  <section id="what-inside" className="bg-[#F9F7F2] py-20 md:py-32" data-testid="whats-inside-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16 space-y-4">
        <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#E07A5F]">
          Community Access
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#3D405B]">
          What's Inside <span className="text-[#E07A5F]">Standin on Business</span>
        </h2>
        <p className="text-lg text-[#3D405B]/70 max-w-2xl mx-auto">
          Everything you need to start and scale your digital product business
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            icon: BookOpen,
            title: "Step-by-Step Guides",
            description: "Learn exactly how to create and sell digital products, from idea to launch.",
            color: "#E07A5F"
          },
          {
            icon: Video,
            title: "Video Trainings",
            description: "Watch over-the-shoulder tutorials on everything from product creation to marketing.",
            color: "#81B29A"
          },
          {
            icon: Users,
            title: "Community Support",
            description: "Connect with like-minded entrepreneurs who are on the same journey as you.",
            color: "#F2CC8F"
          },
          {
            icon: MessageCircle,
            title: "Live Q&A Sessions",
            description: "Get your questions answered directly and get personalized advice.",
            color: "#3D405B"
          },
          {
            icon: Target,
            title: "Product Templates",
            description: "Ready-to-use templates to help you create products faster and easier.",
            color: "#E07A5F"
          },
          {
            icon: Sparkles,
            title: "Exclusive Resources",
            description: "Tools, checklists, and resources you won't find anywhere else.",
            color: "#81B29A"
          },
        ].map((item, i) => (
          <div 
            key={i} 
            className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-[#3D405B]/5 card-hover hover:border-[#E07A5F]/30"
            data-testid={`feature-card-${i}`}
          >
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
              style={{ backgroundColor: `${item.color}20` }}
            >
              <item.icon className="w-7 h-7" style={{ color: item.color }} />
            </div>
            <h3 className="text-xl font-semibold text-[#3D405B] mb-3">{item.title}</h3>
            <p className="text-[#3D405B]/70">{item.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <a href={STAN_STORE_LINK} target="_blank" rel="noopener noreferrer">
          <Button 
            data-testid="whats-inside-cta-btn"
            className="btn-primary rounded-full px-10 py-6 text-lg font-semibold shadow-lg"
          >
            Get Instant Access <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </a>
      </div>
    </div>
  </section>
);

// Testimonials Section
const TestimonialsSection = () => (
  <section className="bg-[#F4F1DE] py-20 md:py-32" data-testid="testimonials-section">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16 space-y-4">
        <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#81B29A]">
          Success Stories
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#3D405B]">
          From Our <span className="text-[#E07A5F]">Community</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            name: "Sarah M.",
            role: "Former Teacher",
            quote: "I went from barely making ends meet to making more in a month than I used to make in 3 months teaching. This community changed my life!",
            stars: 5
          },
          {
            name: "Marcus T.",
            role: "Ex-Corporate Worker",
            quote: "The step-by-step training made it so easy to get started. I launched my first digital product within 2 weeks of joining!",
            stars: 5
          },
          {
            name: "Jessica L.",
            role: "Single Mom",
            quote: "Finally, I have the freedom to be there for my kids while still building wealth. The community support is incredible.",
            stars: 5
          },
        ].map((testimonial, i) => (
          <div 
            key={i} 
            className="bg-[#F2CC8F]/20 p-8 rounded-3xl relative card-hover"
            data-testid={`testimonial-card-${i}`}
          >
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.stars)].map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-[#F2CC8F] text-[#F2CC8F]" />
              ))}
            </div>
            <p className="text-[#3D405B] text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#E07A5F]/20 rounded-full flex items-center justify-center">
                <span className="text-[#E07A5F] font-semibold">{testimonial.name[0]}</span>
              </div>
              <div>
                <p className="font-semibold text-[#3D405B]">{testimonial.name}</p>
                <p className="text-sm text-[#3D405B]/60">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// FAQ Section
const FAQSection = () => {
  const faqs = [
    {
      question: "Who is this community for?",
      answer: "This community is perfect for anyone tired of the 9-5 grind and ready to build their own income through digital products. Whether you're a complete beginner or have some experience, we have resources for every level."
    },
    {
      question: "What kind of digital products will I learn to create?",
      answer: "You'll learn to create various digital products including ebooks, courses, templates, printables, guides, and more. We focus on products that can generate passive income with minimal ongoing maintenance."
    },
    {
      question: "How much time do I need to invest?",
      answer: "You can work at your own pace. Some members dedicate a few hours a week while others go full-time. The beauty of digital products is that once created, they can sell on autopilot."
    },
    {
      question: "Is there any support if I get stuck?",
      answer: "Absolutely! Our community is incredibly supportive. You'll have access to live Q&A sessions, community forums, and direct support whenever you need help."
    },
    {
      question: "Do I need any special skills or experience?",
      answer: "No special skills required! We teach you everything from scratch. If you can use a computer and have the drive to succeed, you have what it takes."
    }
  ];

  return (
    <section className="bg-[#F9F7F2] py-20 md:py-32" data-testid="faq-section">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#E07A5F]">
            Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#3D405B]">
            Frequently Asked <span className="text-[#E07A5F]">Questions</span>
          </h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem 
              key={i} 
              value={`item-${i}`} 
              className="bg-white/80 rounded-2xl border border-[#3D405B]/5 px-6 overflow-hidden"
              data-testid={`faq-item-${i}`}
            >
              <AccordionTrigger className="text-left text-lg font-medium text-[#3D405B] hover:text-[#E07A5F] transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#3D405B]/70 pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

// Final CTA Section
const FinalCTASection = () => (
  <section className="bg-[#3D405B] text-[#F4F1DE] py-20 md:py-32 relative overflow-hidden" data-testid="final-cta-section">
    <div className="absolute inset-0 pattern-dots opacity-5"></div>
    <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
      <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#F2CC8F] mb-6">
        Your Future Starts Now
      </span>
      <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
        Ready to <span className="text-[#E07A5F]">Stand on Business?</span>
      </h2>
      <p className="text-xl text-[#F4F1DE]/80 mb-10 max-w-2xl mx-auto">
        Stop dreaming about financial freedom and start building it. Join hundreds of people who are already creating their own path.
      </p>
      
      <a href={STAN_STORE_LINK} target="_blank" rel="noopener noreferrer">
        <Button 
          data-testid="final-cta-btn"
          className="btn-primary rounded-full px-12 py-8 text-xl font-semibold shadow-xl"
        >
          Join Standin on Business <ChevronRight className="ml-2 h-6 w-6" />
        </Button>
      </a>
      
      <p className="mt-8 text-[#F4F1DE]/60 text-sm">
        Instant access after purchase • Community support included
      </p>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-[#F4F1DE] py-12 border-t border-[#3D405B]/10" data-testid="footer">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-bold text-[#3D405B]">Standin on Business</h3>
          <p className="text-[#3D405B]/60 mt-2">Building digital entrepreneurs, one product at a time.</p>
        </div>
        <div className="flex items-center gap-6">
          <a 
            href={STAN_STORE_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#E07A5F] hover:text-[#D06A4F] font-medium transition-colors"
            data-testid="footer-store-link"
          >
            Visit Stan Store
          </a>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-[#3D405B]/10 text-center">
        <p className="text-[#3D405B]/60 text-sm">
          © {new Date().getFullYear()} Standin on Business. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

// Main Landing Page Component
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#F4F1DE]">
      {/* Exit Intent Popup */}
      <ExitIntentPopup />
      
      {/* Subtle texture overlay */}
      <div className="texture-overlay"></div>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass" data-testid="navbar">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl md:text-2xl font-bold text-[#3D405B]">
              Standin on Business
            </h1>
            <a href={STAN_STORE_LINK} target="_blank" rel="noopener noreferrer">
              <Button 
                data-testid="nav-cta-btn"
                className="btn-primary rounded-full px-6 py-2 text-sm font-semibold"
              >
                Join Now
              </Button>
            </a>
          </div>
        </div>
      </nav>
      
      {/* Page Sections */}
      <main>
        <HeroSection />
        <PainPointsSection />
        <BenefitsSection />
        <WhatsInsideSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default LandingPage;
