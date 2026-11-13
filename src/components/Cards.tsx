import Link from "@/components/Link";
import Image from "next/image";
import type { Category, Product } from "@/lib/types";
import { categoryPath, productPath } from "@/lib/catalog";
import { SteelArt } from "./SteelArt";
import { Icon } from "./Icons";
import { categoryArt } from "@/lib/category-art";
export function CategoryCard({
  category: c,
  categories,
  index = 0,
}: {
  category: Category;
  categories: Category[];
  index?: number;
}) {
  const illustration = !c.parentId ? categoryArt[c.slug] : undefined;
  const photo = c.image?.url ? c.image : illustration;
  return (
    <Link className="category-card" href={categoryPath(c, categories)}>
      <div className="card-media">
        {photo ? (
          <Image
            src={photo.url}
            alt={photo.alt}
            fill
            sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 28vw"
          />
        ) : (
          <SteelArt variant={c.art ?? index % 7} />
        )}
        {!c.image?.url && illustration && <span className="illustration-label">Illustrative design</span>}
        <span className="card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="card-bottom">
        <div>
          <h3>{c.title}</h3>
          <p>
            {categories.filter((x) => x.parentId === c._id).length || "Explore"}{" "}
            {categories.some((x) => x.parentId === c._id)
              ? "categories"
              : "the collection"}
          </p>
        </div>
        <span className="circle-arrow">
          <Icon name="arrow" />
        </span>
      </div>
      {categories.some((x) => x.parentId === c._id) && (
        <div className="category-preview">
          <span className="category-preview-label">Inside this collection</span>
          <ul>
            {categories.filter((x) => x.parentId === c._id)
              .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
              .slice(0, 3).map((x) => <li key={x._id}>{x.title}</li>)}
          </ul>
          {categories.filter((x) => x.parentId === c._id).length > 3 && (
            <span className="category-more">+ {categories.filter((x) => x.parentId === c._id).length - 3} more inside →</span>
          )}
        </div>
      )}
    </Link>
  );
}
export function ProductCard({
  product: p,
  categories,
}: {
  product: Product;
  categories: Category[];
}) {
  return (
    <Link className="category-card" href={productPath(p, categories)}>
      <div className="card-media">
        {p.images?.[0]?.url ? (
          <Image
            src={p.images[0].url}
            alt={p.images[0].alt}
            fill
            sizes="(max-width:600px) 90vw, 30vw"
          />
        ) : (
          <SteelArt />
        )}
      </div>
      <div className="card-bottom">
        <div>
          <h3>{p.title}</h3>
          <p>View details · Get quote</p>
        </div>
        <span className="circle-arrow">
          <Icon name="arrow" />
        </span>
      </div>
    </Link>
  );
}
