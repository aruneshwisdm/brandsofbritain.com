import Button from "@/components/Button";
import Card from "@/components/Card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Brands of Britain",
  description: "Get in touch with Brands of Britain. We'd love to hear from UK brands and US retailers interested in premium British food & beverage.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
            Let&apos;s Talk
          </h1>
          <p className="text-xl text-[#5A5A5A] max-w-2xl mx-auto">
            Whether you&apos;re a UK brand looking to enter the American market or a retailer seeking premium British products, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Send Us a Message</h2>
              <Card className="p-8" hover={false}>
                <form className="space-y-6">
                  <div>
                    <label htmlFor="inquiry-type" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                      I am a... <span className="text-[#C53030]">*</span>
                    </label>
                    <select
                      id="inquiry-type"
                      required
                      className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="brand">UK Brand Seeking US Distribution</option>
                      <option value="retailer">US Retailer Seeking Products</option>
                      <option value="press">Press/Media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                        Your Name <span className="text-[#C53030]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                        Email Address <span className="text-[#C53030]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                        Company/Brand Name <span className="text-[#C53030]">*</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        required
                        className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#2D2D2D] mb-2">
                      How can we help? <span className="text-[#C53030]">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 border border-[#E5E5E3] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#722F37] focus:border-transparent resize-none"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                  </Button>
                  <p className="text-sm text-[#8A8A8A] text-center">
                    We&apos;ll respond within 2 business days.
                  </p>
                </form>
              </Card>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">Contact Information</h2>
              <Card className="p-8 mb-8" hover={false}>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#722F37]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2D2D2D] mb-1">Address</h3>
                      <p className="text-[#5A5A5A]">San Ramon, California</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#722F37]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2D2D2D] mb-1">Phone</h3>
                      <a href="tel:+19258069400" className="text-[#722F37] hover:underline">
                        +1 (925) 806-9400
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#722F37]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#2D2D2D] mb-1">Email</h3>
                      <a href="mailto:info@brandsofbritain.com" className="text-[#722F37] hover:underline">
                        info@brandsofbritain.com
                      </a>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-8" hover={false}>
                <h3 className="font-semibold text-[#2D2D2D] mb-4">Business Hours</h3>
                <p className="text-[#5A5A5A]">Monday - Friday, 9am - 5pm PST</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
