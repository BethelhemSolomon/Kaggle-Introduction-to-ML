"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Download, Search, FileText } from 'lucide-react';
import { Badge } from './ui/badge';

interface AcceptedPaper {
  id: string;
  title: string;
  author: string;
  acceptedDate: string;
  downloadUrl: string;
  category?: string;
}

export function AcceptedPapersPage() {
  const [papers, setPapers] = useState<AcceptedPaper[]>([]);
  const [filteredPapers, setFilteredPapers] = useState<AcceptedPaper[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Simulate fetching papers from CMS
  // In production, this would fetch from an actual CMS/API
  useEffect(() => {
    // Simulate API call
    const fetchPapers = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data - in production, this would come from CMS
      const mockPapers: AcceptedPaper[] = [
        {
          id: '1',
          title: 'Climate Change Impacts on Water Resources in East Africa: A Regional Analysis',
          author: 'Dr. Amina Hassan, Prof. James Kimani, Dr. Sarah Mwangi',
          acceptedDate: '2026-04-15',
          downloadUrl: '#',
          category: 'Climate Change and Water Security',
        },
        {
          id: '2',
          title: 'Smart Water Management Systems: IoT Applications in Urban Water Distribution',
          author: 'Eng. Mohammed Ahmed, Dr. Fatima Ali',
          acceptedDate: '2026-04-18',
          downloadUrl: '#',
          category: 'Water Infrastructure and Technology',
        },
        {
          id: '3',
          title: 'Transboundary Water Cooperation in the Nile Basin: Challenges and Opportunities',
          author: 'Prof. Daniel Assefa, Dr. Wondimu Tekle',
          acceptedDate: '2026-04-20',
          downloadUrl: '#',
          category: 'Transboundary Water Management',
        },
        {
          id: '4',
          title: 'Gender-Inclusive Water Governance: Women\'s Participation in Water Decision-Making',
          author: 'Dr. Grace Ochieng, Dr. Mercy Kipchoge',
          acceptedDate: '2026-04-22',
          downloadUrl: '#',
          category: 'Water and Gender',
        },
        {
          id: '5',
          title: 'Economic Valuation of Water Resources: A Case Study from West Africa',
          author: 'Prof. Ibrahim Diallo, Dr. Aissatou Sow',
          acceptedDate: '2026-04-25',
          downloadUrl: '#',
          category: 'Water Economics and Finance',
        },
        {
          id: '6',
          title: 'Indigenous Water Management Practices: Lessons from Traditional Communities',
          author: 'Dr. Temesgen Bekele, Prof. Alemayehu Tadesse',
          acceptedDate: '2026-04-28',
          downloadUrl: '#',
          category: 'Indigenous Knowledge and Water',
        },
        {
          id: '7',
          title: 'Water Quality Monitoring in Urban Rivers: A Remote Sensing Approach',
          author: 'Dr. Nkechi Okoro, Eng. Tunde Adebayo',
          acceptedDate: '2026-05-01',
          downloadUrl: '#',
          category: 'Water Quality and Ecosystems',
        },
        {
          id: '8',
          title: 'Water-Food-Energy Nexus in Smallholder Farming Systems',
          author: 'Dr. Joseph Mwangi, Prof. Rose Nyamwamu',
          acceptedDate: '2026-05-03',
          downloadUrl: '#',
          category: 'Water, Food, and Energy Nexus',
        },
      ];
      
      setPapers(mockPapers);
      setFilteredPapers(mockPapers);
      setLoading(false);
    };

    fetchPapers();
  }, []);

  // Filter papers based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPapers(papers);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = papers.filter(
      (paper) =>
        paper.title.toLowerCase().includes(query) ||
        paper.author.toLowerCase().includes(query) ||
        paper.category?.toLowerCase().includes(query)
    );
    setFilteredPapers(filtered);
  }, [searchQuery, papers]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleDownload = (paper: AcceptedPaper) => {
    // In production, this would download the actual file
    // For now, we'll open the URL or show a message
    if (paper.downloadUrl && paper.downloadUrl !== '#') {
      window.open(paper.downloadUrl, '_blank');
    } else {
      // Simulate download - in production, implement actual download logic
      console.log('Downloading:', paper.title);
      // You could show a toast notification here
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading accepted papers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="page-title">Accepted Papers</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Browse through the list of accepted papers for the conference. Download papers to read the full research.
          </p>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
          <CardContent className="pt-6 pb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search by title, author, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base"
              />
            </div>
          </CardContent>
        </Card>

        {/* Papers Table */}
        <Card className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              Accepted Papers ({filteredPapers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredPapers.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {searchQuery ? 'No papers found matching your search.' : 'No accepted papers available yet.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[5%]">#</TableHead>
                      <TableHead className="w-[40%]">Title</TableHead>
                      <TableHead className="w-[30%]">Author(s)</TableHead>
                      <TableHead className="w-[15%]">Accepted Date</TableHead>
                      <TableHead className="w-[10%] text-center">Download</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPapers.map((paper, index) => (
                      <TableRow key={paper.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{paper.title}</p>
                            {paper.category && (
                              <Badge variant="secondary" className="mt-1">
                                {paper.category}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {paper.author}
                        </TableCell>
                        <TableCell>{formatDate(paper.acceptedDate)}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDownload(paper)}
                            className="hover:bg-primary/10"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-8 border-2 border-primary/20 bg-primary/5 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
          <CardContent className="pt-6 pb-6">
            <p className="text-base text-muted-foreground text-center leading-relaxed">
              Papers are accepted on a rolling basis. This list will be updated regularly as more papers are accepted.
              All accepted papers will be available for download after the conference.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

