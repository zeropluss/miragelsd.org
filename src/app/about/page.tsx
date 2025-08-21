'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Target, Eye, Sparkles, Users, Globe, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-xl">Mirage LSD</span>
            </Link>
            <div className="flex items-center space-x-6">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-sm font-medium text-primary">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              About Mirage LSD
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Pioneering the Future of Real-Time AI Video Generation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  At Mirage LSD, we believe in democratizing access to cutting-edge AI technology. Our mission is to make real-time video transformation accessible to creators, researchers, and innovators worldwide.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  We&apos;re building the foundation for a new era of creative expression, where the boundaries between reality and imagination blur seamlessly. Through our Live-Stream Diffusion technology, we&apos;re enabling experiences that were previously impossible.
                </p>
                <p className="text-lg text-muted-foreground">
                  Our commitment extends beyond technology. We&apos;re fostering a community of pioneers who share our vision of an open, innovative future where AI enhances human creativity rather than replacing it.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <Target className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Zero Latency</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Real-time processing at 24 FPS</CardDescription>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Eye className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Open Source</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Community-driven development</CardDescription>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Sparkles className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Innovation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Pushing boundaries daily</CardDescription>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Users className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Community</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>Global collaboration network</CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Story</h2>
            <div className="text-left space-y-6 text-lg text-muted-foreground">
              <p>
                Mirage LSD was born from a simple observation: while AI had revolutionized static image generation, real-time video transformation remained an unsolved challenge. Existing solutions required powerful server farms and introduced unbearable latency, making true real-time applications impossible.
              </p>
              <p>
                In early 2024, our team at Decart AI began exploring novel approaches to this problem. We questioned fundamental assumptions about how diffusion models process temporal data. Through months of intensive research and countless iterations, we developed Diffusion Forcing - a breakthrough technique that enables frame-by-frame generation without quality degradation.
              </p>
              <p>
                The name &quot;Mirage&quot; reflects our technology&apos;s ability to create seamless transformations that blur the line between reality and imagination. &quot;LSD&quot; stands for Live-Stream Diffusion, emphasizing our focus on real-time processing.
              </p>
              <p>
                Today, Mirage LSD represents more than just a technical achievement. It&apos;s a platform for creativity, a tool for researchers, and a glimpse into the future of human-AI collaboration. We&apos;re proud to share this technology with the world and excited to see what you&apos;ll create with it.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">The Team Behind Mirage</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Globe className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Research Team</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Our researchers come from leading AI labs and universities worldwide. They bring expertise in diffusion models, real-time systems, and computer vision to push the boundaries of what&apos;s possible.
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Award className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Engineering Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Our engineering team specializes in high-performance computing, CUDA optimization, and distributed systems. They transform theoretical breakthroughs into practical, accessible tools.
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Users className="h-10 w-10 text-primary mb-4" />
                  <CardTitle>Community Contributors</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    The heart of Mirage LSD is our vibrant community. Developers, artists, and researchers from around the globe contribute code, ideas, and applications that shape our platform&apos;s future.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-3">Openness</h3>
                <p className="text-lg text-muted-foreground">
                  We believe in transparency and open collaboration. Our research papers, implementation details, and community discussions are public. Knowledge should be shared, not hoarded.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Innovation</h3>
                <p className="text-lg text-muted-foreground">
                  We constantly push the boundaries of what&apos;s possible. Every challenge is an opportunity to innovate, and every limitation is a puzzle waiting to be solved.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Accessibility</h3>
                <p className="text-lg text-muted-foreground">
                  Advanced technology should be accessible to everyone. We design our tools to be user-friendly while maintaining professional-grade capabilities.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Community</h3>
                <p className="text-lg text-muted-foreground">
                  We&apos;re stronger together. Our community&apos;s diverse perspectives and contributions make Mirage LSD better every day.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Journey</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you&apos;re a developer, researcher, creator, or simply curious about the future of AI, there&apos;s a place for you in the Mirage LSD community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/20 py-12 px-4">
        <div className="container mx-auto text-center">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            &copy; 2025 Decart AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}