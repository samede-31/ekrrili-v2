import type { IconName } from "../components/Icons";

export interface CategoryInfo {
  key: string;
  iconName: IconName;
}

export const categories: CategoryInfo[] = [
  { key: "category.vehicles", iconName: "car" },
  { key: "category.construction", iconName: "construction" },
  { key: "category.cameras", iconName: "camera" },
  { key: "category.camping", iconName: "tent" },
  { key: "category.party", iconName: "party" },
  { key: "category.electronics", iconName: "electronics" },
  { key: "category.household", iconName: "home" },
  { key: "category.realestate", iconName: "building" },
  { key: "category.other", iconName: "package" },
];
