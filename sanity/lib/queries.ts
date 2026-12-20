export const CAR_CARD_FIELDS = `
  _id, title, "slug": slug.current, make, model, year, price, currency,
  mileage, condition, transmission, fuel, availability, "image": images[0],
  "brandName": brand->name, "brandSlug": brand->slug.current
`;

export const FEATURED_CARS = `*[_type == "car" && featured == true && availability != "sold"] | order(_createdAt desc)[0...6]{ ${CAR_CARD_FIELDS} }`;

// Sorted by brand name (A-Z), newest first inside each brand.
export const ALL_CARS = `*[_type == "car"] | order(brand->name asc, _createdAt desc){ ${CAR_CARD_FIELDS} }`;

export const CAR_BY_SLUG = `*[_type == "car" && slug.current == $slug][0]{
  ${CAR_CARD_FIELDS}, color, vin, description, images
}`;

export const ALL_BRANDS = `*[_type == "brand"] | order(name asc){
  _id, name, "slug": slug.current, logo,
  "count": count(*[_type == "car" && references(^._id)])
}`;

export const BRAND_BY_SLUG = `*[_type == "brand" && slug.current == $slug][0]{
  _id, name, "slug": slug.current, logo
}`;

export const CARS_BY_BRAND = `*[_type == "car" && brand->slug.current == $slug] | order(_createdAt desc){ ${CAR_CARD_FIELDS} }`;

// Only public-safe fields. customerName / customerPhone are deliberately NOT selected.
export const SHIPMENT_BY_CODE = `*[_type == "shipment" && trackingCode == $code][0]{
  trackingCode, status, originPort, destinationPort, vessel, estimatedArrival,
  "car": car->{ title, year, "image": images[0] },
  "updates": updates[] | order(date desc){ stage, date, location, note }
}`;
