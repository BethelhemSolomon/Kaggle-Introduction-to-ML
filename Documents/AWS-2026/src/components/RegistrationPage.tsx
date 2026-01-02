"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import { CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function RegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    institution: '',
    position: '',
    
    // Registration Details
    registrationType: '',
    attendanceType: '',
    dietaryRequirements: '',
    specialNeeds: '',
    
    // Additional Options
    excursion: false,
    accommodationAssistance: false,
    
    // Payment
    paymentMethod: '',
    paymentReceipt: null as File | null,
    paymentReference: '',
    
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const registrationFees = [
    {
      category: 'Early Bird (Before April 30, 2026)',
      fees: [
        { type: 'Academic/Researcher', amount: '$300' },
        { type: 'Government/NGO', amount: '$350' },
        { type: 'Private Sector', amount: '$450' },
        { type: 'Student', amount: '$150' },
      ],
    },
    {
      category: 'Standard (May 1 - June 15, 2026)',
      fees: [
        { type: 'Academic/Researcher', amount: '$400' },
        { type: 'Government/NGO', amount: '$450' },
        { type: 'Private Sector', amount: '$550' },
        { type: 'Student', amount: '$200' },
      ],
    },
    {
      category: 'Late Registration (After June 15, 2026)',
      fees: [
        { type: 'Academic/Researcher', amount: '$500' },
        { type: 'Government/NGO', amount: '$550' },
        { type: 'Private Sector', amount: '$650' },
        { type: 'Student', amount: '$250' },
      ],
    },
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    // Basic validation
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email) {
        toast.error('Please fill in all required fields');
        return;
      }
    }
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        toast.error('Please upload an image (JPG, PNG) or PDF file only');
        return;
      }
      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        return;
      }
      setFormData(prev => ({
        ...prev,
        paymentReceipt: file
      }));
      toast.success('Payment receipt uploaded successfully');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.paymentReference || formData.paymentReference.trim() === '') {
      toast.error('Please enter your payment reference number');
      return;
    }
    
    if (!formData.paymentReceipt) {
      toast.error('Please upload a copy of your payment receipt');
      return;
    }
    
    // In a real application, this would submit to a backend
    const formDataToSend = new FormData();
    
    // Append all form data to FormData object
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'paymentReceipt' && value instanceof File) {
        formDataToSend.append(key, value);
      } else if (value !== null && value !== undefined && value !== '') {
        if (typeof value === 'boolean') {
          formDataToSend.append(key, value.toString());
        } else if (typeof value === 'string') {
          formDataToSend.append(key, value);
        }
      }
    });
    
    console.log('Registration Data:', Object.fromEntries(formDataToSend));
    
    // Here you would typically make an API call to submit the form data
    // Example:
    // await fetch('/api/register', {
    //   method: 'POST',
    //   body: formDataToSend,
    // });
    
    toast.success('Registration submitted successfully! We will review your payment and confirm your registration.');
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="page-title">Conference Registration</h1>
          <p className="text-muted-foreground">
            Register for AWS-2026 and be part of Africa's premier water security conference
          </p>
        </div>

        {/* Registration Fees Table */}
        <Card className="mb-8 border-primary/20 shadow-sm">
          <CardHeader className="bg-primary/10 rounded-t-xl py-4">
            <CardTitle className="text-primary text-lg font-semibold">
              Registration Fees
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="space-y-8">

              {registrationFees.map((category, index) => (
                <div key={index}>
                  
                  {/* Category Title */}
                  <h4 className="mb-3 text-primary font-semibold text-base border-l-4 border-primary pl-3">
                    {category.category}
                  </h4>

                  {/* Fee Rows */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.fees.map((fee, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-4 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors"
                      >
                        <span className="text-muted-foreground">{fee.type}</span>
                        <span className="font-semibold text-primary">
                          {fee.amount}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              ))}

            </div>

            {/* Note Box */}
            <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong className="text-primary">Note:</strong> Registration fees include access to all
                conference sessions, coffee breaks, lunches, conference materials, and the conference
                proceedings. Post-conference excursion is optional at an additional cost of $50.
              </p>
            </div>
          </CardContent>
        </Card>


        {/* Registration Form */}
        <Card className="border-2 border-[#D1D5DB] hover:border-primary/40 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <div className="flex items-center justify-between mb-6">
              <CardTitle className="text-2xl font-bold">Registration Form</CardTitle>
              <span className="text-base font-semibold text-primary">Step {currentStep} of {totalSteps}</span>
            </div>
            
            {/* Progress Steps Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">

                      {/* Step Circle */}
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                          currentStep > step
                            ? 'bg-green-500 border-green-500 text-white' // Completed (green)
                            : currentStep === step
                              ? 'bg-accent border-primary text-primary-foreground' // Current active step
                              : 'bg-background border-muted-foreground/30 text-muted-foreground' // Inactive
                        }`}
                      >
                        {currentStep > step ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <span className="font-semibold">{step}</span>
                        )}
                      </div>

                      {/* Step Label */}
                      <span
                        className={`text-xs mt-2 font-medium ${
                          currentStep >= step ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        {step === 1
                          ? 'Personal'
                          : step === 2
                          ? 'Details'
                          : step === 3
                          ? 'Options'
                          : 'Payment'}
                      </span>
                    </div>

                    {/* Connector Line */}
                    {step < 4 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 transition-all duration-300 ${
                          currentStep > step ? 'bg-green-500' : 'bg-muted-foreground/20'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <Progress value={progress} className="h-2" />
            </div>

          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="flex items-center space-x-3 text-xl font-bold mb-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    1
                  </span>
                  <span>Personal Information</span>
                </h3>

                <div className="grid md:grid-cols-3 gap-6">
  <div className="space-y-2">
  <Label htmlFor="title" className="text-base font-medium">Title *</Label>

  <Select
    value={formData.title}
    onValueChange={(val) => handleInputChange('title', val)}
  >
    <SelectTrigger className="h-11 border-[#D1D5DB]">
      <SelectValue placeholder="Select" />
    </SelectTrigger>

    <SelectContent className="z-[9999]">
      {["Prof.", "Dr.", "Mr.", "Ms.", "Mrs."].map((item) => (
        <SelectItem
          key={item}
          value={item}
          className="
            cursor-pointer
            rounded-md
            transition-colors
            group

            /* Hover color */
            hover:bg-blue-50

            /* Selected item styling */
            data-[state=checked]:bg-blue-100
            data-[state=checked]:font-semibold
          "
        >
          {/* Content + Tick Mark */}
          <div className="flex items-center justify-between w-full">
            <span>{item}</span>

            {/* Tick only if selected */}
            {/* <span
              className="
                opacity-0 
                group-data-[state=checked]:opacity-100
                text-blue-600
                transition-opacity
              "
            >
              ✓
            </span> */}
          </div>
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>


                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-base font-medium">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="Abebe"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-base font-medium">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Kebede"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base font-medium">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Abebe.Kebede@example.com"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-base font-medium">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+251 XXX XXX XXX"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-base font-medium">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      placeholder="Ethiopia"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="institution" className="text-base font-medium">Institution/Organization *</Label>
                    <Input
                      id="institution"
                      value={formData.institution}
                      onChange={(e) => handleInputChange('institution', e.target.value)}
                      placeholder="Addis Ababa University"
                      className="h-11 border-[#D1D5DB]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="position" className="text-base font-medium">Position/Title *</Label>
                  <Input
                    id="position"
                    value={formData.position}
                    onChange={(e) => handleInputChange('position', e.target.value)}
                    placeholder="Senior Researcher"
                    className="h-11 border-border/50"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Registration Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="flex items-center space-x-3 text-xl font-bold mb-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    2
                  </span>
                  <span>Registration Details</span>
                </h3>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Registration Category *</Label>
                  <RadioGroup
                    value={formData.registrationType}
                    onValueChange={(val) => handleInputChange('registrationType', val)}
                    className="mt-2 space-y-3"
                  >
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.registrationType === 'academic' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="academic" id="academic" />
                      <Label htmlFor="academic" className="flex-1 cursor-pointer text-base">
                        Academic/Researcher
                      </Label>
                    </div>
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.registrationType === 'government' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="government" id="government" />
                      <Label htmlFor="government" className="flex-1 cursor-pointer text-base">
                        Government/NGO
                      </Label>
                    </div>
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.registrationType === 'private' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="private" id="private" />
                      <Label htmlFor="private" className="flex-1 cursor-pointer text-base">
                        Private Sector
                      </Label>
                    </div>
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.registrationType === 'student' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student" className="flex-1 cursor-pointer text-base">
                        Student
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Attendance Type *</Label>
                  <RadioGroup
                    value={formData.attendanceType}
                    onValueChange={(val) => handleInputChange('attendanceType', val)}
                    className="mt-2 space-y-3"
                  >
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.attendanceType === 'full' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="full" id="full" />
                      <Label htmlFor="full" className="flex-1 cursor-pointer text-base">
                        Full Conference (All 4 Days)
                      </Label>
                    </div>
                    <div className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all duration-200 ${
                      formData.attendanceType === 'daily' ? 'bg-primary/10 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                    }`}>
                      <RadioGroupItem value="daily" id="daily" />
                      <Label htmlFor="daily" className="flex-1 cursor-pointer text-base">
                        Daily Pass (Specify dates in special needs)
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dietaryRequirements" className="text-base font-medium">Dietary Requirements</Label>
                  <Input
                    id="dietaryRequirements"
                    value={formData.dietaryRequirements}
                    onChange={(e) => handleInputChange('dietaryRequirements', e.target.value)}
                    placeholder="e.g., Vegetarian, Vegan, Halal, Allergies"
                    className="h-11 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialNeeds" className="text-base font-medium">Special Needs or Accessibility Requirements</Label>
                  <textarea
                    id="specialNeeds"
                    value={formData.specialNeeds}
                    onChange={(e) => handleInputChange('specialNeeds', e.target.value)}
                    placeholder="Please describe any special requirements or assistance you may need"
                    className="w-full min-h-[120px] px-4 py-3 rounded-md border-2 border-[#D1D5DB] bg-input-background text-base focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all hover:border-primary/50"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Additional Options */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="flex items-center space-x-3 text-xl font-bold mb-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    3
                  </span>
                  <span>Additional Options</span>
                </h3>

                <div className="space-y-4">
                  <div className={`flex items-start space-x-3 p-5 border-2 rounded-lg transition-all duration-200 ${
                    formData.excursion ? 'bg-primary/5 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                  }`}>
                    <Checkbox
                      id="excursion"
                      checked={formData.excursion}
                      onCheckedChange={(checked) => handleInputChange('excursion', checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="excursion" className="cursor-pointer text-base font-medium">
                        Post-Conference Excursion (+$50)
                      </Label>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                        Lake Wenchi & Semien National Park tour on July 24, 2026
                      </p>
                    </div>
                  </div>

                  <div className={`flex items-start space-x-3 p-5 border-2 rounded-lg transition-all duration-200 ${
                    formData.accommodationAssistance ? 'bg-primary/5 border-primary shadow-sm' : 'border-[#D1D5DB] hover:bg-muted/30 hover:border-primary/30'
                  }`}>
                    <Checkbox
                      id="accommodationAssistance"
                      checked={formData.accommodationAssistance}
                      onCheckedChange={(checked) => handleInputChange('accommodationAssistance', checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="accommodationAssistance" className="cursor-pointer text-base font-medium">
                        I need assistance with accommodation booking
                      </Label>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                        Our team will contact you with hotel options and booking assistance
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg border border-primary/20">
                    <h4 className="text-lg font-semibold mb-3 text-primary flex items-center">
                      <span className="bg-primary/10 p-1.5 rounded-full mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                          <line x1="12" y1="22.08" x2="12" y2="12"></line>
                        </svg>
                      </span>
                      Conference Materials
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      All registered participants will receive:
                    </p>
                    <ul className="space-y-2 text-sm">
                      {[
                        'Conference badge and program book',
                        'USB drive with proceedings and materials',
                        'Conference bag and stationery',
                        'Certificate of attendance'
                      ].map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-primary/5 p-4 border-b">
                      <h4 className="text-lg font-semibold text-foreground">Registration Fees</h4>
                      <p className="text-sm text-muted-foreground">All fees are in USD</p>
                    </div>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-muted/30">
                            <th className="p-3 text-left font-medium text-foreground/90 w-1/3">Category</th>
                            <th className="p-3 text-right font-medium text-foreground/90">Early Bird<br/>(Before April 30, 2026)</th>
                            <th className="p-3 text-right font-medium text-foreground/90">Standard<br/>(May 1 - June 15, 2026)</th>
                            <th className="p-3 text-right font-medium text-foreground/90">Late Registration<br/>(After June 15, 2026)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {[
                            { type: 'Academic/Researcher', id: 'academic' },
                            { type: 'Government/NGO', id: 'government' },
                            { type: 'Private Sector', id: 'private' },
                            { type: 'Student', id: 'student' }
                          ].map(({ type, id }) => (
                            <tr key={id} className="hover:bg-muted/10 transition-colors">
                              <td className="p-3 font-medium">{type}</td>
                              {['$300', '$400', '$500'].map((amount, idx) => (
                                <td 
                                  key={idx} 
                                  className={`p-3 text-right ${
                                    formData.registrationType === id ? 'bg-primary/10 text-primary font-semibold' : ''
                                  }`}
                                >
                                  {amount}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    <div className="bg-muted/20 p-4 border-t text-sm">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium mb-2">What's Included:</h5>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span>Access to all conference sessions</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span>Conference materials</span>
                            </li>
                            <li className="flex items-start">
                              <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span>Lunch and coffee breaks</span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-md">
                          <h5 className="font-medium mb-2 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-600 dark:text-yellow-400 mr-2">
                              <circle cx="12" cy="12" r="10"></circle>
                              <line x1="12" y1="8" x2="12" y2="12"></line>
                              <line x1="12" y1="16" x2="12.01" y2="16"></line>
                            </svg>
                            Important Notes
                          </h5>
                          <ul className="text-sm space-y-1">
                            <li>• Student registration requires valid student ID</li>
                            <li>• Fees are non-refundable after June 1, 2026</li>
                            <li>• Group discounts available for 5+ participants</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

{/* Step 4: Payment & Confirmation */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="flex items-center space-x-3 text-xl font-bold mb-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      4
                    </span>
                    <span>Payment & Confirmation</span>
                  </h3>

                  {/* Registration Summary */}
                  <div className="p-6 border-2 border-[#D1D5DB] rounded-lg bg-muted/20">
                    <h4 className="font-semibold mb-4 text-lg">Registration Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span>{formData.title} {formData.firstName} {formData.lastName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Registration Type:</span>
                        <span>{formData.registrationType || 'Not selected'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Attendance Type:</span>
                        <span>{formData.attendanceType || 'Not selected'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Instructions */}
                  <div className="space-y-6">
                    <div className="p-6 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
                      <h4 className="font-semibold mb-4">Payment Instructions</h4>
                      
                      {/* Local Payment */}
                      <div className="mb-6">
                        <h5 className="font-medium mb-3">For Local Attendees (Ethiopian Birr - ETB)</h5>
                        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg space-y-2 text-sm">
                          <div className="grid md:grid-cols-2 gap-2">
                            <div>
                              <span className="text-muted-foreground">Bank Name:</span>
                              <p className="font-semibold">Commercial Bank of Ethiopia (CBE)</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Account Name:</span>
                              <p className="font-semibold">AWS-2026 Conference</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Account Number:</span>
                              <p className="font-semibold">1000123456789</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Branch Name:</span>
                              <p className="font-semibold">Bole Branch, Addis Ababa</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Currency:</span>
                              <p className="font-semibold">ETB (Ethiopian Birr)</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">SWIFT Code:</span>
                              <p className="font-semibold">CBETETAA</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* International Payment */}
                      <div className="mb-6">
                        <h5 className="font-medium mb-3">For International Attendees (USD)</h5>
                        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg space-y-2 text-sm">
                          <div className="grid md:grid-cols-2 gap-2">
                            <div>
                              <span className="text-muted-foreground">Bank Name:</span>
                              <p className="font-semibold">Commercial Bank of Ethiopia (CBE)</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Account Name:</span>
                              <p className="font-semibold">AWS-2026 Conference</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Account Number:</span>
                              <p className="font-semibold">1000123456790</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Branch Name:</span>
                              <p className="font-semibold">Bole Branch, Addis Ababa</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Currency:</span>
                              <p className="font-semibold">USD (US Dollars)</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">SWIFT Code:</span>
                              <p className="font-semibold">CBETETAA</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Important Payment Notes */}
                      <div className="bg-yellow-50 dark:bg-yellow-950/20 p-4 rounded-lg space-y-2 text-sm">
                        <h5 className="font-medium mb-2">Important Payment Notes:</h5>
                        <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                          <li>Include your full name in the payment reference/description</li>
                          <li>Keep your payment receipt - you'll need to upload it below</li>
                          <li>International transfers may take 3-5 business days to process</li>
                          <li>All bank charges are the responsibility of the sender</li>
                          <li>Payment must be received before the registration deadline</li>
                          <li>Contact us at payments@aws-2026.org if you have payment questions</li>
                        </ul>
                      </div>
                    </div>

                    {/* Payment Reference & Upload */}
                    <div className="p-6 border-2 border-[#D1D5DB] rounded-lg bg-muted/20 space-y-4">
                      <h4 className="font-semibold text-lg">Payment Reference & Receipt Upload</h4>
                      
                      <div className="space-y-2">
                        <Label htmlFor="paymentReference" className="text-base font-medium">Payment Reference Number *</Label>
                        <Input
                          id="paymentReference"
                          value={formData.paymentReference}
                          onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                          placeholder="Enter the reference number from your bank transfer"
                          className="h-11 border-[#D1D5DB]"
                        />
                        <p className="text-sm text-muted-foreground mt-1">
                          This is the transaction reference number provided by your bank
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="paymentReceipt" className="text-base font-medium">Upload Payment Receipt *</Label>
                        <div>
                          <Input
                            id="paymentReceipt"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleFileChange}
                            className="cursor-pointer h-11 border-border/50"
                          />
                          <p className="text-sm text-muted-foreground mt-2">
                            Upload a clear image or PDF of your bank payment receipt or statement. 
                            Accepted formats: JPG, PNG, PDF (Max 5MB)
                          </p>
                          {formData.paymentReceipt && (
                            <p className="text-sm text-green-600 dark:text-green-400 mt-2 font-medium">
                              ✓ File selected: {formData.paymentReceipt.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}
              {/* ←←← This closing </div> + </form> must come AFTER all steps */}

              {/* Navigation Buttons - OUTSIDE the steps, directly under <form> */}
              <div className="flex justify-between mt-10 pt-6 border-t border-[#D1D5DB]">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="border-[#D1D5DB] hover:bg-muted/50 hover:border-primary/50 transition-all duration-200"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {currentStep === totalSteps ? (
                  <Button type="submit" size="lg" className="bg-[#0aa7d2] text-primary-foreground hover:bg-[#0aa7d2]/90 focus:ring-2 focus:ring-[#0aa7d2]/20 transition-all duration-200">
                    Submit Registration
                    <CheckCircle2 className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button type="button" onClick={handleNext} size="lg" className="bg-[#0aa7d2] text-white hover:bg-[#0aa7d2]/90 focus:ring-2 focus:ring-[#0aa7d2]/20 transition-all duration-200">
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
