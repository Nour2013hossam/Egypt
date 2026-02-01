import { useAchievements } from "@/hooks/use-achievements";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AchievementCard } from "@/components/AchievementCard";
import { motion } from "framer-motion";
import { Loader2, ArrowDown, Building2, Ship, Route, Landmark } from "lucide-react";

export default function Home() {
  const { data: achievements, isLoading, error } = useAchievements();

  // Custom static stats for visual impact
  const stats = [
    { label: "مشروع قومي", value: "+5000", icon: Building2 },
    { label: "كيلومتر طرق", value: "+7000", icon: Route },
    { label: "مدن جديدة", value: "30", icon: Landmark },
    { label: "موانئ مطورة", value: "15", icon: Ship },
  ];

  return (
    <div className="min-h-screen bg-background font-cairo" dir="rtl">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-primary text-white">
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80')] bg-cover bg-center bg-fixed"
          style={{ backgroundBlendMode: 'overlay' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-background z-10" />
        
        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-accent/20 border border-accent/40 text-accent text-sm font-bold mb-6 backdrop-blur-md">
              الجمهورية الجديدة: حلم يتحقق
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-tajawal mb-6 leading-tight">
              إنجازات تبني <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">المستقبل</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed">
              مسيرة تنمية شاملة في كل ربوع مصر، من العاصمة الإدارية إلى مشروعات الطاقة، لنصنع غداً يليق بتاريخنا.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#achievements" 
                className="px-8 py-4 bg-accent hover:bg-accent/90 text-primary font-bold rounded-xl shadow-lg shadow-accent/20 transition-all hover:scale-105"
              >
                استكشف المشروعات
              </a>
              <a 
                href="#vision" 
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl border border-white/20 transition-all"
              >
                رؤية 2030
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce"
        >
          <ArrowDown className="text-white/50 w-8 h-8" />
        </motion.div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-white relative z-30 -mt-20 container mx-auto px-4">
        <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto w-12 h-12 mb-4 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                <stat.icon size={24} />
              </div>
              <div className="text-4xl font-bold text-primary font-tajawal mb-1">{stat.value}</div>
              <div className="text-muted-foreground text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements Grid */}
      <section id="achievements" className="py-24 bg-background hero-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-primary font-tajawal mb-4">
              أبرز المشروعات القومية
            </h2>
            <div className="h-1.5 w-24 bg-accent mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              تتنوع المشروعات القومية لتشمل كافة القطاعات الحيوية، مما يعكس رؤية شاملة للنهوض بالدولة المصرية.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 animate-spin text-accent" />
            </div>
          ) : error ? (
            <div className="text-center text-destructive p-8 bg-destructive/5 rounded-xl border border-destructive/20">
              حدث خطأ أثناء تحميل البيانات. يرجى المحاولة لاحقاً.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {achievements?.map((achievement, index) => (
                <AchievementCard 
                  key={achievement.id} 
                  achievement={achievement} 
                  index={index} 
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 skew-x-12 transform origin-top" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold font-tajawal mb-6">
                رؤية مصر 2030
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed mb-6">
                استراتيجية وطنية تمثل خارطة طريق لتحقيق التنمية المستدامة، وتهدف إلى الارتقاء بجودة حياة المواطن المصري وتحسين مستوى معيشته.
              </p>
              <ul className="space-y-4">
                {[
                  "جودة الحياة والارتقاء بالمستوى المعيشي",
                  "العدالة والاندماج الاجتماعي",
                  "اقتصاد قوي وتنافسي ومتنوع",
                  "المعرفة والابتكار والبحث العلمي"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2">
              <div className="relative rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
                <img 
                  src="https://pixabay.com/get/gbcf5781a93d345e756e746cb12b60ae6f334fa7dc6987d3ff181e7acd98db2b8115e77084c93d9862f593dc68be3ce59f95b035cc0b50a1fc72fd5577b56a0ec_1280.jpg" 
                  alt="Vision 2030" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
