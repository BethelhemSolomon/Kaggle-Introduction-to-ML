import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Users, Award, Shield, Target, FileText, DollarSign, Globe, ClipboardList, Mic, Star, Calendar, BookOpen } from 'lucide-react';

export function CommitteesPage() {
  const nationalCommittee = [
  { name: 'Dr. Bikila Warkineh', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Prof. Feleke Zewge', title: '', affiliation: 'ACEWM, CNCS, AAU' },
  { name: 'Dr. Dessie Nedaw', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Prof. Tenalem Ayenew', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Prof. Abebe Getahun', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Dr. Adey Feleke', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Dr. Andualem Mekonnen', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Dr. Girum Ayalneh', title: '', affiliation: 'CNC, AAU' },
  { name: 'Dr. Tadesse Alemu', title: '', affiliation: 'CNCS, AAU' },
  { name: 'Dr. Birhanu Yitayew', title: '', affiliation: 'ACEWM, CNCS, AAU' },
  { name: 'Prof. Nigus Gabbiye', title: '', affiliation: 'Bahir Dar Institute of Technology, Bahir Dar University' },
  { name: 'Dr. Getachew Tegegne', title: '', affiliation: 'Addis Ababa Science and Technology University' },
  { name: 'Dr. Fasikaw Atanaw', title: '', affiliation: 'Bahir Dar Institute of Technology, Bahir Dar University' },
  { name: 'Dr. Shimelis Kebede', title: '', affiliation: 'CTBE, AAU' },
];


  const scientificCommittee = [
  { name: 'Dr. Alemseged Tamiru', title: '', affiliation: 'International Water Management Institute (IWMI), Ethiopia' },
  { name: 'Dr. Amha Belay', title: '', affiliation: 'Founder and CEO at Algae4All LLC., USA' },
  { name: 'Prof. Assefa Melese', title: '', affiliation: 'Florida International University, USA' },
  { name: 'Dr. Fasil Ejigu', title: '', affiliation: 'The Arctic University of Norway (UiT), Norway' },
  { name: 'Dr. Jane Tanner', title: '', affiliation: 'Rhodes University, South Africa' },
  { name: 'Prof. Michael Templeton', title: '', affiliation: 'Imperial College London, UK' },
  { name: 'Dr. Moez Louati', title: '', affiliation: 'IAHR Africa Division/IHE Delft, The Netherlands' },
  { name: 'Prof. Nancy Love', title: '', affiliation: 'University of Michigan, USA' },
  { name: 'Prof. Seifu Tilahun', title: '', affiliation: 'International Water Management Institute (IWMI), Ghana' },
  { name: 'Dr. Semu Moges', title: '', affiliation: 'University of Connecticut, USA' },
  { name: 'Prof. Yang Hong', title: '', affiliation: 'The University of Oklahoma, USA' },
  { name: 'Prof. Yutaka Sakakibara', title: '', affiliation: 'Waseda University, Japan' },
];


  const steeringCommittee = [
    {name:'', title:'', affiliation:'TBA' , role:""}
   
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="mb-6 text-4xl md:text-5xl font-bold gradient-text">Conference Committees</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AWS-2026 is organized and guided by distinguished leaders, experts, and stakeholders committed to 
            advancing water security across Africa
          </p>
        </div>

        {/* Committees Tabs */}
        <Tabs defaultValue="steering" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto bg-blue-50 rounded-lg overflow-hidden">
              <TabsTrigger
                value="steering"
                className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                          data-[state=active]:bg-[#0aa7d2] data-[state=active]:text-white
                          hover:bg-blue-100 hover:text-blue-800"
              >
                <Shield className="h-4 w-4" />
                <span>High-Level Steering Committee</span>
              </TabsTrigger>
              <TabsTrigger
                value="national"
                className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                          data-[state=active]:bg-[#0aa7d2] data-[state=active]:text-white
                          hover:bg-blue-100 hover:text-blue-800"
              >
                <Users className="h-4 w-4" />
                <span>National Organizing Committee</span>
              </TabsTrigger>
              <TabsTrigger
                value="scientific"
                className="flex items-center justify-center space-x-2 py-3 transition-all duration-200
                          data-[state=active]:bg-[#0aa7d2] data-[state=active]:!text-white
                          hover:bg-blue-100 hover:text-blue-800"
              >
                <Award className="h-4 w-4" />
                <span>International Scientific Committee</span>
              </TabsTrigger>
            </TabsList>
          


          {/* High-Level Steering Committee */}
          <TabsContent value="steering" className="mt-8">
  <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
    <CardHeader>
      <CardTitle className="flex items-center space-x-2 text-2xl font-bold">
        <Shield className="h-7 w-7 text-[#0aa7d2]" />
        <span>High-Level Conference Steering Committee</span>
      </CardTitle>
      <p className="text-base text-muted-foreground mt-2 leading-relaxed">
        The Steering Committee provides strategic direction and high-level oversight for the conference, 
        ensuring alignment with national and continental water security priorities.
      </p>
    </CardHeader>
    <CardContent>
      <div className="grid gap-4">
        {steeringCommittee.length > 0 ? (
          steeringCommittee.map((member, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-lg bg-muted/30 hover:bg-primary/5 border-2 border-transparent hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex-1">
                <h4 className="mb-2 text-lg font-bold">{member.name}</h4>
                <p className="text-base text-muted-foreground mb-1">{member.title}</p>
                <p className="text-base text-muted-foreground">{member.affiliation}</p>
              </div>
              {member.role && (
                <div className="mt-2 md:mt-0">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-base">
                    {member.role}
                  </span>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className='text-center text-red-600'>TBA</p>
        )}
      </div>
    </CardContent>
  </Card>
</TabsContent>


          {/* National Organizing Committee */}
          <TabsContent value="national" className="mt-8">
            <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl font-bold">
                  <Users className="h-7 w-7 text-[#0aa7d2]" />
                  <span>National Organizing Committee</span>
                </CardTitle>
                <p className="text-base text-muted-foreground mt-2 leading-relaxed">
                  The National Organizing Committee oversees the logistical planning and execution of the conference, 
                  ensuring a world-class experience for all participants.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {nationalCommittee.map((member, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-lg bg-muted/30 hover:bg-primary/5 border-2 border-transparent hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                    >
                      <h4 className="mb-2 text-lg font-bold">{member.name}</h4>
                      <p className="text-primary mb-2 font-semibold text-base">{member.title}</p>
                      <p className="text-base text-muted-foreground">{member.affiliation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* International Scientific Committee */}
          <TabsContent value="scientific" className="mt-8">
            <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl font-bold">
                  <Award className="h-7 w-7 text-[#0aa7d2]" />
                  <span>International Scientific Committee</span>
                </CardTitle>
                <p className="text-base text-muted-foreground mt-2 leading-relaxed">
                  The International Scientific Committee ensures the academic quality and rigor of the conference 
                  program, including abstract review, session organization, and publication oversight.
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {scientificCommittee.map((member, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-lg bg-muted/30 hover:bg-secondary/5 border-2 border-transparent hover:border-secondary/40 hover:shadow-lg transition-all duration-300"
                    >
                      <h4 className="mb-2 text-lg font-bold">{member.name}</h4>
                      <p className="text-secondary mb-2 font-semibold text-base">{member.title}</p>
                      <p className="text-base text-muted-foreground">{member.affiliation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Responsibilities Section */}
<div className="mt-16 grid md:grid-cols-2 gap-8">
  {/* Steering Committee */}
  <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:scale-105">
    <CardHeader>
      <CardTitle className="flex items-center space-x-2 text-xl font-bold">
        <Shield className="h-6 w-6 text-[#0aa7d2]" />
        <span>Steering Committee Role</span>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3 text-base text-muted-foreground">
        <li className="flex items-start space-x-2">
          <Target className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Provide high-level strategic guidance and oversight for the conference</span>
        </li>
        <li className="flex items-start space-x-2">
          <Users className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Lend credibility and prestige to the event, aiding in participant attraction</span>
        </li>
        <li className="flex items-start space-x-2">
          <Globe className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Facilitate connections with key networks, donors, and partner institutions</span>
        </li>
        <li className="flex items-start space-x-2">
          <DollarSign className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Assist in mobilizing resources and political support</span>
        </li>
        <li className="flex items-start space-x-2">
          <FileText className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Help shape the key conference messages and outcomes for maximum impact</span>
        </li>
      </ul>
    </CardContent>
  </Card>

  {/* International Scientific Committee (ISC) */}
  <Card className="border-2 hover:border-secondary/40 hover:shadow-xl transition-all duration-300 hover:scale-105">
    <CardHeader>
      <CardTitle className="flex items-center space-x-2 text-xl font-bold">
        <Award className="h-6 w-6 text-[#0aa7d2]" />
        <span>Scientific Committee Role</span>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="mb-4 text-base text-muted-foreground">
        The International Scientific Committee (ISC) ensures the scientific integrity, quality, and global relevance of AWS-2026. Its primary role is to provide expert academic and technical oversight across all phases of the conference.
      </p>
      <ul className="space-y-3 text-base text-muted-foreground">
        <li className="flex items-start space-x-2">
          <FileText className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Scientific Direction and Thematic Oversight</span>
        </li>
        <li className="flex items-start space-x-2">
          <ClipboardList className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Abstract Review and Selection</span>
        </li>
        <li className="flex items-start space-x-2">
          <Users className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Promotion of the Conference and Call for Abstracts</span>
        </li>
        <li className="flex items-start space-x-2">
          <Star className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Identification of Key Contributors</span>
        </li>
        <li className="flex items-start space-x-2">
          <Mic className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Plenary and Keynote Speakers Recommendations</span>
        </li>
        <li className="flex items-start space-x-2">
          <DollarSign className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Support in resource mobilization</span>
        </li>
        <li className="flex items-start space-x-2">
          <BookOpen className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Support for Post-Conference Publications</span>
        </li>
        <li className="flex items-start space-x-2">
          <Award className="h-4 w-4 text-[#0aa7d2] mt-0.5 flex-shrink-0" />
          <span>Strategic Advice and Conference Impact</span>
        </li>
      </ul>
    </CardContent>
  </Card>
</div>

      </div>
    </div>
  );
}
