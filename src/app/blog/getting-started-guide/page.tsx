'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Share2, Code, Download, Settings, Play, CheckCircle } from 'lucide-react'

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
              <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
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
                <Code className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Tutorial</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Getting Started with Mirage LSD: A Complete Developer Guide
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  August 19, 2025
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  15 min read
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
                <p className="text-lg font-medium mb-2">What You&apos;ll Learn:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>System requirements and installation process</li>
                  <li>Basic configuration and optimization settings</li>
                  <li>Creating your first real-time video transformation</li>
                  <li>Advanced features and customization options</li>
                  <li>Troubleshooting common issues</li>
                </ul>
              </div>

              <div>
                <p className="text-xl leading-relaxed text-muted-foreground font-medium">
                  Mirage LSD opens up entirely new possibilities for real-time video generation and transformation. Whether you&apos;re building interactive applications, creating content, or conducting research, this comprehensive guide will get you up and running quickly. We&apos;ll cover everything from installation to advanced configurations, with practical examples you can implement immediately.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Prerequisites and System Requirements</h2>
                <p className="leading-relaxed text-muted-foreground mb-4">
                  Before we begin, let&apos;s ensure your system meets the requirements for optimal Mirage LSD performance:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 my-6">
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-3 text-green-600">Recommended Setup</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li><strong>GPU:</strong> NVIDIA RTX 4090 or H100</li>
                      <li><strong>VRAM:</strong> 24GB or higher</li>
                      <li><strong>RAM:</strong> 32GB DDR4/DDR5</li>
                      <li><strong>CPU:</strong> Intel i7-12700K / AMD Ryzen 7 5800X</li>
                      <li><strong>Storage:</strong> 1TB NVMe SSD</li>
                      <li><strong>OS:</strong> Ubuntu 22.04 / Windows 11</li>
                    </ul>
                  </div>
                  
                  <div className="bg-secondary/10 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-3 text-blue-600">Minimum Requirements</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li><strong>GPU:</strong> NVIDIA RTX 3070 or better</li>
                      <li><strong>VRAM:</strong> 8GB minimum</li>
                      <li><strong>RAM:</strong> 16GB DDR4</li>
                      <li><strong>CPU:</strong> Intel i5-10400 / AMD Ryzen 5 3600</li>
                      <li><strong>Storage:</strong> 500GB SSD</li>
                      <li><strong>OS:</strong> Ubuntu 20.04+ / Windows 10</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-yellow-100 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <strong>Note:</strong> While Mirage LSD can run on older hardware, real-time performance requires modern GPUs with substantial VRAM. For development and testing, you can use lower settings with reduced quality.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Step 1: Installation</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3 flex items-center">
                      <Download className="h-6 w-6 text-primary mr-2" />
                      Download Mirage LSD
                    </h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Visit our official download page to get the latest version of Mirage LSD. We provide pre-built binaries for all major platforms.
                    </p>
                    
                    <div className="bg-background p-4 rounded border">
                      <p className="text-sm font-semibold mb-2">Platform-specific downloads:</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span>Linux (Ubuntu/Debian)</span>
                          <code className="bg-secondary px-2 py-1 rounded text-xs">mirage-lsd-linux-x64.tar.gz</code>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Windows 10/11</span>
                          <code className="bg-secondary px-2 py-1 rounded text-xs">mirage-lsd-windows-x64.zip</code>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>macOS (Apple Silicon)</span>
                          <code className="bg-secondary px-2 py-1 rounded text-xs">mirage-lsd-macos-arm64.dmg</code>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Verify Download Integrity</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Always verify your download using the provided SHA256 checksums:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Linux/macOS</div>
                        <div>sha256sum mirage-lsd-*.tar.gz</div>
                        <div className="text-muted-foreground"># Compare with published hash</div>
                        <div className="mt-4"># Windows (PowerShell)</div>
                        <div>Get-FileHash mirage-lsd-*.zip -Algorithm SHA256</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Installation Process</h3>
                    
                    <div className="space-y-4">
                      <div className="bg-secondary/10 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Linux Installation</h4>
                        <div className="bg-background p-3 rounded border font-mono text-sm">
                          <div className="space-y-1">
                            <div># Extract the archive</div>
                            <div>tar -xzf mirage-lsd-linux-x64.tar.gz</div>
                            <div>cd mirage-lsd</div>
                            <div className="mt-2"># Run the installer</div>
                            <div>sudo ./install.sh</div>
                            <div className="mt-2"># Verify installation</div>
                            <div>mirage-lsd --version</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-secondary/10 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Windows Installation</h4>
                        <div className="text-sm text-muted-foreground space-y-2">
                          <p>1. Extract the ZIP file to your preferred location</p>
                          <p>2. Run <code className="bg-background px-1 rounded">setup.exe</code> as Administrator</p>
                          <p>3. Follow the installation wizard</p>
                          <p>4. Restart your system to complete driver installation</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Step 2: Initial Configuration</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3 flex items-center">
                      <Settings className="h-6 w-6 text-primary mr-2" />
                      GPU Setup and Optimization
                    </h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Mirage LSD automatically detects your GPU configuration, but manual optimization can significantly improve performance:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Check GPU detection</div>
                        <div>mirage-lsd --list-devices</div>
                        <div className="mt-3 text-muted-foreground"># Expected output:</div>
                        <div className="text-green-600">✓ NVIDIA GeForce RTX 4090 (24GB VRAM)</div>
                        <div className="text-green-600">✓ CUDA Compute Capability: 8.9</div>
                        <div className="text-green-600">✓ Hopper optimizations: Enabled</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Performance Tuning</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Create a configuration file to optimize performance for your specific hardware:
                    </p>
                    
                    <div className="bg-background p-4 rounded border">
                      <p className="text-sm font-semibold mb-2">config.yaml</p>
                      <div className="font-mono text-sm text-muted-foreground">
                        <div className="space-y-1">
                          <div>gpu:</div>
                          <div>  device_id: 0</div>
                          <div>  memory_fraction: 0.9</div>
                          <div>  enable_tensor_cores: true</div>
                          <div>  mixed_precision: true</div>
                          <div className="mt-2">performance:</div>
                          <div>  batch_size: 4</div>
                          <div>  max_sequence_length: 1024</div>
                          <div>  quality_preset: &quot;high&quot;</div>
                          <div className="mt-2">video:</div>
                          <div>  input_resolution: [1920, 1080]</div>
                          <div>  output_fps: 24</div>
                          <div>  codec: &quot;h264&quot;</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Step 3: Your First Video Transformation</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3 flex items-center">
                      <Play className="h-6 w-6 text-primary mr-2" />
                      Basic Command Line Usage
                    </h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Let&apos;s start with a simple video transformation. We&apos;ll apply an artistic style transfer to a webcam feed:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Basic real-time transformation</div>
                        <div>mirage-lsd transform \\</div>
                        <div>  --input webcam \\</div>
                        <div>  --style &quot;oil_painting&quot; \\</div>
                        <div>  --output display \\</div>
                        <div>  --quality high</div>
                      </div>
                    </div>
                    
                    <p className="leading-relaxed text-muted-foreground mt-4">
                      This command will open your default webcam, apply an oil painting style transformation in real-time, and display the result in a new window.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">File-based Processing</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      You can also process existing video files:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Process a video file</div>
                        <div>mirage-lsd transform \\</div>
                        <div>  --input &quot;input_video.mp4&quot; \\</div>
                        <div>  --style &quot;cyberpunk&quot; \\</div>
                        <div>  --output &quot;transformed_video.mp4&quot; \\</div>
                        <div>  --config config.yaml</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Available Style Presets</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Mirage LSD comes with several built-in style presets:
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-secondary/10 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Artistic Styles</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• oil_painting</li>
                          <li>• watercolor</li>
                          <li>• pencil_sketch</li>
                          <li>• impressionist</li>
                          <li>• pop_art</li>
                        </ul>
                      </div>
                      <div className="bg-secondary/10 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Cinematic Styles</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• cyberpunk</li>
                          <li>• film_noir</li>
                          <li>• vintage_film</li>
                          <li>• sci_fi</li>
                          <li>• horror</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Step 4: Advanced Features</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Custom Style Training</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Create your own custom styles by training on reference images:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Train a custom style</div>
                        <div>mirage-lsd train-style \\</div>
                        <div>  --name &quot;my_custom_style&quot; \\</div>
                        <div>  --reference-images &quot;./reference_images/&quot; \\</div>
                        <div>  --epochs 100 \\</div>
                        <div>  --learning-rate 0.001</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">API Integration</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      For programmatic access, use the Python API:
                    </p>
                    
                    <div className="bg-background p-4 rounded border">
                      <p className="text-sm font-semibold mb-2">Python Example</p>
                      <div className="font-mono text-sm text-muted-foreground">
                        <div className="space-y-1">
                          <div>import mirage_lsd</div>
                          <div className="mt-2"># Initialize the model</div>
                          <div>model = mirage_lsd.Model(</div>
                          <div>    style=&quot;cyberpunk&quot;,</div>
                          <div>    quality=&quot;high&quot;,</div>
                          <div>    device=&quot;cuda:0&quot;</div>
                          <div>)</div>
                          <div className="mt-2"># Process a frame</div>
                          <div>output_frame = model.transform(input_frame)</div>
                          <div className="mt-2"># Stream processing</div>
                          <div>for frame in video_stream:</div>
                          <div>    transformed = model.transform(frame)</div>
                          <div>    display(transformed)</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-3">Real-time Streaming</h3>
                    <p className="leading-relaxed text-muted-foreground mb-4">
                      Set up real-time streaming for live applications:
                    </p>
                    
                    <div className="bg-background p-4 rounded border font-mono text-sm">
                      <div className="space-y-2">
                        <div># Start streaming server</div>
                        <div>mirage-lsd stream \\</div>
                        <div>  --input rtmp://input-server/stream \\</div>
                        <div>  --output rtmp://output-server/stream \\</div>
                        <div>  --style &quot;cinematic&quot; \\</div>
                        <div>  --latency-target 40ms</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Troubleshooting Common Issues</h2>
                
                <div className="space-y-6">
                  <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                    <h3 className="text-lg font-semibold mb-2 text-red-800 dark:text-red-200">Out of Memory Errors</h3>
                    <p className="text-sm text-red-700 dark:text-red-300 mb-2">
                      <strong>Symptoms:</strong> CUDA out of memory, application crashes during processing
                    </p>
                    <p className="text-sm text-red-700 dark:text-red-300">
                      <strong>Solutions:</strong> Reduce batch size, lower input resolution, enable memory optimization in config
                    </p>
                  </div>
                  
                  <div className="bg-yellow-100 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <h3 className="text-lg font-semibold mb-2 text-yellow-800 dark:text-yellow-200">High Latency</h3>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-2">
                      <strong>Symptoms:</strong> Noticeable delay between input and output
                    </p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      <strong>Solutions:</strong> Enable mixed precision, optimize batch size, check GPU utilization
                    </p>
                  </div>
                  
                  <div className="bg-blue-100 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h3 className="text-lg font-semibold mb-2 text-blue-800 dark:text-blue-200">Quality Issues</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                      <strong>Symptoms:</strong> Blurry output, artifacts, inconsistent results
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      <strong>Solutions:</strong> Increase quality preset, check input resolution, verify model loading
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Performance Optimization Tips</h2>
                
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Hardware Optimization</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Use the latest NVIDIA drivers
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Enable GPU boost in NVIDIA Control Panel
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Set Windows to High Performance mode
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Close unnecessary background applications
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Software Configuration</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Enable mixed precision training
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Optimize batch size for your GPU
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Use appropriate input resolution
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                        Enable CUDA graph optimization
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Next Steps</h2>
                <p className="leading-relaxed text-muted-foreground mb-4">
                  Congratulations! You now have Mirage LSD up and running. Here are some suggestions for what to explore next:
                </p>
                
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Experiment with different style presets and quality settings</li>
                  <li>Try training custom styles on your own image datasets</li>
                  <li>Integrate Mirage LSD into your existing applications using the API</li>
                  <li>Join our community forums to share your creations and get help</li>
                  <li>Explore advanced features like multi-GPU setups and custom models</li>
                </ul>
              </div>

              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <h2 className="text-2xl font-bold mb-4">Get Help and Share Your Work</h2>
                <p className="text-muted-foreground mb-4">
                  Our community is here to help you succeed with Mirage LSD. Connect with other developers, share your projects, and get expert assistance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                    Join Discord
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                    View Documentation
                  </Link>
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
      </footer>
    </div>
  )
}