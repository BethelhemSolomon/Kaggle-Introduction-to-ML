"use client";

import { Card, CardContent } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Search } from 'lucide-react';
import { useState } from 'react';

export function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'Registration',
      questions: [
        {
          question: 'What is included in the registration fee?',
          answer: 'The registration fee includes access to all conference sessions, coffee breaks, lunches, conference materials (program book, USB with proceedings), conference bag, and certificate of attendance. The post-conference excursion is optional at an additional cost.',
        },
        {
          question: 'Can I register on-site during the conference?',
          answer: 'Yes, on-site registration is available, but we strongly encourage early registration to benefit from early bird rates and ensure availability of materials. On-site rates may be higher than pre-registration rates.',
        },
        {
          question: 'What is the cancellation and refund policy?',
          answer: 'Cancellations received before June 1, 2026 will receive a full refund minus a 10% administrative fee. Cancellations between June 1-15, 2026 will receive a 50% refund. No refunds will be issued for cancellations after June 15, 2026.',
        },
        {
          question: 'Is there a discount for students?',
          answer: 'Yes, we offer significantly reduced rates for full-time students. Students must provide proof of enrollment (student ID or letter from institution) during registration. Student rate is $150 for early bird and $200 for standard registration.',
        },
      ],
    },
    {
      category: 'Abstract Submission',
      questions: [
        {
          question: 'What are the abstract submission deadlines?',
          answer: 'Abstracts must be submitted by March 15, 2026. Notifications of acceptance will be sent by April 15, 2026. Optional full papers can be submitted by May 30, 2026.',
        },
        {
          question: 'Can I submit more than one abstract?',
          answer: 'Yes, you may submit multiple abstracts, but each abstract requires a separate submission. Each presenting author must register for the conference.',
        },
        {
          question: 'Will my abstract be published?',
          answer: 'Yes, all accepted abstracts will be published in the official conference proceedings with an ISBN. Selected high-quality papers will also be invited for publication in a special issue of a peer-reviewed journal.',
        },
        {
          question: 'Can I change my presentation format after acceptance?',
          answer: 'While we consider your preference during abstract submission, the Scientific Committee makes the final decision on presentation format based on the program structure. Changes after acceptance are generally not permitted.',
        },
      ],
    },
    {
      category: 'Accommodation',
      questions: [
        {
          question: 'Do you provide accommodation?',
          answer: 'The conference does not provide accommodation directly, but we have partnered with several hotels near the venue offering special conference rates. Please mention "AWS-2026" when booking to receive the discounted rate.',
        },
        {
          question: 'How far are the recommended hotels from the venue?',
          answer: 'Our partner hotels range from 0.5 km to 2.5 km from KICC. Many are within walking distance, and we will provide a complimentary shuttle service between major hotels and the venue during conference hours.',
        },
        {
          question: 'Can you help with accommodation booking?',
          answer: 'Yes, during registration you can indicate that you need accommodation assistance. Our team will contact you with options and help facilitate booking at partner hotels.',
        },
      ],
    },
    {
      category: 'Venue & Accessibility',
      questions: [
        {
          question: 'Is the venue wheelchair accessible?',
          answer: 'Yes, KICC is fully wheelchair accessible with ramps, accessible elevators, accessible restrooms, and reserved seating areas in all session rooms. We also provide accessible parking spaces near the main entrance.',
        },
        {
          question: 'Do you provide sign language interpretation?',
          answer: 'Sign language interpretation can be arranged upon request. Please contact us at accessibility@aws-2026.org at least two weeks before the conference to arrange this service.',
        },
        {
          question: 'How do I get from the airport to the venue?',
          answer: 'Jomo Kenyatta International Airport is 18 km from KICC (30-45 minutes). Transportation options include taxis, Uber/Bolt, and airport shuttles. A complimentary shuttle service will be provided between major hotels and the venue during the conference.',
        },
      ],
    },
    {
      category: 'Visa & Travel',
      questions: [
        {
          question: 'Do I need a visa to attend the conference in Kenya?',
          answer: 'Most international visitors require a visa to enter Kenya. Kenya offers a convenient e-Visa system at evisa.go.ke. Some African countries have visa-free agreements with Kenya. Please check the official Kenyan government website for the latest information.',
        },
        {
          question: 'Can you provide a letter of invitation for visa purposes?',
          answer: 'Yes, registered participants can request an official letter of invitation. Please complete your registration first, then contact visa@aws-2026.org with your registration details and passport information.',
        },
        {
          question: 'What documents do I need for the visa application?',
          answer: 'Typically, you will need a valid passport (6+ months validity), passport photo, return flight ticket, proof of accommodation, and sometimes a letter of invitation. Requirements vary by nationality, so check the e-Visa portal for specific requirements.',
        },
      ],
    },
    {
      category: 'Conference Program',
      questions: [
        {
          question: 'What is the conference language?',
          answer: 'The official conference language is English. All presentations, materials, and proceedings will be in English.',
        },
        {
          question: 'Will presentations be recorded?',
          answer: 'Selected plenary and keynote sessions will be recorded for archival purposes. Participants will be notified in advance. Recording of technical sessions requires permission from all presenters.',
        },
        {
          question: 'Can I attend virtually?',
          answer: 'AWS-2026 is planned as an in-person conference to maximize networking and collaboration opportunities. However, selected keynote sessions may be live-streamed. Please check the website for updates on virtual participation options.',
        },
        {
          question: 'What is the dress code?',
          answer: 'The conference dress code is business casual. We recommend comfortable professional attire suitable for the Nairobi climate. The gala dinner on Day 2 is semi-formal.',
        },
      ],
    },
    {
      category: 'Post-Conference Excursion',
      questions: [
        {
          question: 'What is included in the excursion?',
          answer: 'The post-conference excursion includes comfortable air-conditioned transport, professional guide, park entrance fees, lunch and refreshments, boat ride on Lake Naivasha, and wildlife viewing opportunities at Hell\'s Gate National Park.',
        },
        {
          question: 'How long is the excursion?',
          answer: 'The excursion runs from 07:00 to 18:00 on July 24, 2026. Pickup will be from the conference venue and major hotels.',
        },
        {
          question: 'Is the excursion suitable for people with mobility limitations?',
          answer: 'The excursion involves some walking on uneven terrain. If you have mobility concerns, please contact excursion@aws-2026.org in advance so we can advise on suitability and make necessary arrangements.',
        },
      ],
    },
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q =>
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-6 gradient-text">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about AWS-2026
          </p>
        </div>

        {/* Search */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border bg-input-background pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-8">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="mb-4 text-primary">{category.category}</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${categoryIndex}-${index}`}>
                          <AccordionTrigger className="text-left">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            ))
          ) : (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">
                  No FAQs found matching your search. Try different keywords or{' '}
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-primary hover:underline"
                  >
                    clear search
                  </button>
                  .
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Still Have Questions */}
        <Card className="mt-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="pt-8">
            <div className="text-center">
              <h3 className="mb-4">Still Have Questions?</h3>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Our team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:info@aws-2026.org"
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Contact Us
                </a>
                <a
                  href="#"
                  className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                >
                  View Contact Information
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
