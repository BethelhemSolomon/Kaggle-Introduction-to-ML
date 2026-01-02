import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Phone, Mail, Bus, Plane, Hotel, Accessibility, Navigation, Building2, CreditCard, ShoppingBag, AlertCircle, DollarSign, Smartphone, Info, CheckCircle2, Clock, Calendar, Globe, Users, Award, FileText, BookOpen, Target, Droplets } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function VenueTravelPage() {
  // Conference Venue
  const venue = {
    name: 'African Union Conference Center and Office Complex',
    address: 'Roosevelt St, Addis Ababa, Ethiopia',
    website: 'https://au.int',
    phone: '+251 11 551 7700',
    capacity: '2,500+',
    facilities: [
      'State-of-the-art conference halls with modern AV equipment',
      'Simultaneous interpretation in 6 UN languages',
      'Spacious exhibition and networking areas',
      'Business center with printing and secretarial services',
      'Free high-speed WiFi throughout the complex',
      'Full accessibility for people with disabilities',
      'Multiple dining options and coffee shops',
      'On-site security and first aid services'
    ]
  };

  // Recommended Hotels
  const hotels = [
    {
      name: 'Sheraton Addis',
      distance: '0.5 km from venue',
      priceRange: '$$$$',
      contact: '+251 11 517 1717',
      address: 'Taitu St, Addis Ababa 6001',
      amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'Free Shuttle', 'Free WiFi', 'Business Center']
    },
    {
      name: 'Hilton Addis Ababa',
      distance: '1.2 km from venue',
      priceRange: '$$$',
      contact: '+251 11 518 4000',
      address: 'Menelik II Ave, Addis Ababa 1164',
      amenities: ['Pool', 'Spa', 'Business Center', 'Multiple Dining Options', 'Free WiFi']
    },
    {
      name: 'Radisson Blu Hotel, Addis Ababa',
      distance: '1.5 km from venue',
      priceRange: '$$$',
      contact: '+251 11 552 1818',
      address: 'Kazanchis, Kirkos Subcity, Addis Ababa',
      amenities: ['Fitness Center', 'Spa', 'Restaurant', 'Free WiFi', 'Business Center']
    },
    {
      name: 'Elilly International Hotel',
      distance: '3 km from venue',
      priceRange: '$$$',
      contact: '+251 11 554 5454',
      address: 'Africa Ave, Addis Ababa',
      amenities: ['Spa', 'Fitness Center', 'Restaurants', 'Free Shuttle', 'Free WiFi']
    },
    {
      name: 'Jupiter International Hotel Bole',
      distance: '4 km from venue',
      priceRange: '$$',
      contact: '+251 11 661 6969',
      address: 'Bole Road, Addis Ababa',
      amenities: ['Restaurant', 'Bar', 'Free WiFi', 'Airport Shuttle', 'Business Center']
    },
    {
      name: 'Capital Hotel and Spa',
      distance: '2 km from venue',
      priceRange: '$$$',
      contact: '+251 11 896 3636',
      address: 'Cameroon St, Addis Ababa',
      amenities: ['Spa', 'Restaurant', 'Free WiFi', 'Rooftop Bar', 'Airport Shuttle']
    }
  ];

  // Airport Information
  const airports = [
    {
      name: 'Bole International Airport (ADD)',
      distance: '5 km from city center',
      transportOptions: ['Taxi', 'Ride-hailing (Ride, Feres, ZayRide)', 'Hotel Shuttle', 'Airport Bus'],
      estimatedTime: '15-30 minutes to venue',
      contact: '+251 11 665 2222',
      website: 'https://addisairport.com',
      notes: 'The main international gateway to Ethiopia and one of Africa\'s busiest airports. Visa on arrival is available for most nationalities.'
    }
  ];

  // Transportation
  const transportation = {
    taxis: [
      { name: 'Ride', phone: '+251 92 000 0000', app: true, description: 'Popular ride-hailing app in Ethiopia' },
      { name: 'Feres', phone: '+251 93 000 0000', app: true, description: 'Local ride-hailing service' },
      { name: 'ZayRide', phone: '+251 94 000 0000', app: true, description: 'Another local ride-hailing option' },
      { name: 'Blue Taxi', phone: '011 111 1111', app: false, description: 'Official blue taxis (negotiate fare in advance)' },
      { name: 'Hotel Taxis', phone: 'Varies by hotel', app: false, description: 'Available at all major hotels' }
    ],
    publicTransport: [
      { 
        type: 'Light Rail', 
        lines: ['Red Line', 'Blue Line'], 
        hours: '6:00 AM - 10:00 PM', 
        fare: '6-10 ETB',
        notes: 'Connects major parts of the city including the airport and city center'
      },
      { 
        type: 'City Bus', 
        lines: ['Multiple'], 
        hours: '5:30 AM - 9:00 PM', 
        fare: '2-5 ETB',
        notes: 'Extensive network but can be crowded during peak hours'
      },
      {
        type: 'Airport Bus',
        lines: ['Airport to City Center'],
        hours: '6:00 AM - 10:00 PM',
        fare: '25 ETB',
        notes: 'Air-conditioned buses from Bole Airport to major points in the city'
      }
    ],
    carRental: [
      {
        name: 'Avis',
        phone: '+251 11 515 1888',
        website: 'www.avis.com.et',
        notes: 'Available at the airport and major hotels'
      },
      {
        name: 'Europcar',
        phone: '+251 11 552 1745',
        website: 'www.europcar.com.et',
        notes: 'International car rental with various vehicle options'
      }
    ]
  };

  // Important Contacts
  const emergencyContacts = [
    { name: 'Police', number: '911' },
    { name: 'Ambulance', number: '907' },
    { name: 'Fire', number: '939' },
    { name: 'Tourist Police', number: '+251 11 551 4398' },
    { name: 'Tourist Information', number: '+251 11 517 4701' },
    { name: 'Ministry of Foreign Affairs', number: '+251 11 551 1101' },
    { name: 'US Embassy', number: '+251 11 130 6000' },
    { name: 'UK Embassy', number: '+251 11 617 0100' },
    { name: 'Canadian Embassy', number: '+251 11 317 0000' },
    { name: 'Australian Embassy', number: '+251 11 552 2784' },
    { name: 'South African Embassy', number: '+251 11 662 4522' },
    { name: 'Indian Embassy', number: '+251 11 518 0505' },
    { name: 'Chinese Embassy', number: '+251 11 551 1966' }
  ];

  // Hospitals Near Venue
  const hospitals = [
    {
      name: 'Black Lion Specialized Hospital',
      distance: '3 km from venue',
      address: 'Mickey Leland St, Addis Ababa',
      phone: '+251 11 553 4234',
      emergency: true,
      specializations: ['General', 'Cardiology', 'Neurology', 'Trauma']
    },
    {
      name: 'St. Gabriel General Hospital',
      distance: '4 km from venue',
      address: 'Bole Road, Addis Ababa',
      phone: '+251 11 618 1111',
      emergency: true,
      specializations: ['General', 'Pediatrics', 'Maternity', 'Surgery']
    },
    {
      name: 'Korean Hospital',
      distance: '6 km from venue',
      address: 'Bole Road, Addis Ababa',
      phone: '+251 11 661 1122',
      emergency: true,
      specializations: ['General', 'Dental', 'Eye Care', 'Laboratory']
    },
    {
      name: 'Yekatit 12 Hospital Medical College',
      distance: '5 km from venue',
      address: 'Mekanisa, Addis Ababa',
      phone: '+251 11 554 6464',
      emergency: true,
      specializations: ['General', 'Surgery', 'Pediatrics', 'Gynecology']
    },
    {
      name: 'Hayat Medical Center',
      distance: '7 km from venue',
      address: 'Bole Sub-City, Addis Ababa',
      phone: '+251 11 662 3636',
      emergency: true,
      specializations: ['General', 'Cardiology', 'Internal Medicine', 'Radiology']
    }
  ];

  // Banks & ATMs
  const banks = [
    { 
      name: 'Commercial Bank of Ethiopia', 
      distance: '1 km from venue', 
      hasATM: true, 
      currencyExchange: true,
      address: 'Africa Avenue, Addis Ababa',
      hours: '8:30 AM - 4:00 PM (Mon-Fri), 8:30 AM - 12:00 PM (Sat)',
      notes: 'Main branch with currency exchange and 24/7 ATM access. Accepts major credit cards.'
    },
    { 
      name: 'Dashen Bank', 
      distance: '1.2 km from venue', 
      hasATM: true, 
      currencyExchange: true,
      address: 'Bole Road, Addis Ababa',
      hours: '8:30 AM - 4:00 PM (Mon-Fri), 8:30 AM - 12:00 PM (Sat)',
      notes: 'Reliable for international transactions and currency exchange.'
    },
    { 
      name: 'Awash Bank', 
      distance: '1.5 km from venue', 
      hasATM: true, 
      currencyExchange: true,
      address: 'Bole Road, Addis Ababa',
      hours: '8:30 AM - 4:00 PM (Mon-Fri), 8:30 AM - 12:00 PM (Sat)',
      notes: 'Good for international money transfers and currency exchange.'
    },
    { 
      name: 'Bank of Abyssinia', 
      distance: '2 km from venue', 
      hasATM: true, 
      currencyExchange: true,
      address: 'Bole Road, Addis Ababa',
      hours: '8:30 AM - 4:00 PM (Mon-Fri), 8:30 AM - 12:00 PM (Sat)',
      notes: 'Offers good exchange rates for major currencies.'
    },
    { 
      name: 'National Bank of Ethiopia', 
      distance: '3 km from venue', 
      hasATM: true, 
      currencyExchange: true,
      address: 'Yohannes Road, Addis Ababa',
      hours: '8:30 AM - 4:00 PM (Mon-Fri)',
      notes: 'Central bank with official exchange rates.'
    }
  ];

  // SIM Cards & Mobile Data
  const mobileProviders = [
    {
      name: 'Ethio Telecom',
      whereToBuy: 'Airport kiosk, official stores, authorized resellers',
      dataPlans: 'Daily, weekly, monthly packages available (1GB ~ 100 ETB, 5GB ~ 400 ETB)',
      note: 'Requires passport copy for registration. Best coverage nationwide.',
      activation: 'Immediate activation at point of purchase',
      coverage: 'Excellent nationwide coverage, including rural areas'
    },
    {
      name: 'Safaricom Ethiopia',
      whereToBuy: 'Airport kiosk, official stores, authorized resellers',
      dataPlans: 'Affordable data packages (1GB ~ 90 ETB, 5GB ~ 350 ETB)',
      note: 'Newer network with good coverage in major cities',
      activation: 'Immediate activation at point of purchase',
      coverage: 'Good coverage in urban areas, expanding to rural regions'
    },
    {
      name: 'MTN Ethiopia',
      whereToBuy: 'Official stores, authorized resellers',
      dataPlans: 'Competitive data packages (1GB ~ 95 ETB, 5GB ~ 380 ETB)',
      note: 'Growing network with good 4G coverage',
      activation: 'Immediate activation at point of purchase',
      coverage: 'Good coverage in major cities and towns'
    }
  ];

  // Shopping & Traditional Stores
  const shopping = [
    {
      name: 'Mercato',
      type: 'Traditional Market',
      description: 'The largest open-air market in Africa, offering everything from traditional crafts, spices, textiles, and local goods to electronics and household items. A vibrant and bustling experience of local commerce.',
      hours: '8:00 AM - 8:00 PM (Mon-Sat)',
      distance: '4 km from venue',
      payment: 'Cash only (ETB), negotiate prices',
      tips: 'Visit with a local guide, be prepared for crowds, and keep valuables secure.'
    },
    {
      name: 'Shola Market',
      type: 'Local Market',
      description: 'Popular local market known for fresh produce, spices, grains, and traditional Ethiopian ingredients. Great place to experience local food culture.',
      hours: '6:00 AM - 7:00 PM (Daily)',
      distance: '3 km from venue',
      payment: 'Cash (ETB)',
      tips: 'Best visited in the morning for fresh produce.'
    },
    {
      name: 'Bole Road Shopping District',
      type: 'Modern Shopping',
      description: 'Upscale shopping area featuring modern malls, international brands, boutiques, restaurants, and cafes. Includes Edna Mall, Dembel City Center, and other shopping complexes.',
      hours: '9:00 AM - 9:00 PM (Daily)',
      distance: '3.5 km from venue',
      payment: 'Credit cards accepted at major stores, cash at smaller shops',
      tips: 'Fixed prices in malls, some negotiation possible in smaller shops.'
    },
    {
      name: 'Shero Meda',
      type: 'Traditional Crafts',
      description: 'The best place for traditional Ethiopian clothing, handwoven textiles, scarves, and souvenirs. Known for quality cotton and traditional designs.',
      hours: '8:00 AM - 7:00 PM (Mon-Sat)',
      distance: '5 km from venue',
      payment: 'Cash (ETB), some vendors accept mobile payments',
      tips: 'Bargaining is expected, start at 50% of asking price.'
    },
    {
      name: 'Tomoca Coffee',
      type: 'Coffee Shop & Roastery',
      description: 'One of the oldest and most famous coffee roasters in Ethiopia, offering premium Ethiopian coffee beans and brews. Great for coffee souvenirs.',
      hours: '7:00 AM - 9:00 PM (Daily)',
      distance: '2.5 km from venue',
      payment: 'Cash and cards accepted',
      tips: 'Try their traditional coffee ceremony and buy freshly roasted beans.'
    },
    {
      name: 'Zoma Museum',
      type: 'Cultural Center & Gift Shop',
      description: 'Beautiful eco-friendly museum with a gift shop selling high-quality Ethiopian crafts, artwork, and design items. Supports local artisans.',
      hours: '10:00 AM - 6:00 PM (Closed Mondays)',
      distance: '6 km from venue',
      payment: 'Cash and cards accepted',
      tips: 'Fixed prices, quality items, great for unique gifts.'
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="page-title">Venue & Travel</h1>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about getting to and staying in Addis Ababa for AWS-2026
          </p>
        </div>

{/* Main Venue Information */}
<section className="mb-16">
<Card className="overflow-hidden">
<div className="grid md:grid-cols-2">
<div className="p-8">
<div className="flex items-center space-x-3 mb-6">
<div className="p-3 rounded-lg bg-primary/10">
<MapPin className="h-6 w-6 text-primary" />
</div>
<h2>Conference Venue</h2>
</div>

<div className="space-y-4">
<div>
<h3 className="mb-2">African Union Conference Center and Office Complex</h3>
<p className="text-muted-foreground">
Roosevelt Street, Old Airport Area<br />
P.O. Box 3243<br />
Addis Ababa, Ethiopia
</p>
</div>

<div className="space-y-2">
<div className="flex items-center space-x-2 text-muted-foreground">
<Phone className="h-4 w-4 text-primary" />
<span>+251 11 551 7700</span>
</div>
<div className="flex items-center space-x-2 text-muted-foreground">
<Mail className="h-4 w-4 text-primary" />
<span>conference@africa-union.org</span>
</div>
<div className="flex items-center space-x-2 text-muted-foreground">
<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
</svg>
<span>+251 11 551 7700 (24/7 Emergency)</span>
</div>
</div>

<div className="pt-4">
<h4 className="mb-2">About the Venue</h4>
<p className="text-muted-foreground">
The African Union Conference Center is a state-of-the-art facility that serves as the headquarters 
of the African Union. The complex features modern conference halls, exhibition spaces, and 
simultaneous interpretation in multiple languages. The venue offers excellent accessibility, 
security, and all necessary amenities for international conferences.
</p>
</div>

<div className="flex flex-col sm:flex-row gap-3 pt-4">
<button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2">
<Navigation className="h-4 w-4" />
<span>Get Directions</span>
</button>
<button className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
View Virtual Tour
</button>
</div>
</div>
</div>

<div className="h-[500px] bg-muted">
<iframe
src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.3779776073146!2d38.7801!3d9.0122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDAnNDMuOSJOIDM4wrA0Nic0OC40IkU!5e0!3m2!1sen!2set!4v1234567890"
width="100%"
height="100%"
style={{ border: 0 }}
allowFullScreen
loading="lazy"
referrerPolicy="no-referrer-when-downgrade"
title="AU Conference Center Location Map"
></iframe>
</div>
</div>
</Card>
</section>
{/* Travel Information Tabs */}
<Tabs defaultValue="transport" className="mb-16">
  <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2">
    {["transport", "accommodation", "international", "local", "accessibility"].map((tab, idx) => {
      const icons = [Bus, Hotel, Plane, Info, Accessibility];
      const labels = ["Transport", "Accommodation", "International", "Local Info", "Accessibility"];
      const Icon = icons[idx];

      return (
        <TabsTrigger
          key={tab}
          value={tab}
          className={`
            flex items-center justify-center space-x-2 py-3
            bg-[#0aa7d2]/20
            text-[#0aa7d2]
            rounded-lg
            transition-colors duration-200
            hover:bg-[#0aa7d2]
            hover:text-white
            data-[state=active]:bg-[#0aa7d2]
            data-[state=active]:text-white
          `}
        >
          <Icon className="h-4 w-4" />
          <span>{labels[idx]}</span>
        </TabsTrigger>
      );
    })}
  </TabsList>

  {/* Transport */}
<TabsContent value="transport" className="mt-8">
  <div className="space-y-6">

    {/* Getting to the Venue */}
    <Card>
      <CardHeader>
        <CardTitle>Getting to the Venue</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">

        {/* From Airports */}
        <div>
          <h4 className="mb-3 flex items-center space-x-2">
            <Plane className="h-5 w-5 text-primary" />
            <span>From Airports</span>
          </h4>
          <div className="space-y-4">
            {airports.map((airport, index) => (
              <div key={index} className="p-4 bg-muted/50 rounded-lg">
                <h4 className="mb-2">{airport.name}</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div>
                    <p><strong>Distance:</strong> {airport.distance}</p>
                    <p><strong>Estimated Time:</strong> {airport.estimatedTime}</p>
                  </div>
                  <div>
                    <p><strong>Transport Options:</strong></p>
                    <p>{airport.transportOptions.join(', ')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Public Transport */}
        <div>
          <h4 className="mb-3 flex items-center space-x-2">
            <Bus className="h-5 w-5 text-primary" />
            <span>Public Transport</span>
          </h4>
          <div className="space-y-2 text-muted-foreground">
            <p>
              <strong>City Buses:</strong> Anbessa City Bus and Sheger Bus services cover major routes. Fares: 2-10 ETB.  
              Light Rail system: 6-10 ETB per ride.
            </p>
            <p>
              <strong>Walking:</strong> The area around the conference venue is pedestrian-friendly during the day. Use pedestrian crossings.
            </p>
          </div>
        </div>

        {/* Taxi & Ride-Hailing Options */}
        <div>
          <h4 className="mb-3 flex items-center space-x-2">
            <Card className="h-5 w-5 text-primary" />
            <span>Taxi & Ride-Hailing</span>
          </h4>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
              <Bus className="h-6 w-6 text-primary mt-1" />
              <div className="text-sm text-muted-foreground">
                <p><strong>Blue Taxis:</strong> Official blue taxis are available throughout the city. Negotiate fare before starting your journey.</p>
                <p><strong>Typical Fares:</strong> Airport to city center: 300-500 ETB, Short trips: 100-200 ETB</p>
                <p><strong>Contact:</strong> +251 911 234 567</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg">
              <Smartphone className="h-6 w-6 text-primary mt-1" />
              <div className="text-sm text-muted-foreground">
                <p><strong>Ride-Hailing Apps:</strong> Popular apps: Ride, Feres, ZayRide</p>
                <p><strong>Contacts / Support:</strong></p>
                <ul className="list-disc pl-5">
                  <li>Ride: +251 911 111 111</li>
                  <li>Feres: +251 911 222 222</li>
                  <li>ZayRide: +251 911 333 333</li>
                </ul>
                <p>Download the apps before arrival and use local data for connection.</p>
              </div>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  </div>
</TabsContent>

  {/* Accommodation */}
  <TabsContent value="accommodation" className="mt-8">
    <Card>
      <CardHeader>
        <CardTitle>Recommended Accommodation</CardTitle>
        <p className="text-muted-foreground mt-2">
          We have negotiated special conference rates at the following hotels. Please mention "AWS-2026" 
          when making your reservation.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          {hotels.map((hotel, index) => (
            <div key={index} className="p-6 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
              <h4 className="mb-2">{hotel.name}</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{hotel.distance}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>{hotel.contact}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary">{hotel.priceRange}</span>
                  <span>Price range</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-6 bg-yellow-50 rounded-lg">
          <h4 className="mb-2">Booking Tips</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: '#0aa7d2' }} />
              <span>Book early to secure the best rates and availability</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Mention "AWS-2026" to access special conference rates</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Consider proximity to the venue for convenience</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>Check if breakfast and Wi-Fi are included</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  </TabsContent>

  {/* International Delegates */}
 <TabsContent value="international" className="mt-8">
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Visa Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Ethiopia offers visa on arrival for most nationalities at Bole International Airport. You can also apply for an e-Visa before your trip for a smoother arrival experience.
          </p>
          <div className="bg-muted/50 p-6 rounded-lg">
            <h4 className="mb-3">How to Apply for e-Visa</h4>
            <ol className="space-y-2 text-muted-foreground">
              {[
                "Visit the official Ethiopia e-Visa portal: https://www.evisa.gov.et",
                "Create an account and complete the application form",
                "Upload a recent passport photo and passport data page scan",
                "Pay the visa fee online (varies by nationality, typically $52-$72)",
                "Receive your e-Visa via email (typically 1-3 business days)",
                "Print your e-Visa to present upon arrival"
              ].map((step, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold mt-0.5">{idx+1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h4 className="mb-3">Visa on Arrival</h4>
            <p className="text-muted-foreground mb-2">
              Citizens of most countries can obtain a visa on arrival at Bole International Airport. The process typically takes 15-30 minutes. Fees range from $50-$70 depending on nationality and visa duration (30 or 90 days).
            </p>
            <p className="text-muted-foreground">
              <strong>Visa-Free Entry:</strong> Citizens of Kenya and Djibouti do not require a visa. Check the latest requirements with the Ethiopian Embassy in your country.
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h4 className="mb-3">Letter of Invitation</h4>
            <p className="text-muted-foreground">
              If you need an official letter of invitation to support your visa application, please contact the conference secretariat at visa@aws-2026.org after completing your registration.
            </p>
          </div>
        </CardContent>
      </Card>
         <Card>
        <CardHeader>
          <CardTitle>Travel Insurance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We strongly recommend that all international participants obtain comprehensive travel insurance covering medical expenses, emergency medical evacuation, trip cancellation, and personal belongings. Ethiopia has good private medical facilities in Addis Ababa, but medical evacuation coverage is highly recommended for serious conditions.
          </p>
        </CardContent>
      </Card>
    </div>
</TabsContent>

  {/* Accessibility */}
 <TabsContent value="accessibility" className="mt-8"> <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <Accessibility className="h-6 w-6 text-primary" /> <span>Accessibility Information</span> </CardTitle> <p className="text-muted-foreground mt-2"> AWS-2026 is committed to ensuring an inclusive and accessible conference experience for all participants. </p> </CardHeader> <CardContent className="space-y-6"> <div> <h4 className="mb-3">Venue Accessibility</h4> <ul className="space-y-2 text-muted-foreground"> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Wheelchair-accessible entrances and elevators throughout the venue</span> </li> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Accessible restrooms on all conference floors</span> </li> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Reserved seating areas for wheelchair users in all session rooms</span> </li> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Accessible parking spaces near the main entrance</span> </li> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Ramps and level access to exhibition and catering areas</span> </li> </ul> </div> <div> <h4 className="mb-3">Assistance Services</h4> <ul className="space-y-2 text-muted-foreground"> <li className="flex items-start space-x-2"> <Users className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Sign language interpretation available upon request</span> </li> <li className="flex items-start space-x-2"> <Accessibility className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Assistive listening devices for hearing-impaired participants</span> </li> <li className="flex items-start space-x-2"> <FileText className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Large print materials available</span> </li> <li className="flex items-start space-x-2"> <Users className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Dedicated assistance desk at the registration area</span> </li> </ul> </div> <div className="bg-muted/50 p-6 rounded-lg"> <h4 className="mb-3">Special Requirements</h4> <p className="text-muted-foreground"> If you have specific accessibility needs or require assistance during the conference, please contact us at accessibility@aws-2026.org at least two weeks before the event. We will work with you to ensure your full participation. </p> </div> </CardContent> </Card> </TabsContent>

  {/* Local Information */}
 <TabsContent value="local" className="mt-8"> <div className="space-y-6"> {/* Nearby Hospitals */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <Building2 className="h-5 w-5 text-primary" /> <span>Nearby Hospitals</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-2 gap-4"> {hospitals.map((hospital, index) => ( <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors"> <div className="flex items-start justify-between mb-2"> <h4 className="font-semibold">{hospital.name}</h4> {hospital.emergency && ( <Badge variant="destructive" className="text-xs">Emergency</Badge> )} </div> <div className="space-y-1 text-sm text-muted-foreground"> <div className="flex items-center space-x-2"> <MapPin className="h-3 w-3" /> <span>{hospital.distance}</span> </div> <p>{hospital.address}</p> <div className="flex items-center space-x-2"> <Phone className="h-3 w-3" /> <span>{hospital.phone}</span> </div> <p className="text-xs mt-2"> <strong>Services:</strong> {hospital.specializations.join(', ')} </p> </div> </div> ))} </div> </CardContent> </Card> {/* Banks & ATMs */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <CreditCard className="h-5 w-5 text-primary" /> <span>Banks & ATMs</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-2 gap-4"> {banks.map((bank, index) => ( <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors"> <h4 className="font-semibold mb-2">{bank.name}</h4> <div className="space-y-1 text-sm text-muted-foreground"> <div className="flex items-center space-x-2"> <MapPin className="h-3 w-3" /> <span>{bank.distance}</span> </div> <p>{bank.address}</p> <p className="text-xs">{bank.hours}</p> <div className="flex gap-2 mt-2"> {bank.hasATM && <Badge variant="secondary" className="text-xs">ATM</Badge>} {bank.currencyExchange && <Badge variant="secondary" className="text-xs">Currency Exchange</Badge>} </div> {bank.notes && ( <p className="text-xs mt-2 italic">{bank.notes}</p> )} </div> </div> ))} </div> </CardContent> </Card> {/* Currency Exchange Information */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <DollarSign className="h-5 w-5 text-primary" /> <span>Currency Exchange</span> </CardTitle> </CardHeader> <CardContent className="space-y-4"> <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg"> <h4 className="font-semibold mb-2">Exchange Information</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Official Currency:</strong> Ethiopian Birr (ETB)</span> </li> <li className="flex items-start space-x-2"> <Clock className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Exchange Rate:</strong> Check current rates at banks or authorized exchange bureaus</span> </li> <li className="flex items-start space-x-2"> <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Where to Exchange:</strong> Banks, authorized exchange bureaus, and major hotels</span> </li> <li className="flex items-start space-x-2"> <Award className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Best Rates:</strong> Usually at banks (Commercial Bank of Ethiopia, Dashen Bank, Awash Bank)</span> </li> <li className="flex items-start space-x-2"> <Globe className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Accepted Currencies:</strong> USD, EUR, GBP are most commonly accepted</span> </li> <li className="flex items-start space-x-2"> <CreditCard className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>Credit Cards:</strong> Major credit cards (Visa, Mastercard) accepted at hotels, restaurants, and larger stores</span> </li> <li className="flex items-start space-x-2"> <Building2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span><strong>ATMs:</strong> Available throughout the city, accept international cards (check with your bank about fees)</span> </li> </ul> </div> <div className="bg-yellow-50 dark:bg-yellow-950/20 p-4 rounded-lg"> <h4 className="font-semibold mb-2">Important Notes</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" /> <span>Always carry some cash (ETB) as many local establishments don't accept cards</span> </li> <li className="flex items-start space-x-2"> <FileText className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" /> <span>Keep exchange receipts for reconverting unused ETB when leaving</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" /> <span>Avoid exchanging money on the street - use authorized locations only</span> </li> <li className="flex items-start space-x-2"> <Info className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" /> <span>Notify your bank before traveling to avoid card blocks</span> </li> </ul> </div> </CardContent> </Card> {/* SIM Card Information */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <Smartphone className="h-5 w-5 text-primary" /> <span>SIM Card & Mobile Data</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-3 gap-4"> {mobileProviders.map((provider, index) => ( <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors"> <h4 className="font-semibold mb-3">{provider.name}</h4> <div className="space-y-2 text-sm text-muted-foreground"> <div> <strong className="text-foreground">Where to Buy:</strong> <p className="mt-1">{provider.whereToBuy}</p> </div> <div> <strong className="text-foreground">Data Plans:</strong> <p className="mt-1">{provider.dataPlans}</p> </div> <div> <strong className="text-foreground">Coverage:</strong> <p className="mt-1">{provider.coverage}</p> </div> <div> <strong className="text-foreground">Requirements:</strong> <p className="mt-1">{provider.note}</p> </div> <p className="text-xs mt-2 italic">{provider.activation}</p> </div> </div> ))} </div> </CardContent> </Card> {/* Traditional Stores & Markets */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <ShoppingBag className="h-5 w-5 text-primary" /> <span>Traditional Stores & Markets</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-2 gap-4"> {shopping.map((store, index) => ( <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors"> <div className="flex items-start justify-between mb-2"> <h4 className="font-semibold">{store.name}</h4> <Badge variant="outline" className="text-xs">{store.type}</Badge> </div> <p className="text-sm text-muted-foreground mb-3">{store.description}</p> <div className="space-y-1 text-sm text-muted-foreground"> <div className="flex items-center space-x-2"> <MapPin className="h-3 w-3" /> <span>{store.distance}</span> </div> <p><strong>Hours:</strong> {store.hours}</p> <p><strong>Payment:</strong> {store.payment}</p> {store.tips && ( <div className="mt-2 p-2 bg-muted/50 rounded text-xs"> <strong>Tips:</strong> {store.tips} </div> )} </div> </div> ))} </div> </CardContent> </Card> {/* Emergency Contacts */} <Card> <CardHeader> <CardTitle className="flex items-center space-x-2"> <AlertCircle className="h-5 w-5 text-primary" /> <span>Emergency Contacts</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"> {emergencyContacts.map((contact, index) => ( <div key={index} className="p-3 border rounded-lg hover:bg-muted/30 transition-colors"> <h4 className="font-semibold text-sm mb-1">{contact.name}</h4> <div className="flex items-center space-x-2 text-sm text-muted-foreground"> <Phone className="h-3 w-3" /> <span>{contact.number}</span> </div> </div> ))} </div> </CardContent> </Card> {/* Good to Know Section */} <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20"> <CardHeader> <CardTitle className="flex items-center space-x-2"> <Info className="h-5 w-5 text-primary" /> <span>Good to Know</span> </CardTitle> </CardHeader> <CardContent> <div className="grid md:grid-cols-2 gap-6"> <div> <h4 className="font-semibold mb-3">Local Customs & Etiquette</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <Users className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Greet with a handshake; close friends may hug or kiss cheeks</span> </li> <li className="flex items-start space-x-2"> <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Remove shoes when entering homes or religious sites</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Use your right hand for eating and greeting (left hand is considered unclean)</span> </li> <li className="flex items-start space-x-2"> <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Dress modestly, especially when visiting churches or mosques</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Photography may be restricted in some areas - always ask permission</span> </li> </ul> </div> <div> <h4 className="font-semibold mb-3">Safety Tips</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Addis Ababa is generally safe, but be cautious at night</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Keep valuables secure and avoid displaying expensive items</span> </li> <li className="flex items-start space-x-2"> <Bus className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Use official taxis or ride-hailing apps</span> </li> <li className="flex items-start space-x-2"> <FileText className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Keep copies of important documents (passport, visa) separate from originals</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Be aware of your surroundings, especially in crowded areas</span> </li> </ul> </div> <div> <h4 className="font-semibold mb-3">Health & Hygiene</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <Droplets className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Drink bottled or filtered water only</span> </li> <li className="flex items-start space-x-2"> <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Wash hands frequently, especially before eating</span> </li> <li className="flex items-start space-x-2"> <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Be cautious with street food - choose busy vendors</span> </li> <li className="flex items-start space-x-2"> <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Consider altitude: Addis Ababa is at 2,400m - stay hydrated</span> </li> <li className="flex items-start space-x-2"> <FileText className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Pack basic medications and first aid supplies</span> </li> </ul> </div> <div> <h4 className="font-semibold mb-3">Communication</h4> <ul className="space-y-2 text-sm text-muted-foreground"> <li className="flex items-start space-x-2"> <Globe className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>English is widely spoken in business and tourist areas</span> </li> <li className="flex items-start space-x-2"> <Users className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Amharic is the official language - learn basic greetings</span> </li> <li className="flex items-start space-x-2"> <Smartphone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Internet connectivity is good in urban areas</span> </li> <li className="flex items-start space-x-2"> <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>WhatsApp is very popular for communication</span> </li> <li className="flex items-start space-x-2"> <Clock className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /> <span>Time zone: EAT (UTC+3) - no daylight saving time</span> </li> </ul> </div> </div> </CardContent> </Card> </div> </TabsContent>
</Tabs>
      </div>
    </div>
  );
}