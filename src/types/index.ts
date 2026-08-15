export interface PlanetMilestone {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  framePercent: number; // 0 to 100 percentage range along the solar canvas
  color: string;
  iconName: string;
}

export interface ServiceCapability {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
  featuredVisual: string;
}

export interface WorkProject {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  metrics: string;
  year: string;
  client: string;
  link?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  avatar: string;
  orbitAngle: number;
}
