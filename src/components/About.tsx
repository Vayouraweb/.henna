import { Award, Clock, Smile, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Smile, number: '500+', label: 'Happy Clients' },
  { icon: Clock, number: '5+', label: 'Years Experience' },
  { icon: Award, number: '100%', label: 'Natural Henna' },
  { icon: TrendingUp, number: '1000+', label: 'Designs Created' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
              About Henna by Anjali
            </h2>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Welcome to Henna by Anjali, where every design tells a story. I'm Anjali, a passionate mehndi artist dedicated to bringing the timeless art of henna to life with contemporary flair.
              </p>
              <p>
                With years of experience and a deep respect for tradition, I specialize in creating intricate designs that blend cultural heritage with modern aesthetics. Whether it's your wedding day, a festive celebration, or any special occasion, I pour my heart into every stroke.
              </p>
              <p>
                I use only premium quality, 100% natural henna to ensure beautiful, long-lasting designs that are safe for your skin. Each creation is personalized to reflect your unique style and story.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full mb-3">
                      <Icon className="text-amber-700" size={24} />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg"
                alt="Mehndi Artist at Work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-gradient-to-br from-orange-300 to-amber-400 rounded-2xl -z-10"></div>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 md:p-12 border border-amber-200">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Why Choose Henna by Anjali?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-3xl">🌿</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">100% Natural</h4>
              <p className="text-gray-600">Only premium, chemical-free henna for safe, beautiful results</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-3xl">✨</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Unique Designs</h4>
              <p className="text-gray-600">Personalized patterns that reflect your style and personality</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-3xl">💝</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Professional Service</h4>
              <p className="text-gray-600">Punctual, hygienic, and dedicated to your satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
