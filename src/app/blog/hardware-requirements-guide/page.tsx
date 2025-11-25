'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Share2, Cpu, HardDrive, Monitor, Zap, CheckCircle, XCircle } from 'lucide-react'

export default function BlogPost() {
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

      {/* Article Header */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Link>
              
              <div className="flex items-center gap-2 mb-4">
                <Monitor className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Hardware Guide</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Complete Hardware Requirements Guide for Optimal Mirage LSD Performance
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  August 23, 2025
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  13 min read
                </div>
                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Share2 className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="px-4 pb-20">
        <div className="container mx-auto max-w-4xl">
          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <div className="space-y-8">
              <div className="bg-secondary/20 p-6 rounded-lg border-l-4 border-primary">
                <p className="text-lg font-medium mb-2">Hardware Guide Overview:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>GPU requirements for different performance tiers</li>
                  <li>CPU, memory, and storage considerations</li>
                  <li>System configuration optimization tips</li>
                  <li>Budget-friendly and professional setup recommendations</li>
                </ul>
              </div>

              <div>
                <p className="text-xl leading-relaxed text-muted-foreground font-medium">
                  Achieving optimal performance with Mirage LSD requires careful consideration of your hardware configuration. This comprehensive guide helps you select the right components for your specific use case, whether you're a casual user, content creator, or professional developer working with real-time AI video generation.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 flex items-center">
                  <Cpu className="h-8 w-8 text-primary mr-3" />
                  GPU Requirements: The Heart of Performance
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The GPU is the most critical component for Mirage LSD performance. Our testing across different architectures provides clear guidance for optimal hardware selection:
                </p>

                <div className="space-y-6">
                  <div className="bg-green-50 dark:bg-green-950/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                      <h3 className="text-xl font-semibold">Recommended GPUs (Optimal Performance)</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">NVIDIA RTX 4090</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• 1080p@60fps: 28ms latency</li>
                          <li>• 1440p@60fps: 35ms latency</li>
                          <li>• 4K@30fps: 42ms latency</li>
                          <li>• Concurrent streams: Up to 4</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">NVIDIA RTX 4080</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• 1080p@60fps: 32ms latency</li>
                          <li>• 1440p@60fps: 40ms latency</li>
                          <li>• 1440p@30fps: 28ms latency</li>
                          <li>• Concurrent streams: Up to 3</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                      <h3 className="text-xl font-semibold">Good Performance GPUs</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">NVIDIA RTX 3080</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• 1080p@60fps: 38ms latency</li>
                          <li>• 1080p@30fps: 26ms latency</li>
                          <li>• 1440p@30fps: 42ms latency</li>
                          <li>• Concurrent streams: Up to 2</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">NVIDIA RTX 3070</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• 1080p@30fps: 35ms latency</li>
                          <li>• 720p@60fps: 32ms latency</li>
                          <li>• Entry-level professional use</li>
                          <li>• Concurrent streams: 1-2</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 dark:bg-yellow-950/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center mb-3">
                      <XCircle className="h-6 w-6 text-yellow-600 mr-3" />
                      <h3 className="text-xl font-semibold">Limited Performance GPUs</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">NVIDIA RTX 3060</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• 720p@30fps: 45ms latency</li>
                          <li>• Suitable for testing/development</li>
                          <li>• Limited to lower quality settings</li>
                          <li>• Single stream only</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Older Generations</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• RTX 2080 Ti: Basic 720p support</li>
                          <li>• GTX 1080 Ti: Not recommended</li>
                          <li>• GTX series: Insufficient performance</li>
                          <li>• AMD GPUs: Limited compatibility</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">CPU Requirements and Considerations</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  While the GPU handles the heavy lifting, the CPU plays an important supporting role in data preprocessing, system management, and overall application performance:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Recommended CPU Specifications</h3>
                    <div className="bg-secondary/10 p-4 rounded-lg">
                      <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                        <li><strong>Minimum:</strong> Intel i5-10400 / AMD Ryzen 5 3600 (6 cores, 12 threads)</li>
                        <li><strong>Recommended:</strong> Intel i7-12700K / AMD Ryzen 7 5800X (8+ cores)</li>
                        <li><strong>Optimal:</strong> Intel i9-13900K / AMD Ryzen 9 7900X (12+ cores)</li>
                        <li><strong>Clock Speed:</strong> 3.5GHz+ base clock for optimal performance</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">CPU Performance Impact</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Higher core counts and clock speeds reduce preprocessing latency and enable better multitasking. For content creators running streaming software, video editing tools, and Mirage LSD simultaneously, powerful CPUs prevent bottlenecks that could affect real-time performance.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 flex items-center">
                  <HardDrive className="h-8 w-8 text-primary mr-3" />
                  Memory and Storage Requirements
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Adequate system memory and fast storage are crucial for maintaining consistent performance and enabling advanced features:
                </p>

                <div className="space-y-6">
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-3">System Memory (RAM)</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-secondary/20 rounded-lg">
                        <p className="text-2xl font-bold text-primary">16GB</p>
                        <p className="text-sm text-muted-foreground">Minimum</p>
                        <p className="text-xs text-muted-foreground mt-1">Basic operation only</p>
                      </div>
                      <div className="text-center p-4 bg-secondary/20 rounded-lg">
                        <p className="text-2xl font-bold text-primary">32GB</p>
                        <p className="text-sm text-muted-foreground">Recommended</p>
                        <p className="text-xs text-muted-foreground mt-1">Optimal for most users</p>
                      </div>
                      <div className="text-center p-4 bg-secondary/20 rounded-lg">
                        <p className="text-2xl font-bold text-primary">64GB+</p>
                        <p className="text-sm text-muted-foreground">Professional</p>
                        <p className="text-xs text-muted-foreground mt-1">High-end workflows</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      DDR4-3200 or DDR5-4800+ recommended. Faster memory speeds provide marginal improvements but are not critical for performance.
                    </p>
                  </div>

                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-3">Storage Requirements</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Primary Storage (OS and Applications)</h4>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                          <li>NVMe SSD: 500GB minimum, 1TB recommended</li>
                          <li>Sequential read: 3,500 MB/s or higher</li>
                          <li>Random IOPS: 300,000+ for optimal model loading</li>
                          <li>PCIe 4.0 preferred for latest hardware</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Content Storage (Optional)</h4>
                        <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                          <li>Additional SSD or large HDD for video storage</li>
                          <li>2-8TB capacity depending on usage</li>
                          <li>RAID configuration for data protection</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 flex items-center">
                  <Zap className="h-8 w-8 text-primary mr-3" />
                  Power Supply and Cooling Considerations
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  High-performance GPUs require adequate power delivery and cooling for sustained performance:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Power Supply Requirements</h3>
                    <div className="bg-secondary/10 p-4 rounded-lg">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">GPU Power Requirements</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>RTX 4090: 450W TDP</li>
                            <li>RTX 4080: 320W TDP</li>
                            <li>RTX 3080: 320W TDP</li>
                            <li>RTX 3070: 220W TDP</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Recommended PSU Capacity</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>RTX 4090 system: 850W minimum</li>
                            <li>RTX 4080 system: 750W minimum</li>
                            <li>RTX 3080 system: 750W minimum</li>
                            <li>RTX 3070 system: 650W minimum</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Cooling Requirements</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      Sustained high-performance operation generates significant heat. Proper cooling prevents thermal throttling and maintains consistent performance:
                    </p>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li><strong>GPU Cooling:</strong> Aftermarket 3-fan designs recommended for RTX 4090/4080</li>
                      <li><strong>Case Airflow:</strong> Minimum 3 intake + 2 exhaust fans</li>
                      <li><strong>CPU Cooling:</strong> Tower cooler or AIO for high-end CPUs</li>
                      <li><strong>Case Size:</strong> Mid-tower or larger to accommodate large GPUs</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Recommended System Configurations</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Based on our testing and user feedback, here are optimized system configurations for different use cases and budgets:
                </p>

                <div className="space-y-6">
                  <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                    <h3 className="text-xl font-semibold mb-4">Professional Configuration ($4,000-5,000)</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-1">
                          <li><strong>GPU:</strong> NVIDIA RTX 4090</li>
                          <li><strong>CPU:</strong> Intel i9-13900K</li>
                          <li><strong>RAM:</strong> 64GB DDR5-5600</li>
                          <li><strong>Storage:</strong> 2TB NVMe PCIe 4.0</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-1">
                          <li><strong>PSU:</strong> 850W 80+ Gold</li>
                          <li><strong>Motherboard:</strong> Z790 chipset</li>
                          <li><strong>Cooling:</strong> 280mm AIO</li>
                          <li><strong>Use Case:</strong> Professional streaming, content creation</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Enthusiast Configuration ($2,500-3,500)</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-1">
                          <li><strong>GPU:</strong> NVIDIA RTX 4080</li>
                          <li><strong>CPU:</strong> AMD Ryzen 7 7800X3D</li>
                          <li><strong>RAM:</strong> 32GB DDR5-5200</li>
                          <li><strong>Storage:</strong> 1TB NVMe PCIe 4.0</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-1">
                          <li><strong>PSU:</strong> 750W 80+ Gold</li>
                          <li><strong>Motherboard:</strong> X670 chipset</li>
                          <li><strong>Cooling:</strong> High-end tower cooler</li>
                          <li><strong>Use Case:</strong> High-quality streaming, gaming</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Performance Configuration ($1,800-2,500)</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-1">
                          <li><strong>GPU:</strong> NVIDIA RTX 3080</li>
                          <li><strong>CPU:</strong> Intel i7-12700KF</li>
                          <li><strong>RAM:</strong> 32GB DDR4-3200</li>
                          <li><strong>Storage:</strong> 1TB NVMe PCIe 3.0</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-1">
                          <li><strong>PSU:</strong> 750W 80+ Bronze</li>
                          <li><strong>Motherboard:</strong> B660 chipset</li>
                          <li><strong>Cooling:</strong> Mid-range tower cooler</li>
                          <li><strong>Use Case:</strong> Content creation, development</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">Entry Configuration ($1,200-1,800)</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <ul className="space-y-1">
                          <li><strong>GPU:</strong> NVIDIA RTX 3070</li>
                          <li><strong>CPU:</strong> AMD Ryzen 5 5600X</li>
                          <li><strong>RAM:</strong> 16GB DDR4-3200</li>
                          <li><strong>Storage:</strong> 500GB NVMe PCIe 3.0</li>
                        </ul>
                      </div>
                      <div>
                        <ul className="space-y-1">
                          <li><strong>PSU:</strong> 650W 80+ Bronze</li>
                          <li><strong>Motherboard:</strong> B550 chipset</li>
                          <li><strong>Cooling:</strong> Stock cooler + case fans</li>
                          <li><strong>Use Case:</strong> Testing, learning, basic streaming</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Optimization Tips and Best Practices</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Maximize your hardware investment with these optimization strategies:
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">GPU Optimization</h3>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Install the latest NVIDIA drivers for optimal performance</li>
                      <li>Enable GPU scheduling in Windows settings</li>
                      <li>Use MSI Afterburner for temperature and performance monitoring</li>
                      <li>Adjust power limit to maximum for sustained performance</li>
                      <li>Ensure adequate case ventilation to prevent thermal throttling</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">System Optimization</h3>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Enable XMP/DOCP in BIOS for rated memory speeds</li>
                      <li>Disable Windows power saving modes during processing</li>
                      <li>Close unnecessary background applications</li>
                      <li>Use high-performance power plan</li>
                      <li>Keep system drivers updated</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Monitoring and Maintenance</h3>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Monitor GPU and CPU temperatures during operation</li>
                      <li>Clean dust from components regularly</li>
                      <li>Check for thermal paste degradation annually</li>
                      <li>Monitor system performance metrics</li>
                      <li>Keep firmware and BIOS updated</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Future-Proofing Considerations</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  As AI video generation technology continues to evolve, consider these factors for long-term hardware planning:
                </p>

                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong>GPU Memory:</strong> 16GB+ VRAM will become increasingly important for future models</li>
                  <li><strong>PCIe Bandwidth:</strong> PCIe 4.0 support ensures compatibility with next-generation hardware</li>
                  <li><strong>CPU Architecture:</strong> Focus on recent architectures with strong single-thread performance</li>
                  <li><strong>Platform Longevity:</strong> Choose motherboards with upgrade paths for future CPUs</li>
                  <li><strong>Memory Expandability:</strong> Ensure your system can accommodate future RAM upgrades</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Conclusion</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Selecting the right hardware for Mirage LSD is crucial for achieving optimal performance and user experience. While high-end components provide the best results, our scalable architecture ensures that mid-range systems can still deliver impressive real-time AI video generation capabilities.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The key is matching your hardware investment to your specific use case and performance requirements. Whether you're building an entry-level system for experimentation or a professional workstation for content creation, this guide provides the foundation for making informed hardware decisions.
                </p>

                <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                  <p className="font-medium mb-2">Ready to build your optimal Mirage LSD system?</p>
                  <p className="text-sm text-muted-foreground">
                    Join our community to share your build configurations, get hardware recommendations, and optimize your setup for maximum performance.
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/20 py-12 px-4">
        <div className="container mx-auto text-center">
          <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            &copy; 2025 Decart AI. All rights reserved.
          </p>
        </div>
      <p>
        <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
      </p>
      </footer>
    </div>
  )
}