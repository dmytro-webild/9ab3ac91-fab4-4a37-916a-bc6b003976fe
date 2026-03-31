"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Activity, Award } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Hispano Dental Care"
      button={{
        text: "Book Appointment",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="Where Every Smile Becomes Extraordinary"
      description="Experience dental care that blends clinical precision with warmth and compassion — a place where you leave healthier, brighter, and genuinely cared for."
      buttons={[
        {
          text: "Book a Visit",
          href: "#contact",
        },
        {
          text: "Our Services",
          href: "#services",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/nurse-inviting-kid-patient-consultation-dental-room-pediatric-doctor-speaking-with-little-girl-man-assistant-talking-with-mother-preparing-stomatologic-examination-orthodontist-office_482257-13316.jpg?_wi=1"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/senior-woman-having-dental-treatment-dentist-s-office-woman-is-being-treated-teeth_1157-42150.jpg",
          alt: "Patient 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medical-doctor-posing-darkness_23-2147650221.jpg",
          alt: "Patient 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/dreamy-beautiful-woman-student-sitting-cafe-with-books-magazines-smiling-holding-phone-thinking_176420-12422.jpg",
          alt: "Patient 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-elegant-businesswoman-with-copy-space_23-2148788835.jpg",
          alt: "Patient 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/female-dentist-writing-report-dental-clinic_107420-74192.jpg",
          alt: "Staff Member",
        },
      ]}
      avatarText="Trusted by 500+ locals"
      marqueeItems={[
        {
          type: "text",
          text: "State-of-the-art Technology",
        },
        {
          type: "text",
          text: "Bilingual Professional Staff",
        },
        {
          type: "text",
          text: "Gentle Pediatric Care",
        },
        {
          type: "text",
          text: "Comprehensive Dental Services",
        },
        {
          type: "text",
          text: "Comfort-Focused Treatment",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="A Practice Built on Trust & Care"
      buttons={[
        {
          text: "Meet Our Team",
          href: "#contact",
        },
      ]}
      tag="Our Commitment"
      tagIcon={Award}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          label: "01",
          title: "General Dentistry",
          items: [
            "Exams",
            "Cleanings",
            "Preventive Care",
          ],
        },
        {
          id: "s2",
          label: "02",
          title: "Cosmetic Dentistry",
          items: [
            "Whitening",
            "Bonding",
            "Aesthetics",
          ],
        },
        {
          id: "s3",
          label: "03",
          title: "Restorative",
          items: [
            "Fillings",
            "Bridges",
            "Prosthetics",
          ],
        },
        {
          id: "s4",
          label: "04",
          title: "Pediatric",
          items: [
            "Kids Care",
            "Gentle Exams",
            "Sealants",
          ],
        },
      ]}
      title="Comprehensive Care for Every Smile"
      description="From your first cleaning to your most complex restoration, we offer a full spectrum of dental services delivered with high-end equipment."
      tag="Our Expertise"
      tagIcon={Activity}
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Daisy Caballero",
          role: "Patient",
          company: "Dinuba",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-woman-having-dental-treatment-dentist-s-office-woman-is-being-treated-teeth_1157-42150.jpg",
        },
        {
          id: "2",
          name: "Stephanie Grajeda",
          role: "Patient",
          company: "Dinuba",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medical-doctor-posing-darkness_23-2147650221.jpg",
        },
        {
          id: "3",
          name: "Edward Garza",
          role: "Patient",
          company: "Dinuba",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-beautiful-woman-student-sitting-cafe-with-books-magazines-smiling-holding-phone-thinking_176420-12422.jpg",
        },
        {
          id: "4",
          name: "Javier Alvarado",
          role: "Patient",
          company: "Dinuba",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-elegant-businesswoman-with-copy-space_23-2148788835.jpg",
        },
        {
          id: "5",
          name: "Maria Lopez",
          role: "Patient",
          company: "Dinuba",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-dentist-writing-report-dental-clinic_107420-74192.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "15+",
          label: "Years Served",
        },
        {
          value: "5.0",
          label: "Google Rating",
        },
        {
          value: "100%",
          label: "Patient Care",
        },
      ]}
      title="What Our Patients Are Saying"
      description="Join our community of happy, healthy smiles."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="We are ready to welcome you to our clinic. Contact us for an appointment today."
      inputs={[
        {
          name: "firstName",
          type: "text",
          placeholder: "First Name",
        },
        {
          name: "lastName",
          type: "text",
          placeholder: "Last Name",
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
      }}
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/nurse-inviting-kid-patient-consultation-dental-room-pediatric-doctor-speaking-with-little-girl-man-assistant-talking-with-mother-preparing-stomatologic-examination-orthodontist-office_482257-13316.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Practice",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "General Dentistry",
              href: "#services",
            },
            {
              label: "Cosmetic",
              href: "#services",
            },
          ],
        },
      ]}
      bottomLeftText="© 2025 Hispano Dental Care"
      bottomRightText="Dinuba, CA"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
