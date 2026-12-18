export type Language = 'en' | 'te';

export type MainCategoryId =
  | 'all'
  | 'traditional-sweets'
  | 'regional-sweets'
  | 'hot-items'
  | 'evening-snacks'
  | 'other-specials'
  | 'drinks-dry-fruits';

export type SubCategoryId =
  | 'traditional-sweets'
  | 'regional-sweets'
  | 'hot-items'
  | 'evening-snacks'
  | 'other-specials'
  | 'drinks'
  | 'dry-fruits';

export interface Product {
  id: string;
  catalogNumber?: string;
  nameEn: string;
  nameTe: string;
  category: Exclude<MainCategoryId, 'all'>;
  subCategory: SubCategoryId;
  descriptionEn: string;
  descriptionTe: string;
  packOptions: string[];
  defaultPack: string;
  prices?: Record<string, number>;
  image: string;
  isPlaceholderImage: boolean;
  featured?: boolean;
  noteEn?: string;
  noteTe?: string;
}

export interface FeaturedCategory {
  id: SubCategoryId;
  mainCategory: Exclude<MainCategoryId, 'all'>;
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  image: string;
  itemCountLabelEn: string;
  itemCountLabelTe: string;
}

export interface CartItem {
  key: string; // `${productId}__${pack}`
  productId: string;
  nameEn: string;
  nameTe: string;
  pack: string;
  quantity: number;
  unitPrice?: number;
  image: string;
}

export type OrderType = 'Delivery' | 'Store Pickup';

export interface CustomerOrderDetails {
  customerName: string;
  phoneNumber: string;
  orderType: OrderType;
  deliveryAddress: string;
  specialInstructions: string;
}

export interface BulkEnquiryForm {
  fullName: string;
  phoneNumber: string;
  email: string;
  occasion: string;
  requiredProducts: string;
  approximateQuantity: string;
  fulfillmentType: OrderType;
  message: string;
}
