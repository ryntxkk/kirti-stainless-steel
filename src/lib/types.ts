export type Photo = {url:string;alt:string};
export type Category = {_id:string;title:string;slug:string;parentId:string|null;description:string;order:number;art?:number;image?:Photo;seoTitle?:string;seoDescription?:string};
export type Product = {_id:string;title:string;slug:string;categoryId:string;description:string;images:Photo[];specifications:{label:string;value:string}[];videoUrl?:string;featured?:boolean;seoTitle?:string;seoDescription?:string};
export type Update = {_id:string;title:string;slug:string;caption?:string;link?:string;image?:Photo;publishedAt:string};
export type FAQ = {_id:string;question:string;answer:string};
export type GalleryItem = {_id:string;title:string;description?:string;image:Photo};
export type Settings = {businessName:string;tagline:string;heroTitle:string;heroDescription:string;heroImage?:Photo;phone?:string;whatsapp?:string;email?:string;address?:string;openingHours?:string;mapEmbedUrl?:string;googleReviewUrl?:string;facebookUrl?:string;instagramUrl?:string;showShopDetails:boolean;about:string;whyChooseUs:{title:string;text:string}[]};
export type Content = {settings:Settings;categories:Category[];products:Product[];updates:Update[];gallery:GalleryItem[];faqs:FAQ[];configured:boolean;unavailable?:boolean};
