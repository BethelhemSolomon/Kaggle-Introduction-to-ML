import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Linkedin, Mail, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export function SpeakersPage() {
  const speakers = [
    {
      name: 'Prof. Alemayehu Tadesse',
      title: 'Keynote Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Climate Change and Water Security in Africa',
      bio: 'Prof. Tadesse is a leading expert in climate adaptation and water resources management with over 25 years of experience. He has advised multiple African governments on water security strategies and published extensively on climate-water interactions.',
      image: 'https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzYxMTQ0MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/alemayehu-tadesse',
      researchgate: 'https://www.researchgate.net/profile/Alemayehu-Tadesse',
      googlescholar: 'https://scholar.google.com/citations?user=example',
      email: 'alemayehu.tadesse@aau.edu.et',
      status: 'confirmed',
    },
    {
      name: 'Dr. Meseret Bekele',
      title: 'Keynote Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Transboundary Water Cooperation in East Africa',
      bio: 'Dr. Bekele specializes in transboundary water governance and international water law. He has facilitated numerous water treaties across East Africa and serves as an advisor to the Intergovernmental Authority on Development (IGAD).',
      image: 'https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwbWFufGVufDF8fHx8MTc2MTIyODE4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/meseret-bekele',
      researchgate: 'https://www.researchgate.net/profile/Meseret-Bekele',
      googlescholar: 'https://scholar.google.com/citations?user=example2',
      email: 'meseret.bekele@aau.edu.et',
      status: 'confirmed',
    },
    {
      name: 'Prof. Tigist Worku',
      title: 'Keynote Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Water Technology and Innovation for Sustainable Development',
      bio: 'Prof. Worku is a pioneer in water treatment technologies and has developed several low-cost water purification systems deployed across Ethiopia. Her work focuses on making clean water accessible to rural and underserved communities.',
      image: 'https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzYxMTQ0MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/tigist-worku',
      researchgate: 'https://www.researchgate.net/profile/Tigist-Worku',
      googlescholar: 'https://scholar.google.com/citations?user=example3',
      email: 'tigist.worku@aau.edu.et',
      status: 'confirmed',
    },
    {
      name: 'Dr. Abebe Getachew',
      title: 'Plenary Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Water-Energy-Food Nexus in the Nile Basin',
      bio: 'Dr. Getachew is an expert in integrated water resources management with particular focus on the Nile Basin. He has contributed to regional cooperation frameworks and sustainable development policies in East Africa.',
      image: 'https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwbWFufGVufDF8fHx8MTc2MTIyODE4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/abebe-getachew',
      researchgate: 'https://www.researchgate.net/profile/Abebe-Getachew',
      googlescholar: 'https://scholar.google.com/citations?user=example4',
      email: 'abebe.getachew@aau.edu.et',
      status: 'confirmed',
    },
    {
      name: 'Dr. Selamawit Gebre',
      title: 'Plenary Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Gender and Water: Empowering Women in Water Management',
      bio: 'Dr. Gebre focuses on the intersection of gender, water governance, and community development. Her research highlights the critical role of women in water security and advocates for inclusive water management practices.',
      image: 'https://images.unsplash.com/photo-1668752741330-8adc5cef7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzYxMTQ0MDE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/selamawit-gebre',
      researchgate: 'https://www.researchgate.net/profile/Selamawit-Gebre',
      googlescholar: 'https://scholar.google.com/citations?user=example5',
      email: 'selamawit.gebre@aau.edu.et',
      status: 'confirmed',
    },
    {
      name: 'Prof. Yonas Alemayehu',
      title: 'Plenary Speaker',
      affiliation: 'Addis Ababa University, Ethiopia',
      topic: 'Urban Water Security Challenges in African Cities',
      bio: 'Prof. Alemayehu specializes in urban water systems and has worked extensively on improving water infrastructure in rapidly growing African cities. His research informs policy on sustainable urban water management.',
      image: 'https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwcHJvZmVzc2lvbmFsJTIwbWFufGVufDF8fHx8MTc2MTIyODE4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: 'https://www.linkedin.com/in/yonas-alemayehu',
      researchgate: 'https://www.researchgate.net/profile/Yonas-Alemayehu',
      googlescholar: 'https://scholar.google.com/citations?user=example6',
      email: 'yonas.alemayehu@aau.edu.et',
      status: 'to-be-announced',
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="page-title">Conference Speakers</h1>
          <p className="text-lg text-muted-foreground">
            Learn from world-renowned experts, researchers, and practitioners leading the way in water security 
            and sustainable development across Africa
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {speakers.map((speaker, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary h-full flex flex-col group">
              <div className="relative h-72 overflow-hidden bg-muted">
                <ImageWithFallback
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 z-10">
                  <Badge className={
                    speaker.status === 'confirmed' 
                      ? 'bg-green-500 text-white shadow-lg' 
                      : 'bg-yellow-500 text-white shadow-lg'
                  }>
                    {speaker.status === 'confirmed' ? 'Confirmed' : 'To Be Announced'}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="pt-6 pb-6 px-6 flex-1 flex flex-col">
                <div className="mb-4 flex-1">
                  <h3 className="mb-2 text-xl font-bold group-hover:text-primary transition-colors">{speaker.name}</h3>
                  <p className="text-primary mb-2 font-semibold">{speaker.title}</p>
                  <p className="text-base text-muted-foreground mb-4">{speaker.affiliation}</p>

                  <div className="mb-4">
                    <h4 className="text-base font-semibold mb-2">Presentation Topic:</h4>
                    <p className="text-base text-muted-foreground leading-relaxed">{speaker.topic}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-base text-muted-foreground leading-relaxed line-clamp-3">{speaker.bio}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-4 border-t">
                  {speaker.linkedin && speaker.linkedin !== '#' && (
                    <a
                      href={speaker.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted transition-colors group"
                      aria-label={`${speaker.name} LinkedIn`}
                      title="LinkedIn"
                    >
                      <Linkedin className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
                    </a>
                  )}
                  {speaker.researchgate && (
                    <a
                      href={speaker.researchgate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted transition-colors group"
                      aria-label={`${speaker.name} ResearchGate`}
                      title="ResearchGate"
                    >
                      <svg className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.501 0c-1.824 0-3.749.978-4.501 2.103-.752-1.125-2.677-2.103-4.501-2.103-2.466 0-4.499 2.029-4.499 4.5 0 4.961 5.49 10.128 7.739 11.935.38.304.811.455 1.261.455.449 0 .881-.151 1.261-.455 2.249-1.807 7.739-6.974 7.739-11.935 0-2.471-2.033-4.5-4.499-4.5zm-.501 12.198c-1.5 1.203-3.5 2.802-3.5 4.302 0 1.104.896 2 2 2s2-.896 2-2c0-1.5-2-3.099-3.5-4.302zm-1-9.198c-1.103 0-2 .897-2 2 0 .176.023.347.066.51-1.248.89-2.066 2.405-2.066 4.49 0 .176.023.347.066.51-1.248.89-2.066 2.405-2.066 4.49 0 2.757 2.243 5 5 5s5-2.243 5-5c0-2.085-.818-3.6-2.066-4.49.043-.163.066-.334.066-.51 0-1.103-.897-2-2-2z"/>
                      </svg>
                    </a>
                  )}
                  {speaker.googlescholar && (
                    <a
                      href={speaker.googlescholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted transition-colors group"
                      aria-label={`${speaker.name} Google Scholar`}
                      title="Google Scholar"
                    >
                      <svg className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
                      </svg>
                    </a>
                  )}
                  <a
                    href={`mailto:${speaker.email}`}
                    className="p-2 rounded-lg hover:bg-muted transition-colors group"
                    aria-label={`Email ${speaker.name}`}
                    title="Email"
                  >
                    <Mail className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call for Speakers Note */}
        <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
          <CardContent className="pt-8 pb-8">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="mb-4 text-2xl font-bold">More Speakers to be Announced</h3>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                We are continuously adding distinguished speakers to our program. Additional keynote speakers, 
                plenary presenters, and session chairs will be announced in the coming months.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Stay updated by following our website and social media channels for the latest announcements.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
