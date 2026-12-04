import data from "./interionext.json";

export type RawInterioNestData = typeof data;

export interface SectionProps<T> {
  data: T;
}

const sec = data.InterioNest.sections;

export type InterioNestBrandData = typeof sec.Brand.variants.InterioNestBrand1;
export type InterioNestHeaderData = typeof sec.Header.variants.InterioNestHeader1;
export type InterioNestBannerData = typeof sec.Banner.variants.InterioNestBanner1;
export type InterioNestAboutData = typeof sec.AboutSection.variants.InterioNestAbout1;
export type InterioNestServicesData = typeof sec.Services.variants.InterioNestServices1;
export type InterioNestProjectsData = typeof sec.Projects.variants.InterioNestProjects1;
export type InterioNestTeamData = typeof sec.Team.variants.InterioNestTeam1;
export type InterioNestTestimonialData = typeof sec.Testimonial.variants.InterioNestTestimonial1;
export type InterioNestContactData = typeof sec.Contact.variants.InterioNestContact1;
export type InterioNestFooterData = typeof sec.Footer.variants.InterioNestFooter1;

export const site = {
  brand: sec.Brand.variants.InterioNestBrand1,
  navbar: sec.Header.variants.InterioNestHeader1,
  banner: sec.Banner.variants.InterioNestBanner1,
  about: sec.AboutSection.variants.InterioNestAbout1,
  services: sec.Services.variants.InterioNestServices1,
  projects: sec.Projects.variants.InterioNestProjects1,
  team: sec.Team.variants.InterioNestTeam1,
  testimonial: sec.Testimonial.variants.InterioNestTestimonial1,
  contact: sec.Contact.variants.InterioNestContact1,
  footer: sec.Footer.variants.InterioNestFooter1,
};

export default data;
