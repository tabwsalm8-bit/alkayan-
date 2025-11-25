import { Armchair, DoorOpen, ChefHat, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const services = [
  {
    id: 'furniture',
    title: 'أثاث مخصص',
    titleEn: 'Custom Furniture',
    description: 'قطع أثاث فريدة مصممة حسب مواصفاتك الخاصة. من الأناقة الكلاسيكية إلى البساطة المعاصرة، نصنع أثاثاً يترك انطباعاً.',
    descriptionEn: 'Bespoke furniture pieces designed to your exact specifications. From classic elegance to contemporary minimalism, we create furniture that makes a statement.',
    icon: Armchair,
    image: 'https://images.unsplash.com/photo-1638885930125-85350348d266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MTQxNjAzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'مجموعات غرف المعيشة | Living room sets',
      'أثاث غرف النوم | Bedroom furniture',
      'مكاتب ومكتبات | Office & study',
      'تنجيد مخصص | Custom upholstery'
    ]
  },
  {
    id: 'doors',
    title: 'أبواب فاخرة',
    titleEn: 'Premium Doors',
    description: 'أبواب مصنوعة بحرفية عالية تجمع بين الأمان والوظائف والجماليات. اجعل مدخلك لا يُنسى مع حلول أبوابنا المخصصة.',
    descriptionEn: 'Expertly crafted doors that combine security, functionality, and aesthetics. Make your entrance unforgettable with our custom door solutions.',
    icon: DoorOpen,
    image: 'https://images.unsplash.com/photo-1758384077439-8282cc397b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZG9vcnMlMjBlbnRyYW5jZXxlbnwxfHx8fDE3NjE0Mzg3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'أبواب المدخل | Entrance doors',
      'أبواب داخلية | Interior doors',
      'أنظمة منزلقة | Sliding systems',
      'أبواب أمنية | Security doors'
    ]
  },
  {
    id: 'kitchens',
    title: 'مطابخ راقية',
    titleEn: 'Luxury Kitchens',
    description: 'حلول مطابخ متكاملة تجمع بين الوظائف العملية والفخامة. نصمم ونركب مطابخ جميلة ومريحة في نفس الوقت.',
    descriptionEn: 'Complete kitchen solutions that blend functionality with luxury. We design and install kitchens that are as beautiful as they are practical.',
    icon: ChefHat,
    image: 'https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwbHV4dXJ5fGVufDF8fHx8MTc2MTQwMjEzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    features: [
      'مطابخ عصرية | Modern kitchens',
      'تصاميم كلاسيكية | Classic designs',
      'تخزين ذكي | Smart storage',
      'أجهزة راقية | Premium appliances'
    ]
  }
];

export function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" dir="rtl">
          <span className="text-[#8B7355] tracking-wider uppercase">خدماتنا | Our Services</span>
          <h2 className="mt-4 mb-4">
            ما نقدمه
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            من المفهوم إلى الإكمال، نقدم حلولاً مخصصة استثنائية مصممة لأسلوب حياتك وتفضيلاتك الجمالية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6" dir="rtl">
                  <div className="w-12 h-12 bg-[#F5E6D3] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-[#8B7355]" size={24} />
                  </div>
                  <h3 className="mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-neutral-700 text-sm">
                        <div className="w-1.5 h-1.5 bg-[#8B7355] rounded-full ml-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className="text-[#8B7355] hover:text-[#6F5C44] p-0 h-auto"
                    onClick={scrollToContact}
                  >
                    اعرف المزيد <ArrowRight className="mr-2 rotate-180" size={16} />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
