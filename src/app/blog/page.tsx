'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Clock, ArrowRight, Zap, Brain, Code, BookOpen, Video, BarChart3, Monitor, Building, Palette, Shield, Rocket } from 'lucide-react'

const blogPosts = [
  {
    id: 'future-ai-video-trends',
    title: 'The Future of AI Video Generation: Trends and Predictions for 2025-2030',
    excerpt: 'Comprehensive analysis of upcoming trends, technological breakthroughs, and market predictions shaping the future of AI video generation.',
    date: '2025-08-25',
    readTime: '15 min read',
    category: 'Future Trends',
    icon: Rocket,
  },
  {
    id: 'comparative-analysis-competitors',
    title: 'Comprehensive Competitive Analysis: Mirage LSD vs Leading AI Video Generation Platforms',
    excerpt: 'In-depth analysis comparing Mirage LSD against major competitors across performance, features, pricing, and value propositions.',
    date: '2025-08-25',
    readTime: '20 min read',
    category: 'Analysis',
    icon: BarChart3,
  },
  {
    id: 'security-privacy-ai-video',
    title: 'Security and Privacy in AI Video Generation: A Comprehensive Guide',
    excerpt: 'Essential security considerations, privacy compliance, and best practices for deploying AI video generation in production environments.',
    date: '2025-08-25',
    readTime: '18 min read',
    category: 'Security',
    icon: Shield,
  },
  {
    id: 'creative-industries-transformation',
    title: 'How Creative Industries Are Revolutionizing Content with Real-Time AI Video Generation',
    excerpt: 'Explore how film, gaming, streaming, and advertising industries are adopting AI video generation to transform their creative workflows.',
    date: '2025-08-25',
    readTime: '14 min read',
    category: 'Creative Industries',
    icon: Palette,
  },
  {
    id: 'enterprise-deployment-strategies',
    title: 'Enterprise Deployment Strategies for Mirage LSD at Scale',
    excerpt: 'Complete guide to deploying Mirage LSD in enterprise environments with security, scalability, and reliability considerations.',
    date: '2025-08-25',
    readTime: '16 min read',
    category: 'Enterprise',
    icon: Building,
  },
  {
    id: 'hardware-requirements-guide',
    title: 'Complete Hardware Requirements Guide for Optimal Mirage LSD Performance',
    excerpt: 'Comprehensive guide to selecting the right hardware components for optimal Mirage LSD performance across different use cases and budgets.',
    date: '2025-08-23',
    readTime: '13 min read',
    category: 'Hardware Guide',
    icon: Monitor,
  },
  {
    id: 'understanding-live-stream-diffusion',
    title: 'Understanding Live Stream Diffusion: The Next Evolution in AI Video Generation',
    excerpt: 'Explore the revolutionary Live Stream Diffusion technology that enables continuous, high-quality video generation with minimal latency.',
    date: '2025-08-23',
    readTime: '10 min read',
    category: 'Research',
    icon: BookOpen,
  },
  {
    id: 'cuda-optimization-techniques',
    title: 'CUDA Optimization Techniques for Real-Time AI Video Processing',
    excerpt: 'Deep dive into advanced CUDA optimization strategies that make sub-40ms latency possible in real-time AI video generation.',
    date: '2025-08-23',
    readTime: '12 min read',
    category: 'Technical',
    icon: Code,
  },
  {
    id: 'ai-video-generation-applications',
    title: 'Revolutionary Applications of Real-Time AI Video Generation Across Industries',
    excerpt: 'Discover how different industries are leveraging real-time AI video generation to transform workflows and create new possibilities.',
    date: '2025-08-23',
    readTime: '14 min read',
    category: 'Applications',
    icon: Video,
  },
  {
    id: 'performance-benchmarks-analysis',
    title: 'Comprehensive Performance Benchmarks: Mirage LSD vs Traditional Video Processing',
    excerpt: 'Detailed performance analysis demonstrating Mirage LSD\'s 10x performance improvement and consistent sub-40ms latency.',
    date: '2025-08-23',
    readTime: '11 min read',
    category: 'Analysis',
    icon: BarChart3,
  },
  {
    id: 'real-time-ai-video-breakthrough',
    title: 'The Real-Time AI Video Generation Breakthrough: How Mirage LSD Achieves Sub-40ms Latency',
    excerpt: 'Discover the revolutionary technology behind Mirage LSD that enables real-time video transformation with unprecedented speed and quality.',
    date: '2025-08-21',
    readTime: '8 min read',
    category: 'Technology',
    icon: Zap,
  },
  {
    id: 'diffusion-forcing-explained',
    title: 'Diffusion Forcing: The Science Behind Infinite Video Generation Without Quality Loss',
    excerpt: 'Deep dive into the groundbreaking Diffusion Forcing technique that powers Mirage LSD\'s ability to generate infinite video streams.',
    date: '2025-08-20',
    readTime: '12 min read',
    category: 'Research',
    icon: Brain,
  },
  {
    id: 'getting-started-guide',
    title: 'Getting Started with Mirage LSD: A Complete Developer Guide',
    excerpt: 'Everything you need to know to start using Mirage LSD in your projects, from installation to advanced configuration.',
    date: '2025-08-19',
    readTime: '15 min read',
    category: 'Tutorial',
    icon: Code,
  },
]

export default function BlogPage() {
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
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/blog" className="text-sm font-medium text-primary">
                Blog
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
              Mirage LSD Blog
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Insights, tutorials, and research from the world of real-time AI video generation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <post.icon className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium text-primary">{post.category}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(post.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {post.readTime}
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-2xl mb-3 leading-tight">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {post.excerpt}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild>
                      <Link href={`/blog/${post.id}`} className="inline-flex items-center">
                        Read More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get the latest insights and updates from the Mirage LSD team delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border rounded-md bg-background"
              />
              <Button>Subscribe</Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              No spam, unsubscribe at any time.
            </p>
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