"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Coffee, Flame, IceCream, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLarge"
        background="grid"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reservations",
          id: "reservation",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="GOLDEN SPOONS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "glowing-orb",
      }}
      title="GOLDEN SPOONS"
      description="Taste That Brings People Together. Experience authentic luxury dining in the heart of Barasat."
      kpis={[
        {
          value: "4.7",
          label: "Google Rating",
        },
        {
          value: "500+",
          label: "Happy Guests",
        },
        {
          value: "11:30",
          label: "Open Until",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Order Online",
          href: "#menu",
        },
        {
          text: "Reserve Table",
          href: "#reservation",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/grilled-vegetables-served-with-lavash-species_114579-2007.jpg?_wi=1"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheese-plate-with-crackers_140725-3367.jpg",
          alt: "Diner 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/profiteroles-chocolate-sauce-inside-white-plate_114579-2550.jpg",
          alt: "Diner 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beverage-topped-with-fried-orange-slice_141793-1125.jpg",
          alt: "Diner 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fried-chicken-breast-with-sliced-fruits-vegetables_140725-3619.jpg",
          alt: "Diner 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/appointment-restaurant_1098-15080.jpg",
          alt: "Diner 5",
        },
      ]}
      avatarText="Join 500+ food lovers"
      marqueeItems={[
        {
          type: "text",
          text: "Authentic Flavors",
        },
        {
          type: "text",
          text: "Premium Ambiance",
        },
        {
          type: "text",
          text: "Fresh Ingredients",
        },
        {
          type: "text",
          text: "Hand-Picked Spices",
        },
        {
          type: "text",
          text: "World Class Chef",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="About Our Legacy"
      description="At Golden Spoons, we blend authentic Indian flavors with modern luxury. Our kitchen is dedicated to fresh ingredients, hygienic preparation, and an atmosphere that makes every family meal feel like a special occasion."
      bulletPoints={[
        {
          title: "Affordable Luxury",
          description: "High-quality dining at prices that respect your pocket.",
        },
        {
          title: "Hygiene First",
          description: "World-class cleanliness for your peace of mind.",
        },
        {
          title: "Family Friendly",
          description: "A welcoming space for every celebration.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-chef-preparing-dish_23-2148763223.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="signature-dishes" data-section="signature-dishes">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Chicken Biryani",
          price: "₹250",
          imageSrc: "http://img.b2bpic.net/free-photo/steaming-hot-chicken-biryani-skillet_84443-72360.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Butter Chicken",
          price: "₹280",
          imageSrc: "http://img.b2bpic.net/free-photo/pita-rice-traditional-indian-food_23-2148294992.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "Signature Kebab",
          price: "₹220",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-shish-kebab-with-vegetables-ketchup-mayonnaise-sauce_114579-10259.jpg",
        },
        {
          id: "p4",
          name: "Chicken Biryani",
          price: "₹250",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-vegetarian-meal-rustic-wooden-table-generated-by-ai_188544-33834.jpg",
        },
        {
          id: "p5",
          name: "Butter Chicken",
          price: "₹280",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-meat-soup-with-cooked-potatoes-meat-grey-desk_140725-75716.jpg",
        },
        {
          id: "p6",
          name: "Signature Kebab",
          price: "₹220",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-meat-rolls-rolled-with-vegetables-inside-pan-with-greens-seasonings-dark-desk-meat-dinner-food-vegetable-meal_140725-39931.jpg",
        },
      ]}
      title="Signature Dishes"
      description="Tempting flavors crafted by our master chefs."
    />
  </div>

  <div id="menu" data-section="menu">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Biryani",
          description: "Authentic Kolkata and Hyderabadi styles.",
          bentoComponent: "reveal-icon",
          icon: Utensils,
          imageSrc: "http://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149728034.jpg",
          imageAlt: "Chef working together in a professional kitchen",
        },
        {
          title: "Chinese",
          description: "Wok-tossed flavors from the Orient.",
          bentoComponent: "reveal-icon",
          icon: Award,
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-vegetables-served-with-lavash-species_114579-2007.jpg?_wi=2",
          imageAlt: "Chef working together in a professional kitchen",
        },
        {
          title: "Tandoori",
          description: "Smoky, marinated goodness.",
          bentoComponent: "reveal-icon",
          icon: Flame,
          imageSrc: "http://img.b2bpic.net/free-photo/female-chef-preparing-dish_23-2148763223.jpg?_wi=2",
          imageAlt: "Chef working together in a professional kitchen",
        },
        {
          title: "Beverages",
          description: "Refresh your palate.",
          bentoComponent: "reveal-icon",
          icon: Coffee,
          imageSrc: "http://img.b2bpic.net/free-photo/steaming-hot-chicken-biryani-skillet_84443-72360.jpg?_wi=2",
          imageAlt: "Chef working together in a professional kitchen",
        },
        {
          title: "Desserts",
          description: "Sweet endings.",
          bentoComponent: "reveal-icon",
          icon: IceCream,
          imageSrc: "http://img.b2bpic.net/free-photo/pita-rice-traditional-indian-food_23-2148294992.jpg?_wi=2",
          imageAlt: "Chef working together in a professional kitchen",
        },
      ]}
      title="Interactive Menu"
      description="Explore our categories and build your order."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Khan",
          imageSrc: "http://img.b2bpic.net/free-photo/appointment-restaurant_1098-15080.jpg",
        },
        {
          id: "t2",
          name: "Rahul Das",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-enjoying-dining-table-while-communicating-with-her-husband_637285-3516.jpg",
        },
        {
          id: "t3",
          name: "Ananya Roy",
          imageSrc: "http://img.b2bpic.net/free-photo/boy-having-beer-restaurant_23-2148172693.jpg",
        },
        {
          id: "t4",
          name: "Vikram Seth",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-man-talking-relative-while-enjoying-christmas-dinner-home-festive-happy-family-members-gathered-living-room-celebrate-together-traditional-winter-feast-while-eating-drinking_482257-46995.jpg",
        },
        {
          id: "t5",
          name: "Priya Singh",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-celebrating-engagement_23-2149212184.jpg",
        },
      ]}
      cardTitle="What Customers Say"
      cardTag="4.7 ⭐ Rating"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Ambience",
          description: "Modern, clean, and luxurious.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-waitress-setting-table_23-2147830607.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-having-cocktails_23-2150244975.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-vegetables-served-with-lavash-species_114579-2007.jpg?_wi=3",
          imageAlt: "restaurant ambience low light luxury",
        },
        {
          title: "Our Chefs",
          description: "Culinary masters at work.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-preparing-pasta-pan_23-2148296933.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fried-salmon-sauce-fried-eggplant_140725-2972.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/kiwi-cocktail-wooden-board-lemon-sugar-syrop-ice-side-view_141793-3758.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/female-chef-preparing-dish_23-2148763223.jpg?_wi=3",
          imageAlt: "restaurant ambience low light luxury",
        },
      ]}
      title="The Golden Experience"
      description="A look inside our restaurant atmosphere."
    />
  </div>

  <div id="reservation" data-section="reservation">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Reserve your table at Golden Spoons. Experience authentic dining with the highest standards of hospitality."
      buttons={[
        {
          text: "Book Table Now",
          href: "https://wa.me/917044607555",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Opening Hours",
          content: "Daily until 11:30 PM",
        },
        {
          id: "f2",
          title: "Phone",
          content: "+91 70446 07555",
        },
        {
          id: "f3",
          title: "Delivery Options",
          content: "Dine-in, Drive-through, and Home Delivery available.",
        },
      ]}
      sideTitle="Find Us"
      sideDescription="111/3, 2 Jessore Road, opposite Govt. Medical College & Hospital, Barasat, Kolkata, West Bengal 700124"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="GOLDEN SPOONS"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reserve",
              href: "#reservation",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
