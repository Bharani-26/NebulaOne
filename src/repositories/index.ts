import { siteConfig } from "@/config/site";
import { mockRepositories } from "./mock-repositories";
import type { NebulaRepositories } from "./interfaces";

/**
 * Single entry point for data access across NebulaOne.
 * When Supabase integration is added, switch on siteConfig.dataProvider
 * and return supabaseRepositories instead.
 */
export function getRepositories(): NebulaRepositories {
  if (siteConfig.dataProvider === "supabase") {
    // Future: return supabaseRepositories;
    return mockRepositories;
  }
  return mockRepositories;
}

export * from "./interfaces";
export { mockRepositories };
