import type { CartItem, CustomerOrderDetails, BulkEnquiryForm } from '../types';
import { BRAND } from '../data/brand';

export function buildOrderBagWhatsAppMessage(
  items: CartItem[],
  details: CustomerOrderDetails
): string {
  const productLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.nameEn} (${item.nameTe})\n   - Selected Weight/Pack: ${item.pack}\n   - Quantity: ${item.quantity}`
    )
    .join('\n');

  const addressLine =
    details.orderType === 'Delivery'
      ? details.deliveryAddress.trim() || 'Not provided'
      : 'Store Pickup (M-AG 638, Near KPHB Temple Bus Stop, KPHB Colony, Hyderabad)';

  const instructionsLine =
    details.specialInstructions.trim() || 'None';

  return [
    'Hello Srirangam Home Foods!',
    '',
    'I would like to enquire about the following products:',
    '',
    `Customer Name: ${details.customerName.trim()}`,
    `Phone Number: ${details.phoneNumber.trim()}`,
    `Order Type: ${details.orderType}`,
    '',
    'Products:',
    productLines,
    '',
    `Special Instructions: ${instructionsLine}`,
    `Delivery Address: ${addressLine}`,
    '',
    'Please share the availability and total price.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildBulkEnquiryWhatsAppMessage(
  form: BulkEnquiryForm
): string {
  return [
    'Hello Srirangam Home Foods!',
    '',
    'I would like to submit a Bulk / Festival Order Enquiry:',
    '',
    `Full Name: ${form.fullName.trim()}`,
    `Phone Number: ${form.phoneNumber.trim()}`,
    `Email: ${form.email.trim() || 'Not provided'}`,
    `Occasion: ${form.occasion.trim()}`,
    `Required Products: ${form.requiredProducts.trim()}`,
    `Approximate Quantity: ${form.approximateQuantity.trim()}`,
    `Preferred Pickup/Delivery: ${form.fulfillmentType}`,
    `Message: ${form.message.trim() || 'None'}`,
    '',
    'Please share the availability, preparation timeline, and price details.',
    '',
    'Thank you!',
  ].join('\n');
}

export function getWhatsAppShareUrl(message?: string): string {
  if (!message) {
    return BRAND.whatsappUrl;
  }
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
