import {
  BarChart3,
  Bot,
  ChartNoAxesCombined,
  FileText,
  Gauge,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  PenTool,
  RefreshCcw
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";

const services = [
  {
    icon: Megaphone,
    title: "Meta Ads Strategy & Management",
    description: "Audience, offer, creative, and campaign structure built for qualified inquiries."
  },
  {
    icon: MousePointerClick,
    title: "Lead Generation Campaigns",
    description: "Focused campaigns that turn cold attention into measurable business opportunities."
  },
  {
    icon: FileText,
    title: "Conversion-Focused Landing Pages",
    description: "Clear pages that reduce doubt, build trust, and move visitors toward action."
  },
  {
    icon: PenTool,
    title: "Social Media Content Strategy",
    description: "Content pillars and posting direction that make your expertise easier to understand."
  },
  {
    icon: Bot,
    title: "Brand Positioning",
    description: "Sharper messaging so buyers immediately understand why your business is different."
  },
  {
    icon: RefreshCcw,
    title: "Retargeting Campaigns",
    description: "Bring back warm prospects with proof, reminders, and stronger buying reasons."
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Lead Funnels",
    description: "Low-friction lead paths that help prospects start a real conversation quickly."
  },
  {
    icon: Gauge,
    title: "Website Optimization",
    description: "Improve speed, clarity, calls-to-action, and trust signals across key pages."
  },
  {
    icon: BarChart3,
    title: "Performance Tracking & Reporting",
    description: "Readable reporting that connects marketing activity to business outcomes."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Organic Growth Strategy",
    description: "Sustainable visibility through content, search intent, credibility, and consistency."
  }
];

export function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Services"
          title="Everything your growth system needs, without disconnected marketing noise."
          description="Each service is designed to support one outcome: more of the right people discovering, trusting, and contacting your business."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
