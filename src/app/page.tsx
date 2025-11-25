'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Download, Zap, Shield, BookOpen, Code2, Users, ChevronRight, Twitter, Github, MessageSquare, Moon, Sun } from 'lucide-react'

// Tweet data with video information
const tweetVideos = [
  {
    id: '1945947692871692667',
    user: 'DecartAI',
    videoUrl: 'https://video.twimg.com/tweet_video/GhGQYqQW4AAR-9a.mp4', // Replace with actual video URL from tweet
    text: 'Introducing MirageLSD: The First Live-Stream Diffusion (LSD) AI Model'
  },
  {
    id: '1946100424605327575',
    user: 'mark_k',
    videoUrl: 'https://video.twimg.com/tweet_video/GhIRZqQW4AAR-9b.mp4', // Replace with actual video URL from tweet
    text: 'This new AI "MirageLSD" transforms live video in real-time'
  },
  {
    id: '1945991748448100680',
    user: 'IgorPogany',
    videoUrl: 'https://video.twimg.com/tweet_video/GhGzYqQW4AAR-9c.mp4', // Replace with actual video URL from tweet
    text: 'I love when I test a new AI technology'
  }
]

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [currentVideo, setCurrentVideo] = useState('')

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark')
      localStorage.theme = 'light'
    } else {
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark'
    }
    setIsDark(!isDark)
  }

  // Randomly select a video on component mount
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * tweetVideos.length)
    setCurrentVideo(tweetVideos[randomIndex].videoUrl)
  }, [])

  return (
    <>
      <Script src="https://platform.twitter.com/widgets.js" strategy="lazyOnload" />
      
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
        {/* Navigation */}
        <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center space-x-2">
                <span className="font-bold text-xl">Mirage LSD</span>
              </Link>
              <div className="flex items-center space-x-6">
                <Link href="/" className="text-sm font-medium text-primary">
                  Home
                </Link>
                <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                  About
                </Link>
                <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
                  Blog
                </Link>
                <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                  Contact
                </Link>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                  aria-label="Toggle theme"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent"></div>
          
          <div className="container mx-auto px-4 py-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Mirage LSD
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                The First Live-Stream Diffusion AI Video Model with <span className="text-primary font-semibold">&lt;40ms</span> Response Time
              </p>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Transform infinite video streams in real-time. Zero latency, infinite generation, no quality degradation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Revolutionary Technology
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <Zap className="h-10 w-10 text-primary mb-4" />
                    <CardTitle>Zero Latency</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      Real-time processing at 24 FPS with &lt;40ms response time. No delays, no buffering, just instant transformation.
                    </CardDescription>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <Shield className="h-10 w-10 text-primary mb-4" />
                    <CardTitle>Infinite Generation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      Using Diffusion Forcing technology, generate infinite video without quality degradation or error accumulation.
                    </CardDescription>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <Code2 className="h-10 w-10 text-primary mb-4" />
                    <CardTitle>Open Research</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      Access technical papers, CUDA kernel documentation, and implementation details. Join our research community.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 px-4 bg-secondary/10">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                How Mirage LSD Works
              </h2>
              <Tabs defaultValue="download" className="max-w-3xl mx-auto">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="download">Download</TabsTrigger>
                  <TabsTrigger value="install">Install</TabsTrigger>
                  <TabsTrigger value="research">Join Research</TabsTrigger>
                </TabsList>
                <TabsContent value="download" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>1. Download Mirage LSD</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">Choose your platform and download the latest version with SHA256 verification.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Windows, macOS, and Linux supported</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Automatic updates via our secure CDN</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>All downloads verified for integrity</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="install" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>2. Install & Configure</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">Simple installation process with automatic GPU detection and optimization.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>NVIDIA GPU with CUDA support recommended</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Automatic Hopper architecture optimization</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>One-click setup for video sources</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="research" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>3. Join the Research Community</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">Contribute to the advancement of real-time AI video generation.</p>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Access technical papers and documentation</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Share your findings and experiments</span>
                        </li>
                        <li className="flex items-start">
                          <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2" />
                          <span>Collaborate with researchers worldwide</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                What People Are Saying
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto testimonials-grid">
                <div className="flex justify-center">
                  <blockquote className="twitter-tweet" data-theme="dark">
                    <p lang="en" dir="ltr">Introducing MirageLSD: The First Live-Stream Diffusion (LSD) AI Model<br/><br/>Input any video stream, from a camera or video chat to a computer screen or game, and transform it into any world you desire, in real-time (&lt;40ms latency).<br/><br/>Here&apos;s how it works (w/ demo you can use!): <a href="https://t.co/1o5GgSpBZ6">pic.twitter.com/1o5GgSpBZ6</a></p>&mdash; Decart (@DecartAI) <a href="https://twitter.com/DecartAI/status/1945947692871692667?ref_src=twsrc%5Etfw">July 17, 2025</a>
                  </blockquote>
                </div>
                
                <div className="flex justify-center">
                  <blockquote className="twitter-tweet" data-theme="dark">
                    <p lang="en" dir="ltr">This new AI &quot;MirageLSD&quot; transforms live video in real-time.<br/><br/>Like video filters on steroids!<br/><br/>What a time to be alive!<br/> <a href="https://t.co/F5wnvM84XH">pic.twitter.com/F5wnvM84XH</a></p>&mdash; Mark Kretschmann (@mark_k) <a href="https://twitter.com/mark_k/status/1946100424605327575?ref_src=twsrc%5Etfw">July 18, 2025</a>
                  </blockquote>
                </div>

                <div className="flex justify-center">
                  <blockquote className="twitter-tweet" data-theme="dark">
                    <p lang="en" dir="ltr">I love when I test a new AI technology that gives me that "okay, this is magic" feeling.<br/><br/>I haven&apos;t had that feeling in a while, but Decart AI just launched MirageLSD and I&apos;m pretty blown away. MirageLSD is a brand new AI model that transforms live video with zero latency.<br/><br/>It&apos;s… <a href="https://t.co/1i2N0zugsk">pic.twitter.com/1i2N0zugsk</a></p>&mdash; Igor Pogany (@IgorPogany) <a href="https://twitter.com/IgorPogany/status/1945991748448100680?ref_src=twsrc%5Etfw">July 17, 2025</a>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Support Us Section */}
        <section className="py-20 px-4 bg-secondary/10">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Support the Project
              </h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <Card className="relative">
                  <CardHeader>
                    <CardTitle>Free</CardTitle>
                    <CardDescription className="text-2xl font-bold">$0</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Access to all downloads</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Community forum access</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Basic documentation</span>
                      </li>
                    </ul>
                    <Button className="w-full mt-6" variant="outline">
                      Get Started
                    </Button>
                  </CardContent>
                </Card>

                <Card className="relative border-primary">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                    Popular
                  </div>
                  <CardHeader>
                    <CardTitle>Supporter</CardTitle>
                    <CardDescription className="text-2xl font-bold">$19/mo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Everything in Free</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Early access to features</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Priority support</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Ad-free experience</span>
                      </li>
                    </ul>
                    <Button className="w-full mt-6">
                      Become a Supporter
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pro</CardTitle>
                    <CardDescription className="text-2xl font-bold">$49/mo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Everything in Supporter</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Direct researcher access</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Custom integrations</span>
                      </li>
                      <li className="flex items-start">
                        <ChevronRight className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        <span>Commercial license</span>
                      </li>
                    </ul>
                    <Button className="w-full mt-6" variant="outline">
                      Go Pro
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What is Mirage LSD?</AccordionTrigger>
                  <AccordionContent>
                    Mirage LSD is the first Live-Stream Diffusion AI video model that can transform any video stream in real-time with zero latency (&lt;40ms response time). It uses cutting-edge Diffusion Forcing technology to generate infinite video without quality degradation.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>What are the system requirements?</AccordionTrigger>
                  <AccordionContent>
                    Mirage LSD requires a modern NVIDIA GPU with CUDA support for optimal performance. We recommend at least 8GB of VRAM for smooth operation. The system is optimized for Hopper architecture GPUs but works on older generations as well.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>How does the SHA256 verification work?</AccordionTrigger>
                  <AccordionContent>
                    Every download from our portal includes a SHA256 checksum that you can verify to ensure the file hasn&apos;t been tampered with. We provide automated verification tools and manual instructions for security-conscious users.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Can I use Mirage LSD for commercial projects?</AccordionTrigger>
                  <AccordionContent>
                    Yes, with our Pro license. The free version is for personal and research use only. Commercial usage requires a Pro subscription which includes additional features, priority support, and a commercial license.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>How can I contribute to the research?</AccordionTrigger>
                  <AccordionContent>
                    Join our research community through Discord and GitHub. You can contribute by sharing your experiments, reporting bugs, submitting code improvements, or participating in collaborative research projects. All contributions are welcome!
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6">
                  <AccordionTrigger>What makes Mirage LSD different from other AI video models?</AccordionTrigger>
                  <AccordionContent>
                    Unlike other models that process video in chunks with 10+ second delays, Mirage LSD operates frame-by-frame with true real-time performance. It&apos;s the only model that can generate infinite video without quality degradation, thanks to our proprietary error accumulation mitigation techniques.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary/20 py-12 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Mirage LSD</h3>
                <p className="text-sm text-muted-foreground">
                  The first Live-Stream Diffusion AI video model with zero latency.
                </p>
                <div className="flex space-x-4 mt-4">
                  <a href="https://twitter.com/DecartAI" className="text-muted-foreground hover:text-primary">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href="https://github.com/decart" className="text-muted-foreground hover:text-primary">
                    <Github className="h-5 w-5" />
                  </a>
                  <span className="text-muted-foreground">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Downloads</h4>
                <ul className="space-y-2 text-sm">
                  <li><span className="text-muted-foreground">Windows - Coming Soon</span></li>
                  <li><span className="text-muted-foreground">macOS - Coming Soon</span></li>
                  <li><span className="text-muted-foreground">Linux - Coming Soon</span></li>
                  <li><span className="text-muted-foreground">Changelog - Coming Soon</span></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/blog/getting-started-guide" className="text-muted-foreground hover:text-primary">Getting Started Guide</Link></li>
                  <li><Link href="/blog/diffusion-forcing-explained" className="text-muted-foreground hover:text-primary">Research Papers</Link></li>
                  <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                  <li><span className="text-muted-foreground">API Docs - Coming Soon</span></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                  <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
                  <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2025 Decart AI. All rights reserved. | Built by the Mirage LSD Community</p>
            </div>
          </div>
        <a
          href="https://crystalupscaler.com/"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted-foreground hover:text-primary block mt-4"
        >
          CrystalUpscaler
        </a>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </>
  )
}