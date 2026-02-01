import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 border-t-4 border-accent">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-xl">
                م
              </div>
              <h3 className="text-2xl font-bold font-tajawal">الجمهورية الجديدة</h3>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-sm">
              توثيق لأهم المشروعات القومية والإنجازات التي تشهدها مصر في العصر الحديث، نحو بناء مستقبل مشرق للأجيال القادمة.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-tajawal mb-4 text-accent">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-accent transition-colors">الرئيسية</a></li>
              <li><a href="#achievements" className="hover:text-accent transition-colors">المشروعات القومية</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">خريطة الإنجازات</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">عن الموقع</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-tajawal mb-4 text-accent">تواصل معنا</h4>
            <p className="text-primary-foreground/70 mb-2">القاهرة، جمهورية مصر العربية</p>
            <p className="text-primary-foreground/70">info@egypt-achievements.eg</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 mt-8 text-center">
          <p className="text-lg font-bold flex items-center justify-center gap-2">
            تحيا مصر <Heart className="w-5 h-5 text-accent fill-accent animate-pulse" />
          </p>
          <p className="text-sm text-primary-foreground/50 mt-2">
            © {new Date().getFullYear()} جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
