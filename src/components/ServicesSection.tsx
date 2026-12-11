import React from 'react';
import { Globe, Cpu, TrendingUp, Lightbulb, Users, ArrowUpRight, RotateCw } from 'lucide-react';
import { FlipCard } from './FlipCard';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      num: '01',
      title: 'Web Development',
      icon: Globe,
      tag: 'Code & Web',
      description:
        'Fast, responsive commercial websites engineered for speed, clarity, and direct client conversion.',
      deliverables: ['Responsive Web Apps', 'SEO & Speed Optimization', 'Lead & Booking Flows'],
    },
    {
      num: '02',
      title: 'Technology & Innovation',
      icon: Cpu,
      tag: 'Hardware & AI',
      description:
        'Bridging embedded software, robotics sensors, and AI workflows to solve physical and digital bottlenecks.',
      deliverables: ['Robotics Prototyping', 'Sensor & Circuit Wiring', 'AI Workflow Automation'],
    },
    {
      num: '03',
      title: 'Digital Entrepreneurship',
      icon: TrendingUp,
      tag: 'Business & Growth',
      description:
        'Turning digital products into credible brand storefronts that drive real customer trust and inquiries.',
      deliverables: ['Digital Brand Identity', 'Conversion Funnels', 'Commercial Positioning'],
    },
    {
      num: '04',
      title: 'Creative Thinking',
      icon: Lightbulb,
      tag: 'Strategy & Ideation',
      description:
        'Approaching technical and business problems from first principles to craft clean, practical solutions.',
      deliverables: ['First-Principles Design', 'Rapid Prototyping', 'User-Centric Flows'],
    },
    {
      num: '05',
      title: 'Collaboration & Leadership',
      icon: Users,
      tag: 'Team & Competition',
      description:
        'Executing under tight competition clocks alongside multi-disciplinary engineering and creative teams.',
      deliverables: ['Tournament Execution', 'Cross-Team Alignment', 'Live Troubleshooting'],
    },
  ];

  return (
    <section id="services" className="py-24 border-t border-slate-900 bg-slate-950/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline-Only Section Header */}
        <div className="space-y-2 mb-14">
          <p className="text-xs uppercase font-mono tracking-widest text-amber-400">02. WHAT I DO</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Interdisciplinary Capabilities.{' '}
            <span className="font-editorial italic font-semibold text-amber-300 text-[1.08em]">
              Real-World Execution.
            </span>
          </h2>
        </div>

        {/* 5 Flip Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FlipCard
                key={service.title}
                flipDelayMs={index * 110}
                minHeightClass="min-h-[245px]"
                ariaLabel={`Flip ${service.title} card`}
                front={
                  <div className="h-full p-7 rounded-2xl border border-slate-800 bg-slate-900/75 hover:border-amber-400/40 transition-colors flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-amber-400 font-semibold">
                        {service.num} · {service.tag}
                      </span>
                      <div className="p-2.5 rounded-xl bg-slate-800 text-amber-400">
                        <Icon size={20} />
                      </div>
                    </div>

                    <div className="space-y-3 pt-6">
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                        <RotateCw size={11} className="text-amber-400/80" />
                        <span>Scroll or tap for details</span>
                      </p>
                    </div>
                  </div>
                }
                back={
                  <div className="h-full p-7 rounded-2xl border border-amber-400/35 bg-slate-900 shadow-xl flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-amber-300">{service.title}</h3>
                        <RotateCw size={13} className="text-slate-500" />
                      </div>

                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-300 pt-1">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="font-mono text-slate-400">{service.tag}</span>
                      <a
                        href="#projects"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold whitespace-nowrap"
                      >
                        <span>View Work</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                }
              />
            );
          })}
        </div>

      </div>
    </section>
  );
};
