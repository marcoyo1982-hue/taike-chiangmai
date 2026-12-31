import { facebookGuides } from "./facebook-guides";
import doubleParking from "./thai-double-parking";
import helmet from "./helmet";
import flowerOfferings from "./thailand-flower-offerings-guide";
import costOfLiving from "./chiangmai-cost-of-living-real-budget";
import breakfast from "./chiang-mai-breakfast";
import hotFoodPlasticBags from "./hot-food-plastic-bags";
import chiangmaiChange from "./chiangmai-change";
import chiangmaiRedTruck from "./chiangmai-red-truck";
import chiangMaiPropertyGuide from "./chiang-mai-property-guide";
import astraLivingCircle from "./astra-wellnest-mahidol-living-circle";

export const life = [
  astraLivingCircle,
  chiangMaiPropertyGuide,
  ...facebookGuides,
  doubleParking,
  flowerOfferings,
  costOfLiving,
  hotFoodPlasticBags,
  breakfast,
  helmet,
  chiangmaiChange,
  chiangmaiRedTruck,
];
