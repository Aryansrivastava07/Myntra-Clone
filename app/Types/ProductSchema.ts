export type ProductSchema = {
    "id": string,
    "imageUrl": string,
    "category": string,
    "sizesAvailable": string[],
    "brand": string,
    "mrp": number,
    "offerPrice": number,
    "rating": number,
    "numberOfBuys": number,
    "model": string,
    "title": string,
    "discountPercent": number,
    "totalRatings": number,
    "images": string[],
    "quantity"?:number
}
