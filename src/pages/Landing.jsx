import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Clock, Shield, Droplets, Zap, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { services } from '../data/services';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="w-full px-4 py-8 md:py-12">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Your Vehicle Deserves
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">
                  Professional Care
                </span>
              </h1>
              <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-6">
                Fast, affordable, and professional vehicle washing service at your doorstep. Book in seconds via WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/vehicles" className="flex-1 sm:flex-none">
                  <Button size="lg" className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 h-10 md:h-auto rounded-full">
                    📍 Book a Service
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3 h-10 md:h-auto rounded-full border-2">
                  💬 WhatsApp Now
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl p-8 text-white">
                <div className="text-center">
                  <Sparkles className="h-16 w-16 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-2xl font-bold mb-4">Why Wait?</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      <span>30 mins delivery guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      <span>Professional trained staff</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      <span>Eco-friendly products</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      <span>Real-time job updates</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-200 rounded-full opacity-20"></div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-8 md:py-12 bg-gray-50 dark:bg-gray-900">
        <div className="w-full px-4">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              🚗 Our Premium Services
            </h2>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
              Affordable plans for every vehicle
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
            {services.slice(0, 3).map(service => (
              <Card key={service.id} className="overflow-hidden hover:scale-102 transition-transform">
                <div className="h-24 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                  <ImageWithFallback 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">
                    {service.name}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-primary-600">₹{service.price}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{service.duration}</p>
                    </div>
                    <Link to="/vehicles">
                      <Button size="sm" className="text-xs px-2 py-1">Book</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/vehicles">
              <Button variant="outline" size="lg">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-8 md:py-12 bg-white dark:bg-gray-800">
        <div className="w-full px-4">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Why Choose Drive Way?
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <Card className="text-center p-3 hover:shadow-lg transition-shadow">
              <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Lightning Fast
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                30 mins delivery guarantee
              </p>
            </Card>

            <Card className="text-center p-3 hover:shadow-lg transition-shadow">
              <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Eco-Friendly
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Water-saving & biodegradable
              </p>
            </Card>

            <Card className="text-center p-3 hover:shadow-lg transition-shadow">
              <Shield className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Trusted & Certified
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Professional trained team
              </p>
            </Card>

            <Card className="text-center p-3 hover:shadow-lg transition-shadow">
              <Star className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Affordable Pricing
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                No hidden charges
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Customer Stats */}
      <section className="py-8 md:py-12 bg-gray-50 dark:bg-gray-900">
        <div className="w-full px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-primary-600">5000+</p>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-1">Happy Customers</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-primary-600">10K+</p>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-1">Services Completed</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-primary-600">4.8★</p>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-1">Average Rating</p>
            </div>
            <div className="p-3">
              <p className="text-2xl md:text-3xl font-bold text-primary-600">24/7</p>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-1">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Book */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="w-full px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            3 Simple Steps to Book
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-3 text-blue-200">1</div>
              <p className="text-base md:text-lg">Choose your vehicle & service</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-3 text-blue-200">2</div>
              <p className="text-base md:text-lg">Select date & time</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-3 text-blue-200">3</div>
              <p className="text-base md:text-lg">Get real-time updates via WhatsApp</p>
            </div>
          </div>
          <Link to="/vehicles">
            <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4">
              Start Booking Now
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-8 md:py-12 bg-white dark:bg-gray-800">
        <div className="w-full px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-6 md:mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-3 max-w-2xl mx-auto">
            {[
              { q: 'What payment methods do you accept?', a: 'We accept cash, card, and digital payments at your doorstep.' },
              { q: 'Can I book at a specific time?', a: 'Yes! Choose your preferred time slot during booking.' },
              { q: 'How long does a service take?', a: 'Typically 30-90 minutes depending on the service package.' },
              { q: 'Do you provide a warranty?', a: 'Yes, we guarantee satisfaction with professional service quality.' },
            ].map((faq, idx) => (
              <Card key={idx} className="p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm md:text-base">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;