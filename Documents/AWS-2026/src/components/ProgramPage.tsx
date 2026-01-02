import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar, Clock, MapPin, Bus, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';

export function ProgramPage() {
  const schedule = {
    day1: [
      {
        time: '08:00 - 09:00',
        title: 'Registration & Welcome Coffee',
        type: 'registration',
        location: 'Main Lobby',
      },
      {
        time: '09:00 - 10:00',
        title: 'Opening Ceremony',
        type: 'plenary',
        location: 'Main Hall',
        description: 'Welcome addresses and official opening by dignitaries',
      },
      {
        time: '10:00 - 11:30',
        title: 'Keynote 1: Water Security in the 21st Century',
        type: 'keynote',
        location: 'Main Hall',
        speaker: 'Prof. Jane Doe',
      },
      {
        time: '11:30 - 12:00',
        title: 'Coffee Break & Networking',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '12:00 - 13:30',
        title: 'Plenary Session: Climate Change and Water Resources',
        type: 'plenary',
        location: 'Main Hall',
      },
      {
        time: '13:30 - 14:30',
        title: 'Lunch',
        type: 'break',
        location: 'Dining Hall',
      },
      {
        time: '14:30 - 16:00',
        title: 'Parallel Technical Sessions',
        type: 'technical',
        location: 'Various Rooms',
        sessions: [
          'Water Governance & Policy',
          'Water Infrastructure & Technology',
          'Climate Adaptation Strategies',
        ],
      },
      {
        time: '16:00 - 16:30',
        title: 'Tea Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '16:30 - 18:00',
        title: 'Poster Session & Exhibition',
        type: 'poster',
        location: 'Exhibition Hall',
      },
    ],
    day2: [
      {
        time: '09:00 - 10:30',
        title: 'Keynote 2: Transboundary Water Cooperation',
        type: 'keynote',
        location: 'Main Hall',
        speaker: 'Dr. John Smith',
      },
      {
        time: '10:30 - 11:00',
        title: 'Coffee Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '11:00 - 13:00',
        title: 'Parallel Technical Sessions',
        type: 'technical',
        location: 'Various Rooms',
      },
      {
        time: '13:00 - 14:00',
        title: 'Lunch',
        type: 'break',
        location: 'Dining Hall',
      },
      {
        time: '14:00 - 15:30',
        title: 'Panel Discussion: Water-Energy-Food Nexus',
        type: 'panel',
        location: 'Main Hall',
      },
      {
        time: '15:30 - 16:00',
        title: 'Tea Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '16:00 - 17:30',
        title: 'Parallel Technical Sessions',
        type: 'technical',
        location: 'Various Rooms',
      },
      {
        time: '19:00 - 22:00',
        title: 'Gala Dinner',
        type: 'social',
        location: 'Grand Ballroom',
      },
    ],
    day3: [
      {
        time: '09:00 - 10:30',
        title: 'Keynote 3: Innovation and Technology for Water Security',
        type: 'keynote',
        location: 'Main Hall',
        speaker: 'Prof. Mary Johnson',
      },
      {
        time: '10:30 - 11:00',
        title: 'Coffee Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '11:00 - 13:00',
        title: 'Parallel Technical Sessions',
        type: 'technical',
        location: 'Various Rooms',
      },
      {
        time: '13:00 - 14:00',
        title: 'Lunch',
        type: 'break',
        location: 'Dining Hall',
      },
      {
        time: '14:00 - 15:30',
        title: 'Special Session: Youth and Water Security',
        type: 'special',
        location: 'Main Hall',
      },
      {
        time: '15:30 - 16:00',
        title: 'Tea Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '16:00 - 17:30',
        title: 'Working Groups: Regional Action Plans',
        type: 'workshop',
        location: 'Various Rooms',
      },
    ],
    day4: [
      {
        time: '09:00 - 10:30',
        title: 'Synthesis Session: Key Messages and Recommendations',
        type: 'plenary',
        location: 'Main Hall',
      },
      {
        time: '10:30 - 11:00',
        title: 'Coffee Break',
        type: 'break',
        location: 'Exhibition Area',
      },
      {
        time: '11:00 - 12:30',
        title: 'Closing Plenary: The Way Forward',
        type: 'plenary',
        location: 'Main Hall',
      },
      {
        time: '12:30 - 13:00',
        title: 'Closing Ceremony & Awards',
        type: 'ceremony',
        location: 'Main Hall',
      },
      {
        time: '13:00 - 14:00',
        title: 'Farewell Lunch',
        type: 'break',
        location: 'Dining Hall',
      },
    ],
  };

  const keyDates = [
    {
      date: 'January 15, 2026',
      event: 'Call for Abstracts Opens',
      status: 'completed',
    },
    {
      date: 'March 15, 2026',
      event: 'Abstract Submission Deadline',
      status: 'upcoming',
    },
    {
      date: 'April 15, 2026',
      event: 'Notification of Abstract Acceptance',
      status: 'upcoming',
    },
    {
      date: 'April 30, 2026',
      event: 'Early Bird Registration Deadline',
      status: 'upcoming',
    },
    {
      date: 'May 30, 2026',
      event: 'Full Paper Submission (Optional)',
      status: 'upcoming',
    },
    {
      date: 'June 15, 2026',
      event: 'Final Registration Deadline',
      status: 'upcoming',
    },
    {
      date: 'July 20-23, 2026',
      event: 'Conference Dates',
      status: 'upcoming',
    },
    {
      date: 'July 24, 2026',
      event: 'Post-Conference Excursion',
      status: 'upcoming',
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'keynote':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'plenary':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'technical':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'break':
        return 'bg-muted text-muted-foreground border-muted';
      case 'social':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-muted text-foreground border-border';
    }
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="mb-6 text-4xl font-bold gradient-text">Conference Program</h1>
          <p className="text-xl text-muted-foreground">
            Four days of engaging sessions, networking opportunities, and knowledge exchange
          </p>
        </div>

{/* Tabs for different views */}
<Tabs defaultValue="keydates" className="mb-16">
  <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto bg-blue-50 rounded-lg overflow-hidden">
        <TabsTrigger
      value="keydates"
      className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                 data-[state=active]:bg-[#0aa7d2] data-[state=active]:text-white
                 hover:bg-blue-100 hover:text-blue-800"
    >
      <Calendar className="h-4 w-4" />
      <span>Key Dates</span>
    </TabsTrigger>
    <TabsTrigger
      value="schedule"
      className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                 data-[state=active]:bg-[#0aa7d2] data-[state=active]:text-white
                 hover:bg-blue-100 hover:text-blue-800"
    >
      <Calendar className="h-4 w-4" />
      <span>Conference Schedule</span>
    </TabsTrigger>
    <TabsTrigger
      value="excursion"
      className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                 data-[state=active]:bg-[#0aa7d2] data-[state=active]:text-white
                 hover:bg-blue-100 hover:text-blue-800"
    >
      <Bus className="h-4 w-4" />
      <span>Excursion</span>
    </TabsTrigger>
  </TabsList>


   {/* Important Dates */}
<TabsContent value="keydates" className="mt-8">
  <Card>
    <CardHeader>
      <CardTitle>Key Dates Timeline</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-6">
        {keyDates.map((item, index) => (
          <div key={index} className="flex items-start space-x-4">
            {/* Icon Circle */}
            <div className="flex-shrink-0">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  item.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                <Calendar className="h-6 w-6" />
              </div>
            </div>

            {/* Event Info */}
            <div className="flex-1 pb-6 border-l-2 border-gray-300 pl-6 ml-6">
              <p className="text-gray-600 mb-1">{item.date}</p>
              <h4 className="font-medium text-gray-800">{item.event}</h4>
              {item.status === 'completed' && (
                <Badge
                  variant="secondary"
                  className="mt-2 bg-green-100 text-green-700"
                >
                  Completed
                </Badge>
              )}
            </div>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
</TabsContent>

  {/* Conference Schedule */}
  <TabsContent value="schedule" className="mt-8">
    <Tabs defaultValue="day1">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto mb-6 bg-red-100 rounded-lg overflow-hidden">
        <TabsTrigger
          value="day1"
          className="transition-all duration-200 data-[state=active]:bg-red-500 data-[state=active]:text-white hover:bg-red-200"
        >
          Day 1 - July 20
        </TabsTrigger>
        <TabsTrigger
          value="day2"
          className="transition-all duration-200 data-[state=active]:bg-red-500 data-[state=active]:text-white hover:bg-red-200"
        >
          Day 2 - July 21
        </TabsTrigger>
        <TabsTrigger
          value="day3"
          className="transition-all duration-200 data-[state=active]:bg-red-500 data-[state=active]:text-white hover:bg-red-200"
        >
          Day 3 - July 22
        </TabsTrigger>
        <TabsTrigger
          value="day4"
          className="transition-all duration-200 data-[state=active]:bg-red-500 data-[state=active]:text-white hover:bg-red-200"
        >
          Day 4 - July 23
        </TabsTrigger>
      </TabsList>

      {Object.entries(schedule).map(([day, sessions]) => (
        <TabsContent key={day} value={day}>
          <div className="space-y-4">
            {sessions.map((session, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow bg-[#0aa7d21a]">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{session.time}</span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-medium mb-2">{session.title}</h4>
                          {session.description && (
                            <p className="text-muted-foreground mb-2">{session.description}</p>
                          )}
                          {session.speaker && (
                            <p className="text-muted-foreground text-sm">Speaker: {session.speaker}</p>
                          )}
                          {session.sessions && (
                            <ul className="mt-2 space-y-1">
                              {session.sessions.map((s, i) => (
                                <li
                                  key={i}
                                  className="flex items-start space-x-2 text-muted-foreground text-sm"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <Badge variant="outline" className={getTypeColor(session.type)}>
                          {session.type.charAt(0).toUpperCase() + session.type.slice(1)}
                        </Badge>
                      </div>

                      <div className="flex items-center space-x-2 text-muted-foreground text-sm mt-4">
                        <MapPin className="h-4 w-4" />
                        <span>{session.location}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  </TabsContent>


  {/* Post-Conference Excursion */}
  <TabsContent value="excursion" className="mt-8">
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Bus className="h-6 w-6 text-primary" />
          <span>Post-Conference Excursion</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Wenchi Resort Day Trip</h3>
          <p className="text-muted-foreground mb-4">
            Explore the scenic Wenchi Resort, enjoy its hot springs, waterfalls, and the beautiful crater lake.
            This excursion offers a perfect blend of relaxation and sightseeing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-3">Excursion Details</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                <span>
                  <strong>Date:</strong> July 24, 2026
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                <span>
                  <strong>Time:</strong> 07:00 - 18:00
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                <span>
                  <strong>Pickup:</strong> Conference Venue
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3">What's Included</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Comfortable air-conditioned transport</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Professional guide</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Resort entrance fees and activities</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Lunch and refreshments</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Scenic boat ride on the crater lake</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-muted/50 p-6 rounded-lg border">
          <h4 className="font-medium mb-3">Registration</h4>
          <p className="text-muted-foreground mb-4">
            The excursion is optional and available at an additional cost of $50 per person. Early registration recommended.
          </p>
          <p className="text-muted-foreground">
            <strong>Note:</strong> Please indicate your interest during conference registration or contact the secretariat at{' '}
            <a href="mailto:excursion@aws-2026.org" className="text-primary underline">
              excursion@aws-2026.org
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  </TabsContent>
</Tabs>


        {/* Program Download Section */}
        <Card className="mt-16 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="pt-8">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4 ">Download Full Program</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get the complete conference program with detailed session descriptions, speaker information, and venue
                maps
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-[#0aa7d2] text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Download PDF Program
                </button>
                <button className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium">
                  Add to Calendar
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}