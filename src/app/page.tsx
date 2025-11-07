"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Award, Battery, Cpu, DollarSign, Handshake, MessageSquare, Rocket, Smartphone, Star, Users, Zap } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="small"
      sizing="large"
      background="grid"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Products", id: "products" },
            { name: "Features", id: "features" },
            { name: "About", id: "about" },
            { name: "Support", id: "contact" },
            { name: "FAQ", id: "faq" }
          ]}
          brandName="SolarPower Pro"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Advanced Solar Battery & Inverter Solutions"
          description="Professional-grade LiFePO4 batteries and high-efficiency inverters for residential and commercial solar systems"
          tag="Next Generation Energy"
          tagIcon={Zap}
          buttons={[
            { text: "View Products", href: "products" },
            { text: "Get Quote", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solar-battery-system-inverter-installati-1762537167434-469ab268.jpg"
          imageAlt="Solar battery and inverter system installation"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Leading Solar Technology"
          description={[
            "We specialize in cutting-edge LiFePO4 battery systems and high-performance inverters, delivering reliable solar energy solutions for modern homes and businesses.",
            "Our flagship models including the PV19-10048EXP inverter series provide unmatched efficiency and durability for your solar installation."
          ]}
          buttons={[
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwo
          title="Why Choose Our Solar Solutions"
          description="Advanced technology meets exceptional reliability"
          tag="Key Benefits"
          tagIcon={Star}
          features={[
            {
              title: "LiFePO4 Battery Technology",
              description: "Long-lasting lithium iron phosphate batteries with 6000+ cycle life and superior safety features",
              icon: Battery
            },
            {
              title: "High-Efficiency Inverters",
              description: "Premium inverters with up to 98% efficiency and advanced MPPT charge controllers",
              icon: Cpu
            },
            {
              title: "Smart Monitoring",
              description: "Real-time system monitoring with mobile app control and performance analytics",
              icon: Smartphone
            },
            {
              title: "Professional Installation",
              description: "Certified technicians ensure optimal system performance and compliance with all safety standards",
              icon: Users
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Featured Products"
          description="Professional solar equipment for every application"
          tag="Best Sellers"
          tagIcon={Award}
          products={[
            {
              id: "pv19-10048exp",
              name: "PV19-10048EXP Hybrid Inverter",
              price: "$2,299",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solar-inverter-pv19-model-device-1762537177930-4365f0f3.jpg",
              imageAlt: "PV19-10048EXP solar inverter"
            },
            {
              id: "lifepo4-200ah",
              name: "LiFePO4 200Ah Battery Bank",
              price: "$1,899",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/lifepo4-solar-battery-pack-1762537179883-99d75351.jpg",
              imageAlt: "LiFePO4 200Ah solar battery"
            },
            {
              id: "residential-kit",
              name: "Complete Residential Solar Kit",
              price: "$4,599",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/residential-solar-battery-system-1762537181926-05eb1457.jpg",
              imageAlt: "Complete residential solar battery system"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="System Packages"
          description="Complete solar solutions tailored to your needs"
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "basic",
              price: "$3,999",
              name: "Basic Home System",
              buttons: [
                { text: "Get Started", href: "contact" },
                { text: "View Details", href: "products" }
              ],
              features: [
                "5kW Solar Array",
                "100Ah LiFePO4 Battery",
                "3000W Pure Sine Inverter",
                "Basic Monitoring System",
                "2-Year Warranty"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$7,499",
              name: "Professional System",
              buttons: [
                { text: "Get Started", href: "contact" },
                { text: "View Details", href: "products" }
              ],
              features: [
                "10kW Solar Array",
                "200Ah LiFePO4 Battery Bank",
                "PV19-10048EXP Inverter",
                "Smart Monitoring & Control",
                "5-Year Extended Warranty"
              ]
            },
            {
              id: "commercial",
              price: "$12,999",
              name: "Commercial System",
              buttons: [
                { text: "Get Quote", href: "contact" },
                { text: "Custom Config", href: "contact" }
              ],
              features: [
                "20kW+ Solar Capacity",
                "400Ah+ Battery Storage",
                "Multiple Inverter Setup",
                "Enterprise Monitoring",
                "10-Year Warranty",
                "Professional Installation"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real experiences from satisfied solar system owners"
          tag="Reviews"
          tagIcon={MessageSquare}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Homeowner",
              company: "Austin, TX",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/happy-homeowner-solar-panels-1762537184075-41b81da5.jpg",
              imageAlt: "Sarah Johnson homeowner testimonial"
            },
            {
              id: "2",
              name: "Mike Chen",
              role: "Business Owner",
              company: "Denver, CO",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/business-owner-solar-installation-1762537186116-43f39fa3.jpg",
              imageAlt: "Mike Chen business owner testimonial"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Farm Owner",
              company: "Phoenix, AZ",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solar-technician-professional-1762537188059-8faa93d9.jpg",
              imageAlt: "Emily Rodriguez farm owner testimonial"
            },
            {
              id: "4",
              name: "David Williams",
              role: "Tech Professional",
              company: "San Diego, CA",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/family-home-solar-panels-1762537190223-b309dd7c.jpg",
              imageAlt: "David Williams tech professional testimonial"
            },
            {
              id: "5",
              name: "Lisa Thompson",
              role: "Retail Manager",
              company: "Portland, OR",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solar-energy-customer-portrait-1762537192188-92568b0d.jpg",
              imageAlt: "Lisa Thompson retail manager testimonial"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted Partners & Suppliers"
          description="Working with industry-leading solar technology manufacturers"
          tag="Partners"
          tagIcon={Handshake}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/tesla-company-logo-1762537195901-0cb05333.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/enphase-energy-company-logo-1762537197587-78291e5a.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solaredge-company-logo-1762537199329-e94a345a.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/lg-company-logo-1762537201084-91ee45f4.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/panasonic-company-logo-1762537203582-ad6f01c2.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/fronius-solar-company-logo-1762537205537-c03c2108.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/victron-energy-company-logo-1762537207505-c3058217.jpg"
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our solar battery and inverter systems"
          faqs={[
            {
              id: "1",
              title: "What is the lifespan of LiFePO4 batteries?",
              content: "Our LiFePO4 batteries are rated for 6000+ charge cycles at 80% depth of discharge, typically lasting 15-20 years with proper maintenance."
            },
            {
              id: "2",
              title: "Is the PV19-10048EXP suitable for off-grid systems?",
              content: "Yes, the PV19-10048EXP is designed for both grid-tie and off-grid applications with built-in battery charging and load management capabilities."
            },
            {
              id: "3",
              title: "What warranty coverage do you provide?",
              content: "We offer comprehensive warranties: 5 years on inverters, 10 years on LiFePO4 batteries, and 25 years on solar panels with professional installation support."
            },
            {
              id: "4",
              title: "Can I expand my system later?",
              content: "Absolutely! Our modular systems are designed for easy expansion. You can add more batteries, panels, or even parallel inverters as your energy needs grow."
            },
            {
              id: "5",
              title: "Do you provide installation services?",
              content: "Yes, we have certified technicians nationwide who provide professional installation, system commissioning, and ongoing maintenance support."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get Started"
          title="Ready to Power Your Future?"
          description="Get a custom quote for your solar battery and inverter system. Our experts will design the perfect solution for your energy needs."
          tagIcon={Rocket}
          inputPlaceholder="Your email address"
          buttonText="Get Quote"
          termsText="By submitting, you agree to receive information about our solar products and services. Unsubscribe anytime."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34RP4F9iQtPn24OHDYSkxrYkkIo/tmp/solar-installation-consultation-meeting-1762537209322-4463dbf0.jpg"
          imageAlt="Solar installation consultation"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="SolarPower Pro"
          columns={[
            {
              title: "Products",
              items: [
                { label: "Solar Inverters", href: "products" },
                { label: "LiFePO4 Batteries", href: "products" },
                { label: "Complete Systems", href: "products" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Installation", href: "contact" },
                { label: "Technical Support", href: "contact" },
                { label: "Warranty", href: "faq" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "FAQ", href: "faq" }
              ]
            }
          ]}
          copyrightText="© 2025 SolarPower Pro. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}