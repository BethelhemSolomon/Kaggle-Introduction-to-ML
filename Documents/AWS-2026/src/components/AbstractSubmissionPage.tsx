"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Upload, FileText, Calendar, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function AbstractSubmissionPage() {
  const [formData, setFormData] = useState({
    // Author Information
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    institution: '',
    country: '',
    
    // Co-Authors
    coAuthors: '',
    
    // Abstract Details
    abstractTitle: '',
    theme: '',
    keywords: '',
    abstract: '',
    
    // Presentation Preference
    presentationFormat: '',
  });

  const themes = [
    'Climate Change and Water Security',
    'Water Governance and Policy',
    'Water Infrastructure and Technology',
    'Transboundary Water Management',
    'Water, Food, and Energy Nexus',
    'Water Quality and Ecosystems',
    'Urban Water Security',
    'Water and Gender',
    'Water Economics and Finance',
    'Indigenous Knowledge and Water',
  ];

  const importantDates = [
    {
      date: 'March 15, 2026',
      event: 'Abstract Submission Deadline',
      status: 'upcoming',
    },
    {
      date: 'April 15, 2026',
      event: 'Notification of Acceptance',
      status: 'upcoming',
    },
    {
      date: 'May 30, 2026',
      event: 'Full Paper Submission (Optional)',
      status: 'upcoming',
    },
  ];

  const guidelines = [
    {
      title: 'Abstract Length',
      description: '250-300 words (excluding title, authors, and affiliations)',
    },
    {
      title: 'Format',
      description: 'Plain text or Word document (.doc, .docx)',
    },
    {
      title: 'Language',
      description: 'English only',
    },
    {
      title: 'Structure',
      description: 'Background, Objectives, Methods, Results, Conclusions',
    },
    {
      title: 'Keywords',
      description: '4-6 keywords relevant to your research',
    },
    {
      title: 'Review Process',
      description: 'Double-blind peer review by the Scientific Committee',
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.abstractTitle || !formData.abstract) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In a real application, this would submit to a backend
    console.log('Abstract Submission:', formData);
    toast.success('Abstract submitted successfully! You will receive a confirmation email shortly.');
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="page-title">Abstract Submission</h1>
          <p className="text-xl text-muted-foreground">
            Share your research and contribute to advancing water security in Africa
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar with Guidelines and Dates */}
          <div className="lg:col-span-1 space-y-6 ">
            {/* Important Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Important Dates</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {importantDates.map((item, index) => (
                  <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                    <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
                    <p>{item.event}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span>Submission Guidelines</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {guidelines.map((guideline, index) => (
                  <div key={index}>
                    <h4 className="text-sm mb-1">{guideline.title}</h4>
                    <p className="text-sm text-muted-foreground">{guideline.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Download Template */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <h4 className="mb-3">Abstract Template</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Download our Word template to ensure your abstract meets formatting requirements.
                </p>
                <Button variant="outline" className="w-full bg-[#0aa7d2] text-white">
                  <Upload className="h-4 w-4 mr-2" />
                  Download Template
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Submission Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Submit Your Abstract</CardTitle>
                  <p className="text-muted-foreground mt-2">
                    Please fill in all required fields marked with *
                  </p>
                </CardHeader>

                <CardContent className="space-y-8">
                  {/* Presenting Author Information */}
                  <section>
                    <h3 className="mb-4">Presenting Author Information</h3>
                    
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="title">Title *</Label>
                          <Select value={formData.title} onValueChange={(val) => handleInputChange('title', val)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="prof">Prof.</SelectItem>
                              <SelectItem value="dr">Dr.</SelectItem>
                              <SelectItem value="mr">Mr.</SelectItem>
                              <SelectItem value="ms">Ms.</SelectItem>
                              <SelectItem value="mrs">Mrs.</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="country">Country *</Label>
                          <Input
                            id="country"
                            value={formData.country}
                            onChange={(e) => handleInputChange('country', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="institution">Institution/Organization *</Label>
                        <Input
                          id="institution"
                          value={formData.institution}
                          onChange={(e) => handleInputChange('institution', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </section>

                  {/* Co-Authors */}
                  <section>
                    <h3 className="mb-4">Co-Authors (Optional)</h3>
                    <div>
                      <Label htmlFor="coAuthors">
                        Co-Author Details
                      </Label>
                      <textarea
                        id="coAuthors"
                        value={formData.coAuthors}
                        onChange={(e) => handleInputChange('coAuthors', e.target.value)}
                        placeholder="List co-authors with their names, affiliations, and email addresses. Example: Dr. Jane Smith, University of Ghana, jane.smith@ug.edu.gh"
                        className="w-full min-h-[100px] px-3 py-2 rounded-md border bg-input-background mt-2"
                      />
                      <p className="text-sm text-muted-foreground mt-2">
                        Please list all co-authors including their full names, affiliations, and email addresses.
                      </p>
                    </div>
                  </section>

                  {/* Abstract Details */}
                  <section>
                    <h3 className="mb-4">Abstract Details</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="abstractTitle">Abstract Title *</Label>
                        <Input
                          id="abstractTitle"
                          value={formData.abstractTitle}
                          onChange={(e) => handleInputChange('abstractTitle', e.target.value)}
                          placeholder="Enter a concise and descriptive title"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="theme">Conference Theme *</Label>
                        <Select value={formData.theme} onValueChange={(val) => handleInputChange('theme', val)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select the most relevant theme" />
                          </SelectTrigger>
                          <SelectContent>
                            {themes.map((theme, index) => (
                              <SelectItem key={index} value={theme}>
                                {theme}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="keywords">Keywords *</Label>
                        <Input
                          id="keywords"
                          value={formData.keywords}
                          onChange={(e) => handleInputChange('keywords', e.target.value)}
                          placeholder="Enter 4-6 keywords separated by commas"
                          required
                        />
                        <p className="text-sm text-muted-foreground mt-2">
                          Example: water security, climate adaptation, groundwater, policy, Africa
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="abstract">Abstract Text *</Label>
                        <textarea
                          id="abstract"
                          value={formData.abstract}
                          onChange={(e) => handleInputChange('abstract', e.target.value)}
                          placeholder="Enter your abstract text here (250-300 words). Structure: Background, Objectives, Methods, Results, Conclusions"
                          className="w-full min-h-[300px] px-3 py-2 rounded-md border bg-input-background mt-2"
                          required
                        />
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-sm text-muted-foreground">
                            Word count: {formData.abstract.split(/\s+/).filter(word => word.length > 0).length}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Target: 250-300 words
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Presentation Preference */}
                  <section>
                    <h3 className="mb-4">Presentation Preference</h3>
                    
                    <div>
                      <Label>Preferred Presentation Format *</Label>
                      <div className="grid md:grid-cols-2 gap-4 mt-2">
                        <button
                          type="button"
                          onClick={() => handleInputChange('presentationFormat', 'oral')}
                          className={`p-4 border rounded-lg text-left transition-colors ${
                            formData.presentationFormat === 'oral'
                              ? 'border-primary bg-primary/5'
                              : 'hover:bg-muted/50'
                          }`}
                        >
                          <h4 className="mb-2">Oral Presentation</h4>
                          <p className="text-sm text-muted-foreground">
                            15-minute presentation in a technical session
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleInputChange('presentationFormat', 'poster')}
                          className={`p-4 border rounded-lg text-left transition-colors ${
                            formData.presentationFormat === 'poster'
                              ? 'border-primary bg-primary/5'
                              : 'hover:bg-muted/50'
                          }`}
                        >
                          <h4 className="mb-2">Poster Presentation</h4>
                          <p className="text-sm text-muted-foreground">
                            Display in poster session with 3-minute pitch
                          </p>
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-3">
                        Note: The Scientific Committee will make the final decision on presentation format 
                        based on the program structure.
                      </p>
                    </div>
                  </section>

                  {/* Submission Terms */}
                  <section className="bg-muted/30 p-6 rounded-lg">
                    <h4 className="mb-3">Submission Terms</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• The presenting author must register for the conference</li>
                      <li>• Abstracts will undergo double-blind peer review</li>
                      <li>• You will be notified of acceptance by April 15, 2026</li>
                      <li>• Accepted abstracts will be published in conference proceedings</li>
                      <li>• By submitting, you grant permission to publish your abstract</li>
                    </ul>
                  </section>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-4">
                    <Button type="submit" size="lg" className=" hover:bg-accent/90 bg-[#0aa7d2] text-white">
                      <CheckCircle2 className="h-4 w-4 mr-2 " />
                      Submit Abstract
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </form>

            {/* Help Section */}
            <Card className="mt-6 bg-muted/30">
              <CardContent className="pt-6">
                <h4 className="mb-2">Need Assistance?</h4>
                <p className="text-muted-foreground">
                  For questions about abstract submission, formatting, or the review process, please contact 
                  the Scientific Committee at{' '}
                  <a href="mailto:abstracts@aws-2026.org" className="text-primary hover:underline">
                    abstracts@aws-2026.org
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
