'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Scale, FileText, AlertTriangle, Shield, Users, Copyright } from 'lucide-react'

export default function TermsPage() {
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
            <Scale className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Please read these terms carefully before using our website and services.
            </p>
            <p className="text-sm text-muted-foreground">
              Last updated: August 21, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <div className="space-y-12">
              {/* Acceptance of Terms */}
              <div>
                <div className="flex items-center mb-4">
                  <FileText className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Acceptance of Terms</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the Mirage LSD website and services operated by Decart AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              {/* Use License */}
              <div>
                <div className="flex items-center mb-4">
                  <Copyright className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Use License</h2>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Permission is granted to temporarily download one copy of the materials on Mirage LSD&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                    <li>modify or copy the materials</li>
                    <li>use the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
                    <li>attempt to decompile or reverse engineer any software contained on the website</li>
                    <li>remove any copyright or other proprietary notations from the materials</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession whether in electronic or printed format.
                  </p>
                </div>
              </div>

              {/* Software License */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Mirage LSD Software License</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Free Version</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The free version of Mirage LSD is provided for personal, educational, and research use only. Commercial use of the free version is strictly prohibited.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Commercial License</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Commercial use requires a valid Pro license subscription. Commercial use includes but is not limited to:
                    </p>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Using the software in a business environment</li>
                      <li>Generating revenue through content created with the software</li>
                      <li>Providing services to clients using the software</li>
                      <li>Integration into commercial products or services</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* User Accounts */}
              <div>
                <div className="flex items-center mb-4">
                  <Users className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">User Accounts and Responsibilities</h2>
                </div>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You agree not to:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                    <li>Use our service for any unlawful purpose or to solicit others to perform unlawful acts</li>
                    <li>Violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                    <li>Infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                    <li>Harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                    <li>Submit false or misleading information</li>
                    <li>Upload or transmit viruses or any other type of malicious code</li>
                    <li>Spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                    <li>Interfere with or circumvent the security features of the service</li>
                  </ul>
                </div>
              </div>

              {/* Prohibited Uses */}
              <div>
                <div className="flex items-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Prohibited Uses</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You are prohibited from using Mirage LSD to generate content that:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                  <li>Violates any applicable law or regulation</li>
                  <li>Contains illegal, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable content</li>
                  <li>Infringes on the intellectual property rights of others</li>
                  <li>Contains or promotes hate speech, discrimination, or violence</li>
                  <li>Violates the privacy or publicity rights of any person</li>
                  <li>Contains sexually explicit material involving minors</li>
                  <li>Is used to impersonate others or misrepresent your identity or affiliation</li>
                  <li>Is used for deceptive purposes, including deepfakes intended to mislead</li>
                </ul>
              </div>

              {/* Content and Copyright */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Content and Copyright</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Your Content</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      You retain ownership of any content you create using our services. However, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, and display such content solely for the purpose of providing and improving our services.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Our Content</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      The website, software, and all materials contained therein, including but not limited to text, graphics, logos, icons, images, audio clips, and software, are the property of Decart AI or its content suppliers and are protected by United States and international copyright laws.
                    </p>
                  </div>
                </div>
              </div>

              {/* Privacy Policy */}
              <div>
                <div className="flex items-center mb-4">
                  <Shield className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-2xl font-bold">Privacy Policy</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service. By using our service, you agree to the collection and use of information in accordance with our Privacy Policy.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  <Link href="/privacy" className="text-primary hover:underline">
                    Read our full Privacy Policy here
                  </Link>
                </p>
              </div>

              {/* Disclaimers */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Disclaimers</h2>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    The information on this website is provided on an &quot;as is&quot; basis. To the fullest extent permitted by law, this Company:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                    <li>excludes all representations and warranties relating to this website and its contents</li>
                    <li>excludes all liability for damages arising out of or in connection with your use of this website</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong>No Warranty:</strong> We provide our services &quot;as is&quot; without any warranty of any kind, either express or implied. We do not warrant that our services will be uninterrupted, error-free, or completely secure.
                  </p>
                </div>
              </div>

              {/* Limitation of Liability */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall Decart AI, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
                </p>
              </div>

              {/* Indemnification */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to defend, indemnify, and hold harmless Decart AI and its licensee and licensors, and their employees, contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney&apos;s fees).
                </p>
              </div>

              {/* Termination */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
                </p>
              </div>

              {/* Governing Law */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be interpreted and governed by the laws of the State of California, United States, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                </p>
              </div>

              {/* Changes to Terms */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Changes to Terms of Service</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                </p>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-secondary/20 p-6 rounded-lg">
                  <p className="text-muted-foreground">
                    <strong>Email:</strong> legal@decart.ai<br />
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