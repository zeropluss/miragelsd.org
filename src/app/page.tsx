'use client'

import { useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Download, Zap, Shield, BookOpen, Code2, Users, ChevronRight, Twitter, Github, MessageSquare, Moon, Sun } from 'lucide-react'

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscribeMessage, setSubscribeMessage] = useState('')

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

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribing(true)
    setSubscribeMessage('')

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      const data = await response.json()
      
      if (response.ok) {
        setSubscribeMessage('Successfully subscribed! Check your email.')
        setEmail('')
      } else {
        setSubscribeMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setSubscribeMessage('Network error. Please try again.')
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <>
      <Script src="https://platform.twitter.com/widgets.js" strategy="lazyOnload" />
      
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="fixed top-4 right-4 z-50 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container mx-auto px-4 py-24">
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="text-lg" asChild>
                  <Link href="/download">
                    <Download className="mr-2 h-5 w-5" />
                    Download Now
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <Link href="#subscribe">
                    Subscribe for Updates
                  </Link>
                </Button>
              </div>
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
              <div className="max-w-4xl mx-auto space-y-8">
                <blockquote className="twitter-tweet" data-media-max-width="560">
                  <p lang="en" dir="ltr">Introducing MirageLSD: The First Live-Stream Diffusion (LSD) AI Model<br/><br/>Input any video stream, from a camera or video chat to a computer screen or game, and transform it into any world you desire, in real-time (&lt;40ms latency).<br/><br/>Here&apos;s how it works (w/ demo you can use!): <a href="https://t.co/1o5GgSpBZ6">pic.twitter.com/1o5GgSpBZ6</a></p>&mdash; Decart (@DecartAI) <a href="https://twitter.com/DecartAI/status/1945947692871692667?ref_src=twsrc%5Etfw">July 17, 2025</a>
                </blockquote>
                
                <blockquote className="twitter-tweet" data-media-max-width="560">
                  <p lang="en" dir="ltr">This new AI &quot;MirageLSD&quot; transforms live video in real-time.<br/><br/>Like video filters on steroids!<br/><br/>What a time to be alive!<br/> <a href="https://t.co/F5wnvM84XH">pic.twitter.com/F5wnvM84XH</a></p>&mdash; Mark Kretschmann (@mark_k) <a href="https://twitter.com/mark_k/status/1946100424605327575?ref_src=twsrc%5Etfw">July 18, 2025</a>
                </blockquote>

                <blockquote className="twitter-tweet" data-media-max-width="560">
                  <p lang="en" dir="ltr">I love when I test a new AI technology that gives me that "okay, this is magic" feeling.<br/><br/>I haven&apos;t had that feeling in a while, but Decart AI just launched MirageLSD and I&apos;m pretty blown away. MirageLSD is a brand new AI model that transforms live video with zero latency.<br/><br/>It&apos;s… <a href="https://t.co/1i2N0zugsk">pic.twitter.com/1i2N0zugsk</a></p>&mdash; Igor Pogany (@IgorPogany) <a href="https://twitter.com/IgorPogany/status/1945991748448100680?ref_src=twsrc%5Etfw">July 17, 2025</a>
                </blockquote>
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

        {/* Email Subscription Section */}
        <section id="subscribe" className="py-20 px-4 bg-primary/5">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Stay Updated with Mirage LSD
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get the latest updates, release notes, and research insights delivered to your inbox.
              </p>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  disabled={isSubscribing}
                />
                <Button type="submit" disabled={isSubscribing}>
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </Button>
              </form>
              
              {subscribeMessage && (
                <p className={`mt-4 text-sm ${subscribeMessage.includes('Success') ? 'text-primary' : 'text-destructive'}`}>
                  {subscribeMessage}
                </p>
              )}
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
                  <a href="/community/discord" className="text-muted-foreground hover:text-primary">
                    <MessageSquare className="h-5 w-5" />
                  </a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Downloads</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/download/windows" className="text-muted-foreground hover:text-primary">Windows</Link></li>
                  <li><Link href="/download/mac" className="text-muted-foreground hover:text-primary">macOS</Link></li>
                  <li><Link href="/download/linux" className="text-muted-foreground hover:text-primary">Linux</Link></li>
                  <li><Link href="/download/changelog" className="text-muted-foreground hover:text-primary">Changelog</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/guides/beginners" className="text-muted-foreground hover:text-primary">Beginner Guide</Link></li>
                  <li><Link href="/resources/whitepapers" className="text-muted-foreground hover:text-primary">Whitepapers</Link></li>
                  <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                  <li><Link href="/api/docs" className="text-muted-foreground hover:text-primary">API Docs</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://decart.ai" className="text-muted-foreground hover:text-primary">About Decart</a></li>
                  <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms of Use</Link></li>
                  <li><a href="mailto:info@decart.ai" className="text-muted-foreground hover:text-primary">Contact</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2025 Decart AI. All rights reserved. | Built by the Mirage LSD Community</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}