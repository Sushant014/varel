export const catalogIsSample = true;

export const foodLabelTemplate = {
  ingredients: "",
  allergenDeclaration: "",
  nutritionInformation: "",
  vegNonVegMark: "",
  netQuantity: "",
  mrp: "",
  batchNumber: "",
  packedOn: "",
  bestBefore: "",
  storageInstructions: "",
  manufacturerOrPacker: "",
  countryOfOrigin: "",
  fssaiLicenseNumber: "",
  consumerCare: ""
};

export const categories = [
  { slug: "nuts", name: "Nuts", short: "Everyday, considered", image: "photo-1508061253366-f7da158b6d46" },
  { slug: "dried-fruit", name: "Dried fruit", short: "A little naturally sweet", image: "photo-1610832958506-aa56368176cf" },
  { slug: "seeds", name: "Seeds", short: "Small things, thoughtfully chosen", image: "photo-1603046891744-76e6300f3f54" },
  { slug: "pantry", name: "Pantry", short: "Good things to keep close", image: "photo-1547592180-85f173990554" }
];

export const products = [
  { id: "almonds", name: "Whole almonds", category: "nuts", subtitle: "A familiar favourite", weight: "250 g", price: 425, image: "photo-1508061253366-f7da158b6d46", description: "Whole almonds for a simple snack, a slow breakfast or a well-stocked pantry.", notes: "Sample listing. Origin, ingredients and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "cashews", name: "Cashew halves", category: "nuts", subtitle: "Easy to reach for", weight: "250 g", price: 395, image: "photo-1563412885-139e4045eb3c", description: "Cashew halves for everyday snacking and the recipes you return to.", notes: "Sample listing. Grade, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "pistachios", name: "Pistachios", category: "nuts", subtitle: "A little pause in the day", weight: "200 g", price: 475, image: "photo-1615485290382-441e4d049cb5", description: "A pantry-sized portion of pistachios, ready for the in-between moments.", notes: "Sample listing. Salt status, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "walnuts", name: "Walnut kernels", category: "nuts", subtitle: "For the bowl and the bake", weight: "200 g", price: 445, image: "photo-1574570060350-8dcb9baf0b91", description: "Walnut kernels for breakfast bowls, baking or a handful on its own.", notes: "Sample listing. Grade, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "dates", name: "Soft dates", category: "dried-fruit", subtitle: "Naturally sweet, simply served", weight: "250 g", price: 325, image: "photo-1601493700631-2b16ec4b4716", description: "Soft dates to enjoy on their own or alongside your favourite afternoon cup.", notes: "Sample listing. Variety, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "raisins", name: "Golden raisins", category: "dried-fruit", subtitle: "A bright pantry staple", weight: "250 g", price: 275, image: "photo-1596591606975-97ee5cef3a1e", description: "Golden raisins for a little sweetness in breakfast, baking and trail mixes.", notes: "Sample listing. Processing, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "figs", name: "Dried figs", category: "dried-fruit", subtitle: "A slower sort of sweet", weight: "200 g", price: 385, image: "photo-1604495772376-9657f0035eb5", description: "Dried figs for a small cheese board, a snack or a thoughtfully set table.", notes: "Sample listing. Variety, origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "pumpkin-seeds", name: "Pumpkin seeds", category: "seeds", subtitle: "A thoughtful finishing touch", weight: "200 g", price: 295, image: "photo-1603046891744-76e6300f3f54", description: "A handful of pumpkin seeds to finish salads, porridge and little everyday rituals.", notes: "Sample listing. Origin and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } },
  { id: "trail-mix", name: "A little of everything", category: "pantry", subtitle: "The desk-drawer favourite", weight: "250 g", price: 355, image: "photo-1511690743698-d9d85f2fbf38", description: "A sample mix of nuts and dried fruit, made for the moments between meals.", notes: "Sample listing. Final ingredients, allergen statement and pack disclosures require confirmation before sale.", disclosures: { ...foodLabelTemplate } }
];

export const storefrontConfig = {
  businessName: "VAREL",
  legalBusinessName: "",
  storeUrl: "",
  supportEmail: "",
  supportPhone: "",
  businessAddress: "",
  fssaiLicenseNumber: "",
  manufacturerOrPacker: "",
  countryOfOrigin: "",
  paymentProvider: "",
  orderApiUrl: "",
  accountProvider: "",
  adminProvider: ""
};

export function getCartCount(cart) {
  return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
}

export function getCartSubtotal(cart, items = products) {
  return Object.entries(cart).reduce((total, [id, quantity]) => {
    const product = items.find((item) => item.id === id);
    return total + (product ? product.price * quantity : 0);
  }, 0);
}

export function imageUrl(image, width = 900) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
