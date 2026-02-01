import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.achievements.list.path, async (req, res) => {
    const list = await storage.getAchievements();
    res.json(list);
  });

  app.get(api.achievements.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const item = await storage.getAchievement(id);
    if (!item) {
      return res.status(404).json({ message: "Achievement not found" });
    }
    res.json(item);
  });

  // Seed data function
  async function seed() {
    const existing = await storage.getAchievements();
    if (existing.length === 0) {
      console.log("Seeding database...");
      const data = [
        {
          title: "العاصمة الإدارية الجديدة",
          description: "مدينة ذكية جديدة يتم إنشاؤها شرق القاهرة، تهدف إلى تخفيف الازدحام عن القاهرة القديمة وتكون مركزاً إدارياً واقتصادياً جديداً بمواصفات عالمية.",
          imageUrl: "/images/capital.jpg",
          category: "بنية تحتية"
        },
        {
          title: "قناة السويس الجديدة",
          description: "مشروع عملاق لزدواج المجرى الملاحي لقناة السويس، مما أدى لتقليل زمن عبور السفن وزيادة القدرة الاستيعابية للقناة وتعزيز حركة التجارة العالمية.",
          imageUrl: "/images/suez.jpg",
          category: "اقتصاد"
        },
        {
          title: "المشروع القومي للطرق",
          description: "شبكة ضخمة من الطرق والكباري الحديثة التي تربط محافظات مصر وتسهل حركة التجارة والنقل، وتقليل زمن الرحلات واستهلاك الوقود.",
          imageUrl: "/images/roads.jpg",
          category: "نقل ومواصلات"
        },
        {
          title: "المتحف المصري الكبير",
          description: "أكبر متحف أثري في العالم مخصص لحضارة واحدة، يقع بجوار أهرامات الجيزة ويضم كنوز الملك توت عنخ آمون وتراث مصر القديم.",
          imageUrl: "/images/museum.jpg",
          category: "سياحة وآثار"
        }
      ];

      for (const item of data) {
        await storage.createAchievement(item);
      }
      console.log("Database seeded successfully.");
    }
  }

  // Run seed
  seed().catch(console.error);

  return httpServer;
}
