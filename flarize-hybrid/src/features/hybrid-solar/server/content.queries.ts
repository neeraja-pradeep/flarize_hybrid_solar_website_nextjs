import 'server-only';
import type {
  Benefit,
  ComparisonRow,
  LifeMoment,
  Project,
  ServiceArea,
  Stat,
  SupportService,
} from '../schemas/content.schema';
import {
  BENEFITS,
  COMPARISON_ROWS,
  LIFE_MOMENTS,
  PROJECTS,
  SERVICE_AREA,
  STATS,
  SUPPORT_SERVICES,
} from './content.fixtures';

// Data access for the hybrid solar page. Each function returns static
// fixtures today. To go live, swap the body for a typed API call, e.g.
//   return apiFetch('/projects?segment=hybrid', {
//     schema: ProjectSchema.array(),
//     next: { tags: [CONTENT_TAGS.projects], revalidate: 3600 },
//   });
// Components and the page do not change.

export const CONTENT_TAGS = {
  stats: 'content:stats',
  projects: 'content:projects',
  serviceArea: 'content:service-area',
} as const;

export async function getCompanyStats(): Promise<Stat[]> {
  return STATS;
}

export async function getHybridBenefits(): Promise<Benefit[]> {
  return BENEFITS;
}

export async function getLifeMoments(): Promise<LifeMoment[]> {
  return LIFE_MOMENTS;
}

export async function getSystemComparison(): Promise<ComparisonRow[]> {
  return COMPARISON_ROWS;
}

export async function getHybridProjects(): Promise<Project[]> {
  return PROJECTS;
}

export async function getSupportServices(): Promise<SupportService[]> {
  return SUPPORT_SERVICES;
}

export async function getServiceArea(): Promise<ServiceArea> {
  return SERVICE_AREA;
}
