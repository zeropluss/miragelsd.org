'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Shield, Eye, Cookie, Globe, Lock, UserCheck } from 'lucide-react'

export default function PrivacyPage() {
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
            <Shield className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <p className="text-sm text-muted-foreground">
              Last updated: August 21, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <div className="space-y-12">
              {/* Introduction */}
              <div>
                <div className="flex items-center mb-4">
                  <Eye className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Introduction</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Decart AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the Mirage LSD website and services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. By using our website, you consent to the data practices described in this policy.
                </p>
              </div>

              {/* Information We Collect */}
              <div>
                <div className="flex items-center mb-4">
                  <UserCheck className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Information We Collect</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We may collect personal information that you voluntarily provide to us when you:
                    </p>
                    <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                      <li>Fill out contact forms on our website</li>
                      <li>Subscribe to our newsletter or updates</li>
                      <li>Download our software or documentation</li>
                      <li>Participate in our community forums or discussions</li>
                      <li>Report bugs or provide feedback</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      This information may include your name, email address, company name, and any other information you choose to provide.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Usage Information</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We automatically collect certain information about your device and how you interact with our website, including:
                    </p>
                    <ul className="list-disc pl-6 mt-2 text-muted-foreground space-y-1">
                      <li>IP address and location information</li>
                      <li>Browser type and version</li>
                      <li>Operating system</li>
                      <li>Pages visited and time spent on our website</li>
                      <li>Referring website addresses</li>
                      <li>Device identifiers</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Cookies and Tracking */}
              <div>
                <div className="flex items-center mb-4">
                  <Cookie className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Cookies and Tracking Technologies</h2>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small data files stored on your device that help us:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                    <li>Remember your preferences and settings</li>
                    <li>Analyze website traffic and usage patterns</li>
                    <li>Provide personalized content and recommendations</li>
                    <li>Improve our website functionality and performance</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    You can control cookies through your browser settings. However, disabling cookies may affect your ability to use certain features of our website.
                  </p>
                </div>
              </div>

              {/* Third-Party Services */}
              <div>
                <div className="flex items-center mb-4">
                  <Globe className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Third-Party Services</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Google AdSense</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We use Google AdSense to display advertisements on our website. Google AdSense uses cookies and other tracking technologies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google&apos;s Ads Settings page.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Analytics Services</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We use Google Analytics and other analytics services to understand how visitors use our website. These services collect information such as how often users visit our website, what pages they visit, and what other sites they used prior to coming to our website.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Social Media Integration</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Our website includes social media features, such as Twitter embeds and GitHub integration. These features may collect your IP address and set cookies to enable the feature to function properly. Your interactions with these features are governed by the privacy policies of the respective social media companies.
                    </p>
                  </div>
                </div>
              </div>

              {/* How We Use Information */}
              <div>
                <div className="flex items-center mb-4">
                  <Lock className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">How We Use Your Information</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect for the following purposes:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                  <li>To provide, maintain, and improve our website and services</li>
                  <li>To respond to your inquiries and provide customer support</li>
                  <li>To send you newsletters, updates, and promotional materials (with your consent)</li>
                  <li>To analyze website usage and optimize user experience</li>
                  <li>To detect, prevent, and address technical issues and security threats</li>
                  <li>To comply with legal obligations and enforce our terms of service</li>
                  <li>To personalize content and advertisements</li>
                </ul>
              </div>

              {/* Information Sharing */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Information Sharing and Disclosure</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                  <li>With your explicit consent</li>
                  <li>To trusted service providers who assist us in operating our website and services</li>
                  <li>When required by law or to respond to legal process</li>
                  <li>To protect our rights, property, or safety, or that of our users or others</li>
                  <li>In connection with a business transfer, merger, or acquisition</li>
                </ul>
              </div>

              {/* Data Security */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, and regular security assessments. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              {/* Data Retention */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your personal information, we will securely delete or anonymize it.
                </p>
              </div>

              {/* Your Rights */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Your Privacy Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your location, you may have certain rights regarding your personal information, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                  <li>The right to access and review your personal information</li>
                  <li>The right to correct or update inaccurate information</li>
                  <li>The right to delete your personal information</li>
                  <li>The right to restrict or object to processing of your information</li>
                  <li>The right to data portability</li>
                  <li>The right to withdraw consent</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </div>

              {/* International Transfers */}
              <div>
                <h2 className="text-2xl font-bold mb-4">International Data Transfers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your information may be transferred to and processed in countries other than your own. These countries may have different data protection laws. We ensure that appropriate safeguards are in place to protect your personal information in accordance with this Privacy Policy.
                </p>
              </div>

              {/* Children's Privacy */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Children&apos;s Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website and services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information promptly.
                </p>
              </div>

              {/* Updates to Policy */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated policy on our website and updating the &quot;Last updated&quot; date. Your continued use of our website after such changes constitutes acceptance of the updated policy.
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-secondary/20 p-6 rounded-lg">
                  <p className="text-muted-foreground">
                    <strong>Email:</strong> privacy@decart.ai<br />
                    <strong>Address:</strong> Decart AI Research Lab, San Francisco, CA, United States<br />
                    <strong>Website:</strong> <Link href="/contact" className="text-primary hover:underline">Contact Form</Link>
                  </p>
                </div>
              </div>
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