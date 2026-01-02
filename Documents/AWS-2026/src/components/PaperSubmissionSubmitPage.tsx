'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, ExternalLink, FileText, CheckCircle2, LogIn, UserPlus, Upload, Eye, Mail, Shield, Clock } from 'lucide-react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

export function PaperSubmissionSubmitPage({ onNavigate }: { onNavigate?: (page: string) => void } = {}) {
  const handleGoToCRM = () => {
    // Microsoft CMT (Conference Management Toolkit) URL
    window.open('https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2F', '_blank');
  };

  // Navigation handled by Link

  const loginSteps = [
    {
      step: 1,
      title: 'Access Microsoft CMT',
      description: 'Click the button below to open the Microsoft Conference Management Toolkit (CMT) login page.',
      icon: LogIn,
    },
    {
      step: 2,
      title: 'Sign In or Create Account',
      description: 'Use your Microsoft account, institutional email, or create a new CMT account to begin.',
      icon: UserPlus,
    },
    {
      step: 3,
      title: 'Submit Your Paper',
      description: 'Follow the submission wizard to upload your paper, add authors, and complete all required information.',
      icon: Upload,
    },
    {
      step: 4,
      title: 'Review and Confirm',
      description: 'Review your submission details, verify all information is correct, and submit your paper.',
      icon: Eye,
    },
  ];

  const requirements = [
    'Paper must be in PDF format',
    'Maximum length: 12 pages (including references)',
    'Follow the conference template guidelines',
    'All authors must be listed with affiliations',
    'Abstract must be included (max 250 words)',
    'Keywords must be provided (5-7 keywords)',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          asChild
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <Link href="/paper-topics">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Call for Papers
          </Link>
        </Button>

        {/* Header Section */}
        <div className="text-center mb-12">
          {/* <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 dark:bg-blue-950 mb-6">
            <FileText className="h-10 w-10 text-blue-600 dark:text-blue-400" />
          </div> */}
          <h1 className="page-title">
            Submit Your Paper
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit your research paper through Microsoft Conference Management Toolkit (CMT). 
            Follow the steps below to complete your submission.
          </p>
        </div>

        {/* Microsoft CMT Information Card */}
        <Card className="mb-8 border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Shield className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold">Microsoft CMT Platform</CardTitle>
                <CardDescription className="text-sm">
                  Secure submission system powered by Microsoft Research
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Secure & Encrypted</p>
                  <p className="text-xs text-muted-foreground">All data is protected</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">24/7 Access</p>
                  <p className="text-xs text-muted-foreground">Submit anytime</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">Stay updated</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submission Steps */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-gray-50">Submission Process</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {loginSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={step.step} className="hover:shadow-md transition-shadow border-gray-200 dark:border-gray-800">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                          <span className="text-[#0aa7d2] dark:text-blue-400 font-semibold text-sm">{step.step}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400" />
                          <h3 className="font-semibold text-base">{step.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Requirements Checklist */}
        <Card className="mb-8 border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Submission Requirements</CardTitle>
            <CardDescription>Please ensure your paper meets all requirements before submitting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {requirements.map((requirement, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{requirement}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Important Dates */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-xl font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#0aa7d2] dark:text-blue-400" />
              Important Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold text-sm mb-1">Paper Submission Deadline</p>
                <p className="text-sm text-muted-foreground">March 15, 2026</p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Notification of Acceptance</p>
                <p className="text-sm text-muted-foreground">May 1, 2026</p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Final Paper Submission</p>
                <p className="text-sm text-muted-foreground">June 1, 2026</p>
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Conference Dates</p>
                <p className="text-sm text-muted-foreground">July 20-23, 2026</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator className="my-8" />

        {/* Main Call to Action */}
        <Card className="mb-8 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-gray-50">
                Ready to Submit?
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Click the button below to access Microsoft CMT and begin your paper submission. 
                You'll be redirected to the secure Microsoft login page.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handleGoToCRM}
                  className="bg-[#0aa7d2] hover:bg-[#006cbd] text-white px-8 py-6 text-base font-medium shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Open Microsoft CMT
                  <ExternalLink className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="px-8 py-6 text-base font-medium border-gray-300 dark:border-gray-700"
                >
                  <Link href="/paper-topics">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    View Topics
                  </Link>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                You will be redirected to Microsoft CMT (Conference Management Toolkit) login page
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Help & Support Section */}
        <Card className="border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Need Assistance?</CardTitle>
            <CardDescription>Our support team is here to help you with the submission process</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-sm">Technical Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Email: papers@conference.org</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Response time: Within 24 hours</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-sm">CMT Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>CMT Help Center: Available in the platform</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <span>Account issues: Contact CMT support</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
