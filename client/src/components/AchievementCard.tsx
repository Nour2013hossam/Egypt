import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { Achievement } from "@/hooks/use-achievements";

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

export function AchievementCard({ achievement, index }: AchievementCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={achievement.imageUrl}
          alt={achievement.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      </div>

      <div className="absolute bottom-0 right-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="mb-2 inline-flex items-center rounded-full bg-accent/90 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-sm">
          {achievement.category}
        </div>
        <h3 className="mb-2 text-2xl font-bold text-white leading-tight">
          {achievement.title}
        </h3>
        <p className="mb-4 text-sm text-gray-200 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          {achievement.description}
        </p>
        
        <Link href={`/achievement/${achievement.id}`} className="inline-flex items-center gap-2 text-white font-medium hover:text-accent transition-colors opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
          اقرأ المزيد <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
