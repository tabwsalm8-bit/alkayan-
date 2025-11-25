import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, ChefHat, DoorOpen, Armchair } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const categories = [
  {
    id: 'kitchens',
    title: 'مطابخ راقية',
    description: 'حلول مطابخ متكاملة تجمع بين الوظائف العملية والفخامة',
    icon: ChefHat,
    image: 'https://images.unsplash.com/photo-1639405069836-f82aa6dcb900?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwbHV4dXJ5fGVufDF8fHx8MTc2MTQwMjEzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    link: '/kitchens'
  },
  {
    id: 'doors',
    title: 'أبواب فاخرة',
    description: 'أبواب مصنوعة بحرفية عالية تجمع بين الأمان والجمال',
    icon: DoorOpen,
    image: 'https://images.unsplash.com/photo-1758384077439-8282cc397b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZG9vcnMlMjBlbnRyYW5jZXxlbnwxfHx8fDE3NjE0Mzg3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    link: '/doors'
  },
  {
    id: 'furniture',
    title: 'أثاث مخصص',
    description: 'قطع أثاث فريدة مصممة حسب مواصفاتك الخاصة',
    icon: Armchair,
    image: 'https://images.unsplash.com/photo-1638885930125-85350348d266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MTQxNjAzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    link: '/furniture'
  }
];

export function HomePage() {
  const scrollToCategories = () => {
    const element = document.getElementById('categories');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1581784878214-8d5596b98a01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NjM5ODg5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center" dir="rtl">
          <div className="max-w-3xl">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-[#8B7355]/20 border border-[#8B7355]/50 text-[#8B7355] rounded-full">
                تصميم فاخر مخصص
              </span>
            </div>
            <h1 className="text-white mb-6">
              نصنع الأناقة الخالدة
              <span className="block mt-2 text-[#8B7355]">للأثاث الراقي والتصميم المخصص</span>
            </h1>
            <p className="text-xl text-neutral-200 mb-8 max-w-2xl">
              الكيان متخصص في الأثاث والأبواب والمطابخ المخصصة التي تحول المساحات إلى تحف فنية. 
              كل قطعة مصنوعة بدقة متناهية لتعكس رؤيتك الفريدة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToCategories}
                size="lg"
                className="bg-[#8B7355] hover:bg-[#6F5C44] text-white px-8"
              >
                اكتشف منتجاتنا
              </Button>
            </div>
          </div>
        </div>

        <button
          onClick={scrollToCategories}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-8 text-neutral-800">
            مرحباً بكم في الكيان
          </h2>
          <p className="text-xl leading-relaxed text-neutral-700 mb-6" dir="rtl">
            حيث يلتقي الإبداع بالحرفية لنصنع لكم منتجات تجمع بين الجمال، المتانة، والدقة في التفاصيل.
          </p>
          <p className="text-xl leading-relaxed text-neutral-600" dir="rtl">
            منذ تأسيسنا، التزمنا بتقديم حلول عصرية للأثاث والأبواب والنوافذ، تناسب كل الأذواق وتواكب أحدث الاتجاهات في عالم التصميم والديكور.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir="rtl">
          <div className="text-center mb-16">
            <span className="text-[#8B7355] tracking-wider uppercase">منتجاتنا</span>
            <h2 className="mt-4 mb-4">
              استكشف مجموعاتنا
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              اكتشف فئاتنا الرئيسية الثلاث من الحلول المصنوعة خصيصًا لمنزلك
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6" dir="rtl">
                    <div className="w-12 h-12 bg-[#8B7355]/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-[#8B7355]" size={24} />
                    </div>
                    <h3 className="mb-2">
                      {category.title}
                    </h3>
                    <p className="text-neutral-600 mb-6">{category.description}</p>
                    <Link to={category.link}>
                      <Button variant="ghost" className="text-[#8B7355] hover:text-[#6F5C44] p-0 h-auto group">
                        عرض المجموعة <ArrowRight className="mr-2 group-hover:-translate-x-1 transition-transform rotate-180" size={16} />
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#8B7355]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" dir="rtl">
          <p className="text-xl text-neutral-50 mb-8">
            دعنا نناقش رؤيتك ونصنع شيئًا استثنائيًا معًا. 
            فريقنا مستعد لتحويل أفكارك إلى واقع بحرفية استثنائية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-[#8B7355] hover:bg-neutral-100 px-8">
                احجز استشارة مجانية
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}