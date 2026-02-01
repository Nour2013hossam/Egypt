import { useRoute } from "wouter";
import { useAchievement } from "@/hooks/use-achievements";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Loader2, ArrowRight, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function AchievementDetail() {
  const [, params] = useRoute("/achievement/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: achievement, isLoading, error } = useAchievement(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-accent" />
        </div>
      </div>
    );
  }

  if (error || !achievement) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
          <h2 className="text-2xl font-bold text-primary mb-4">لم يتم العثور على المشروع</h2>
          <Link href="/" className="text-accent hover:underline flex items-center gap-2">
            <ArrowRight size={16} /> العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-cairo" dir="rtl">
      <Navigation />

      <article>
        {/* Banner Image */}
        <div className="h-[50vh] relative overflow-hidden bg-primary">
          <img 
            src={achievement.imageUrl} 
            alt={achievement.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          
          <div className="absolute bottom-0 w-full container mx-auto px-4 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block px-3 py-1 bg-accent text-primary font-bold rounded-full text-sm mb-4">
                {achievement.category}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold font-tajawal text-primary leading-tight drop-shadow-sm">
                {achievement.title}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="prose prose-lg prose-headings:font-tajawal prose-headings:text-primary max-w-none"
              >
                <div className="text-xl leading-relaxed text-foreground/80 font-medium mb-8 p-6 bg-secondary/30 rounded-2xl border-r-4 border-accent">
                  {achievement.description}
                </div>
                
                {/* Simulated extended content since we only have description from DB */}
                <h3>تفاصيل المشروع</h3>
                <p>
                  يعد هذا المشروع نقلة نوعية في مجال {achievement.category}، حيث يهدف إلى تعزيز البنية التحتية وتوفير فرص عمل جديدة، مما يساهم في دفع عجلة الاقتصاد الوطني. تم تنفيذه بأعلى المعايير العالمية لضمان الاستدامة والكفاءة.
                </p>
                <p>
                  يأتي هذا الإنجاز ضمن سلسلة من المشروعات القومية التي أطلقتها الدولة المصرية لبناء "الجمهورية الجديدة"، والتي ترتكز على تحديث كافة قطاعات الدولة والارتقاء بحياة المواطنين.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                  <div className="rounded-xl overflow-hidden shadow-lg h-64">
                     <img src={achievement.imageUrl} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Detail 1" />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-lg h-64">
                     <img src="https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&q=80" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Detail 2" />
                  </div>
                </div>

                <h3>الأهمية الاقتصادية</h3>
                <p>
                  يساهم المشروع في جذب الاستثمارات الأجنبية والمحلية، ويعزز من مكانة مصر كمركز إقليمي رائد. كما يوفر آلاف فرص العمل المباشرة وغير المباشرة للشباب المصري.
                </p>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-card rounded-xl p-6 shadow-lg border border-border/50">
                  <h3 className="text-xl font-bold font-tajawal mb-4 text-primary">معلومات سريعة</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-border/50">
                      <Calendar className="text-accent w-5 h-5" />
                      <div>
                        <span className="block text-xs text-muted-foreground">تاريخ الافتتاح</span>
                        <span className="font-medium">2023</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pb-3 border-b border-border/50">
                      <MapPin className="text-accent w-5 h-5" />
                      <div>
                        <span className="block text-xs text-muted-foreground">الموقع</span>
                        <span className="font-medium">جمهورية مصر العربية</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Link href="/" className="block w-full py-4 bg-primary text-primary-foreground text-center font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg">
                  العودة للرئيسية
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
