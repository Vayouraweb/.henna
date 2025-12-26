import { Sparkles, Heart, Users, Star } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Bridal Mehndi',
    description: 'Complete bridal packages with intricate, personalized designs for your special day. We create stunning designs that complement your wedding style.',
    features: ['Full hand & feet design', 'Trial session available', 'Premium quality henna', 'Custom patterns'],
  },
  {
    icon: Sparkles,
    title: 'Special Occasions',
    description: 'Beautiful mehndi designs for festivals, celebrations, and special events. Perfect for Eid, Karva Chauth, Diwali, and more.',
    features: ['Festival specials', 'Party designs', 'Quick application', 'Traditional & modern styles'],
  },
  {
    icon: Users,
    title: 'Group Bookings',
    description: 'Perfect for bridal parties, family gatherings, and corporate events. We can accommodate groups of any size with our team.',
    features: ['Multiple artists available', 'On-site service', 'Flexible scheduling', 'Group discounts'],
  },
  {
    icon: Star,
    title: 'Custom Designs',
    description: 'Create your own unique design or bring inspiration. We work with you to craft the perfect mehndi art that reflects your personality.',
    features: ['Personalized consultation', 'Unique patterns', 'Name & date incorporation', 'Portfolio sketching'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From traditional bridal designs to modern minimalist patterns, we offer a complete range of mehndi services tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-amber-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center">
                      <Icon className="text-white" size={28} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mr-3"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-amber-700 to-orange-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Book Your Appointment
          </button>
        </div>
      </div>
    </section>
  );
}
