'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, ArrowRight, BookOpen } from 'lucide-react';

export function PaperSubmissionPage({ onNavigate }: { onNavigate?: (page: string) => void } = {}) {
  const paperTopics = [
    {
      id: 1,
      title: 'Climate Change and Water Security',
      description: 'Research on the impacts of climate change on water resources, adaptation strategies, and resilience building in water systems.',
      keywords: ['Climate adaptation', 'Water resilience', 'Extreme events', 'Sustainability'],
    },
    {
      id: 2,
      title: 'Water Governance and Policy',
      description: 'Studies on water policy frameworks, governance structures, regulatory mechanisms, and institutional arrangements for water management.',
      keywords: ['Policy analysis', 'Governance models', 'Regulatory frameworks', 'Institutional design'],
    },
    {
      id: 3,
      title: 'Water Infrastructure and Technology',
      description: 'Innovations in water infrastructure, smart water technologies, IoT applications, and digital solutions for water management.',
      keywords: ['Smart water systems', 'IoT', 'Digital solutions', 'Infrastructure innovation'],
    },
    {
      id: 4,
      title: 'Transboundary Water Management',
      description: 'Research on shared water resources, international water law, conflict resolution, and cooperative management of transboundary basins.',
      keywords: ['International water law', 'Cooperation', 'Conflict resolution', 'Basin management'],
    },
    {
      id: 5,
      title: 'Water, Food, and Energy Nexus',
      description: 'Integrated approaches to managing water, food, and energy systems, trade-offs, and synergies in resource use.',
      keywords: ['Nexus approach', 'Resource integration', 'Trade-offs', 'Sustainable development'],
    },
    {
      id: 6,
      title: 'Water Quality and Ecosystems',
      description: 'Studies on water quality monitoring, pollution control, ecosystem health, biodiversity conservation, and restoration.',
      keywords: ['Water quality', 'Ecosystem health', 'Pollution control', 'Biodiversity'],
    },
    {
      id: 7,
      title: 'Urban Water Security',
      description: 'Research on urban water management, water-sensitive cities, water supply and sanitation in urban contexts.',
      keywords: ['Urban planning', 'Water-sensitive design', 'Sanitation', 'Urban resilience'],
    },
    {
      id: 8,
      title: 'Water and Gender',
      description: 'Gender perspectives in water management, women\'s participation, gender equity in water access and decision-making.',
      keywords: ['Gender equity', 'Women participation', 'Social inclusion', 'Equity'],
    },
    {
      id: 9,
      title: 'Water Economics and Finance',
      description: 'Economic analysis of water resources, financing mechanisms, pricing strategies, and water market development.',
      keywords: ['Water economics', 'Financing', 'Pricing', 'Water markets'],
    },
    {
      id: 10,
      title: 'Indigenous Knowledge and Water',
      description: 'Traditional water management practices, indigenous knowledge systems, and integration with modern approaches.',
      keywords: ['Traditional practices', 'Indigenous knowledge', 'Cultural heritage', 'Knowledge integration'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="page-title">Call for Papers</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We invite researchers, practitioners, and policymakers to submit papers on the following topics related to water security and management.
          </p>
        </div>

        {/* Important Dates */}
        <Card className="mb-12 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Important Dates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold">Paper Submission Deadline</p>
                <p className="text-muted-foreground">March 15, 2026</p>
              </div>
              <div>
                <p className="font-semibold">Notification of Acceptance</p>
                <p className="text-muted-foreground">May 1, 2026</p>
              </div>
              <div>
                <p className="font-semibold">Final Paper Submission</p>
                <p className="text-muted-foreground">June 1, 2026</p>
              </div>
              <div>
                <p className="font-semibold">Conference Dates</p>
                <p className="text-muted-foreground">July 20-23, 2026</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submission Topics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Submission Topics</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {paperTopics.map((topic) => (
              <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{topic.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{topic.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {topic.keywords.map((keyword, idx) => (
                      <Badge key={idx} variant="secondary">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Submission Guidelines */}
        <Card id="submission-guidelines" className="mb-12">
          <CardHeader>
            <CardTitle>Submission Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Paper Format</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Papers should be submitted in English</li>
                <li>Maximum length: 12 pages (including references)</li>
                <li>Format: PDF, following the conference template</li>
                <li>Font: Times New Roman, 12pt</li>
                <li>Double-spaced with 1-inch margins</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Review Process</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>All papers will undergo a double-blind peer review process</li>
                <li>Papers will be evaluated based on originality, significance, and clarity</li>
                <li>Reviewers will provide constructive feedback to authors</li>
                <li>Accepted papers will be included in the conference proceedings</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Publication</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Accepted papers will be published in the conference proceedings</li>
                <li>Selected papers may be considered for publication in special journal issues</li>
                <li>Authors must register and present their papers at the conference</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-4">Ready to Submit Your Paper?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Review the topics above and submit your paper through our submission system. 
                Make sure to read all guidelines before submitting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  asChild
                  className="bg-[#0aa7d2] text-white hover: flex-1 sm:flex-none transform transition-transform duration-200 hover:scale-105"
                >
                  <Link href="/paper-submit" className="flex items-center">
                    Submit Paper Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => {
                    const guidelinesSection = document.getElementById('submission-guidelines');
                    guidelinesSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 sm:flex-none"
                >
                  View Submission Guidelines
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
