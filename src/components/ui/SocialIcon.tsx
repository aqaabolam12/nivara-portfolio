"use client";

import {
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Send,
  Youtube,
  Mail,
  Globe,
  LucideIcon,
} from "lucide-react";

// نگاشت کلید آیکون به کامپوننت lucide
const ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  telegram: Send,
  youtube: Youtube,
  mail: Mail,
  email: Mail,
  website: Globe,
};

export function SocialIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name?.toLowerCase()] ?? Globe;
  return <Icon className={className} />;
}
