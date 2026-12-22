// One catalog card: product image, name and price, linking to its detail page.
import Image from "next/image";
import Link from "next/link";
import { imageSrc, type Product } from "../data/products";

export default function ProductCard({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art">
        <Image
          src={imageSrc(product)}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          preload={preload}
          sizes="(max-width: 560px) 100vw, 230px"
        />
      </div>
      <div className="card-body">
        <h2 className="card-name">{product.name}</h2>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}
