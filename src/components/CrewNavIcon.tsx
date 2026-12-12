import {
  CalendarDays,
  Factory,
  Mail,
  Search,
  BadgeDollarSign,
  UserRound,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";
import { POST_JOB_HREF } from "./site-nav";

const icons: Record<string, LucideIcon> = {
  "/jobs": Search,
  "/plants": Factory,
  "/signup/job-seeker": UserRound,
  "/outages": CalendarDays,
  [POST_JOB_HREF]: BriefcaseBusiness,
  "/pricing": BadgeDollarSign,
  "/contact": Mail,
};

export function CrewNavIcon({ href }: { href: string }) {
  const Icon = icons[href];
  return Icon ? (
    <span aria-hidden="true" className="crew-nav-icon">
      <Icon size={19} strokeWidth={1.9} />
    </span>
  ) : null;
}
