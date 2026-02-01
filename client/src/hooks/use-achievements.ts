import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Ensure schema is imported or define a local type if strict typing is needed for UI
// Using the schema inferred types from @shared/routes
export type Achievement = z.infer<typeof api.achievements.list.responses[200]>[number];

export function useAchievements() {
  return useQuery({
    queryKey: [api.achievements.list.path],
    queryFn: async () => {
      const res = await fetch(api.achievements.list.path);
      if (!res.ok) throw new Error("Failed to fetch achievements");
      // Validate with Zod schema
      return api.achievements.list.responses[200].parse(await res.json());
    },
  });
}

export function useAchievement(id: number) {
  return useQuery({
    queryKey: [api.achievements.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.achievements.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch achievement");
      return api.achievements.get.responses[200].parse(await res.json());
    },
  });
}
