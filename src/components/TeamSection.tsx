import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Code2, Palette, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatedText } from './AnimatedText';
import { ScrollReveal } from './ScrollReveal';
import { StarField } from './space/StarField';

interface Founder {
  id: string;
  name: string;
  role: string;
  domain: string;
  image: string;
  icon: React.ElementType;
}

interface TeamMember {
  name: string;
  role: string;
  domain: string;
  avatar: string;
}

const founders: Founder[] = [
  {
    id: '01',
    name: 'YUVAN AVINASH',
    role: 'Co-Founder & CTO',
    domain: 'DEVELOPMENT',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    icon: Code2,
  },
  {
    id: '02',
    name: 'MIRUDHULA J',
    role: 'Co-Founder & CPO',
    domain: 'CREATIVES',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
    icon: Palette,
  },
  {
    id: '03',
    name: 'KANISK S K',
    role: 'Co-Founder & CDO',
    domain: 'PR & MANAGEMENT',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
    icon: Users,
  },
];

const teamByDomain: Record<string, TeamMember[]> = {
  DEVELOPMENT: [
    { name: 'ORION VANCE', role: 'Lead Architect', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
    { name: 'SOLOMON REID', role: 'Creative Developer', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    { name: 'SIENNA RAYS', role: 'Shader Engineer', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
    { name: 'ZAKARI MENDOZA', role: 'Systems Lead', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
    { name: 'DEVON KNIGHT', role: 'Frontend Architect', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop' },
    { name: 'HARRISON VANCE', role: 'DevOps Lead', domain: 'DEVELOPMENT', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
  ],
  CREATIVES: [
    { name: 'LYRA KALE', role: 'Head of UI', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
    { name: 'NOVA CHEN', role: '3D Motion Artist', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop' },
    { name: 'KAI THORNTON', role: 'Spatial Audio Lead', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    { name: 'ARIA VALENTINE', role: 'UX Researcher', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
    { name: 'MILO STERLING', role: 'Product Designer', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop' },
    { name: 'CHLOE BENNETT', role: 'Visual Director', domain: 'CREATIVES', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop' },
  ],
  'PR & MANAGEMENT': [
    { name: 'ATLAS MONROE', role: 'Brand Strategist', domain: 'PR & MANAGEMENT', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop' },
    { name: 'ZARA DANIELS', role: 'Copy Director', domain: 'PR & MANAGEMENT', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop' },
  ],
};

const filterOptions = ['ALL MEMBERS', 'DEVELOPMENT', 'CREATIVES', 'PR & MANAGEMENT'] as const;
type FilterOption = typeof filterOptions[number];

const allTeamMembers: TeamMember[] = [
  ...teamByDomain.DEVELOPMENT,
  ...teamByDomain.CREATIVES,
  ...teamByDomain['PR & MANAGEMENT'],
];

const CARD_WIDTH = 160;
const CARD_GAP = 12;
const STEP_CARDS = 3;
const VIEWPORT_PADDING = 48;

function getCurrentTrackX(track: HTMLDivElement): number {
  const cs = getComputedStyle(track);
  const matrix = new DOMMatrix(cs.transform);
  return matrix.m41;
}

function getTrackWidth(track: HTMLDivElement): number {
  const children = track.children;
  if (children.length === 0) return 0;
  const first = children[0] as HTMLElement;
  const last = children[children.length - 1] as HTMLElement;
  return last.offsetLeft + last.offsetWidth - first.offsetLeft;
}

function getMaxOffset(vp: HTMLDivElement, track: HTMLDivElement): number {
  const visibleWidth = vp.clientWidth - VIEWPORT_PADDING * 2;
  const tw = getTrackWidth(track);
  return Math.max(0, tw - visibleWidth);
}

export const TeamSection: React.FC = () => {
  const [hoveredFounderId, setHoveredFounderId] = useState<string | null>(null);
  const [hoveredMemberName, setHoveredMemberName] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('ALL MEMBERS');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  const filteredMembers = activeFilter === 'ALL MEMBERS'
    ? allTeamMembers
    : allTeamMembers.filter((m) => m.domain === activeFilter);

  const updateButtons = useCallback(() => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const maxOffset = getMaxOffset(vp, track);
    setCanScrollLeft(offsetRef.current > 0);
    setCanScrollRight(offsetRef.current < maxOffset - 1);
  }, []);

  const setOffset = useCallback((value: number, instant?: boolean) => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const maxOffset = getMaxOffset(vp, track);
    const clamped = Math.max(0, Math.min(value, maxOffset));
    offsetRef.current = clamped;

    if (instant) {
      track.classList.add('no-transition');
      requestAnimationFrame(() => {
        track.style.transform = `translate3d(${-clamped}px, 0, 0)`;
        requestAnimationFrame(() => {
          track.classList.remove('no-transition');
          updateButtons();
        });
      });
    } else {
      track.style.transform = `translate3d(${-clamped}px, 0, 0)`;
      updateButtons();
    }
  }, [updateButtons]);

  useEffect(() => {
    setOffset(0, true);
  }, [filteredMembers.length, setOffset]);

  useEffect(() => {
    updateButtons();
    const onResize = () => {
      setOffset(offsetRef.current, true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateButtons, setOffset]);

  const scrollLeft = () => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const currentX = getCurrentTrackX(track);
    const stepPx = STEP_CARDS * (CARD_WIDTH + CARD_GAP);
    const maxOffset = getMaxOffset(vp, track);
    const currentOffset = Math.max(0, -currentX);
    const newOffset = Math.max(0, Math.min(currentOffset - stepPx, maxOffset));
    offsetRef.current = newOffset;
    track.style.transform = `translate3d(${-newOffset}px, 0, 0)`;
    updateButtons();
  };

  const scrollRight = () => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const currentX = getCurrentTrackX(track);
    const stepPx = STEP_CARDS * (CARD_WIDTH + CARD_GAP);
    const maxOffset = getMaxOffset(vp, track);
    const currentOffset = Math.max(0, -currentX);
    const newOffset = Math.max(0, Math.min(currentOffset + stepPx, maxOffset));
    offsetRef.current = newOffset;
    track.style.transform = `translate3d(${-newOffset}px, 0, 0)`;
    updateButtons();
  };

  const handleFilter = (option: FilterOption) => {
    setActiveFilter(option);
    offsetRef.current = 0;
  };

  return (
    <section
      id="people"
      className="section-editorial overflow-hidden relative"
      style={{ backgroundColor: 'var(--bg)', paddingTop: 'clamp(2rem, 4vw, 4rem)', paddingBottom: 'clamp(2rem, 4vw, 4rem)' }}
    >
      <StarField count={30} className="opacity-30" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mb-10 lg:mb-12">
          <ScrollReveal delay={0}>
            <div className="section-label mb-6">
              <span className="label-num">05</span>
              <span className="label-divider" />
              <span>PEOPLE</span>
            </div>
          </ScrollReveal>

          <AnimatedText
            as="h2"
            text="The people behind the orbit."
            className="font-space font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em', color: 'var(--text)' }}
            delayStep={45}
          />
        </div>

        {/* ─── FOUNDERS — CHROMA GRID ─── */}
        <ScrollReveal delay={150}>
          <div className="chroma-grid">
            {founders.map((founder) => {
              const isHovered = hoveredFounderId === founder.id;
              const isAnyHovered = hoveredFounderId !== null;
              const Icon = founder.icon;

              return (
                <div
                  key={founder.id}
                  className={`chroma-card${isHovered ? ' chroma-card--active' : ''}${isAnyHovered && !isHovered ? ' chroma-card--dimmed' : ''}`}
                  onMouseEnter={() => setHoveredFounderId(founder.id)}
                  onMouseLeave={() => setHoveredFounderId(null)}
                >
                  <div className="chroma-card__image-wrap">
                    <img src={founder.image} alt={founder.name} className="chroma-card__image" loading="lazy" />
                    <div className="chroma-card__overlay" />
                    <div className="chroma-card__chroma" />
                  </div>

                  <div className="chroma-card__content">
                    <div className="chroma-card__top">
                      <span className="chroma-card__domain">{founder.domain}</span>
                      <div className="chroma-card__icon">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="chroma-card__bottom">
                      <h3 className="chroma-card__name">{founder.name}</h3>
                      <p className="chroma-card__role">{founder.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ─── MEET THE TEAM ─── */}
        <ScrollReveal delay={200}>
          <div className="meet-team-divider" />

          <div className="mb-5">
            <h3 className="meet-team-title">MEET THE TEAM</h3>
            <p className="meet-team-subtitle">
              Different skills. Different perspectives. One community.
            </p>
          </div>

          <div className="meet-team-filters">
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => handleFilter(option)}
                className={`meet-team-filter-btn${activeFilter === option ? ' meet-team-filter-btn--active' : ''}`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="meet-team-carousel" ref={viewportRef}>
            <button
              className="meet-team-nav meet-team-nav--left"
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
            >
              <ChevronLeft />
            </button>

            <div className="meet-team-grid" ref={trackRef}>
              {filteredMembers.map((member) => {
                const isHovered = hoveredMemberName === member.name;
                const isAnyHovered = hoveredMemberName !== null;

                return (
                  <div
                    key={member.name}
                    className={`team-card${isHovered ? ' team-card--active' : ''}${isAnyHovered && !isHovered ? ' team-card--dimmed' : ''}`}
                    onMouseEnter={() => setHoveredMemberName(member.name)}
                    onMouseLeave={() => setHoveredMemberName(null)}
                  >
                    <div className="team-card__image-wrap">
                      <img src={member.avatar} alt={member.name} className="team-card__image" loading="lazy" />
                      <div className="team-card__overlay" />
                    </div>
                    <div className="team-card__info">
                      <h4 className="team-card__name">{member.name}</h4>
                      <p className="team-card__role">{member.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              className="meet-team-nav meet-team-nav--right"
              onClick={scrollRight}
              disabled={!canScrollRight}
              aria-label="Scroll right"
            >
              <ChevronRight />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
