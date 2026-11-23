import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ProductConfigurator } from '../components/product/ProductConfigurator';
import { ProductFeatures } from '../components/product/ProductFeatures';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductSpecifications } from '../components/product/ProductSpecifications';
import { RelatedProducts } from '../components/product/RelatedProducts';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { useCart } from '../hooks/useCart';
import { useProduct, useProducts } from '../hooks/useProducts';
import type { ProductImage } from '../types/product';
import { formatPrice } from '../utils/formatPrice';

export function ProductPage() {
  const { handle = '' } = useParams<{ handle: string }>();
  const { product, isLoading } = useProduct(handle);
  const { products } = useProducts();
  const { addLine } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<ProductImage | null>(null);
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product?.variants.find((variant) => variant.id === selectedVariantId) ?? product?.variants[0];

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(product.variants[0]?.id ?? null);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const variant = product.variants.find((item) => item.id === selectedVariantId);
    setActiveImage(variant?.image ?? product.images[0] ?? null);
  }, [product, selectedVariantId]);

  if (isLoading) {
    return (
      <main className="pt-[calc(var(--header-height)+4rem)]">
        <Container>
          <span className="label-mono text-muted-grey">Loading product…</span>
        </Container>
      </main>
    );
  }

  if (!product || !selectedVariant || !activeImage) {
    return (
      <main>
        <PageIntro
          eyebrow="Product / 404"
          title="This product does not exist."
          description="Explore the full range instead."
        />
        <section className="py-20">
          <Container>
            <Link to="/collections" className="label-mono text-lime">
              ← All products
            </Link>
          </Container>
        </section>
      </main>
    );
  }

  const storyImage = product.images[1] ?? product.images[0];

  const handleAddToCart = () => {
    void addLine({
      variantId: selectedVariant.id,
      productHandle: product.handle,
      title: product.title,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity,
      image: selectedVariant.image ?? activeImage,
    });
  };

  return (
    <main>
      <div className="border-b border-line pt-[calc(var(--header-height)+2rem)] pb-8">
        <Container>
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
            <Link to="/" className="hover:text-lime">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:text-lime">Collection</Link>
            <span aria-hidden="true">/</span>
            <span className="text-warm-white">{product.title}</span>
          </nav>
        </Container>
      </div>

      <section className="py-12 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <ProductGallery
              product={product}
              activeImage={activeImage}
              onSelect={setActiveImage}
            />

            <div>
              <p className="label-mono text-lime">{product.productType}</p>
              <h1 className="mt-5 font-display text-h1 font-medium uppercase leading-none">
                {product.title}
              </h1>
              <p className="mt-6 font-mono text-lg text-warm-white">
                {formatPrice(selectedVariant.price)}
              </p>
              <p className="mt-8 max-w-lg text-lead text-muted-grey">{product.description}</p>

              <ProductConfigurator
                product={product}
                selectedVariant={selectedVariant}
                onVariantChange={(variant) => setSelectedVariantId(variant.id)}
                quantity={quantity}
                onQuantityChange={setQuantity}
                onAddToCart={handleAddToCart}
              />
            </div>
          </div>
        </Container>
      </section>

      <ProductFeatures product={product} />

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="aspect-[16/10] overflow-hidden bg-surface">
              <img
                src={storyImage.src}
                alt={storyImage.altText}
                width={storyImage.width}
                height={storyImage.height}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="label-mono text-lime">Design / Philosophy</p>
              <h2 className="mt-6 font-display text-h2 font-medium uppercase text-balance">
                Form follows motion.
              </h2>
              <p className="mt-6 text-lead text-muted-grey">
                Every surface is the result of a decision. What remains is a machine that feels
                obvious — one you understand the moment you move with it.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20">
        <Container>
          <ProductSpecifications product={product} />
        </Container>
      </section>

      <RelatedProducts product={product} products={products} />
    </main>
  );
}
