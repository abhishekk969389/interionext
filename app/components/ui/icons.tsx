import type { IconType } from "react-icons";
import {
  LuRuler,
  LuSofa,
  LuHammer,
  LuHeartHandshake,
  LuArrowRight,
  LuArrowLeft,
  LuArrowUpRight,
  LuChevronLeft,
  LuChevronRight,
  LuQuote,
  LuPhone,
  LuMail,
  LuMapPin,
  LuSend,
  LuCircleCheck,
  LuPhoneCall,
} from "react-icons/lu";
import {
  FaPlay,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaBehance,
} from "react-icons/fa6";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import {
  PiHouseLine,
  PiBuildings,
  PiCookingPot,
  PiPencilRuler,
  PiPaintRoller,
  PiArmchair,
  PiStorefront,
  PiBed,
} from "react-icons/pi";

export const iconMap: Record<string, IconType> = {
  LuRuler,
  LuSofa,
  LuHammer,
  LuHeartHandshake,
  LuArrowRight,
  LuArrowLeft,
  LuArrowUpRight,
  LuChevronLeft,
  LuChevronRight,
  LuQuote,
  LuPhone,
  LuMail,
  LuMapPin,
  LuSend,
  LuCircleCheck,
  LuPhoneCall,
  FaPlay,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaBehance,
  HiMenuAlt3,
  HiX,
  PiHouseLine,
  PiBuildings,
  PiCookingPot,
  PiPencilRuler,
  PiPaintRoller,
  PiArmchair,
  PiStorefront,
  PiBed,
};

export function getIcon(name: string): IconType {
  return iconMap[name] ?? LuArrowRight;
}
