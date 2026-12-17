import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  Package,
  ArrowRight,
  ArrowUpRight,
  ShieldAlert,
  Check,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { PlatformWordmark } from '../components/PlatformWordmark';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';
import { JoopmanLoader } from '../components/JoopmanLoader';

export type ProductAvailability = 'AVAILABLE' | 'PREORDER';

export interface ProductCatalogItem {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  availability: ProductAvailability;
  defaultQty: number;
  hasSizes: boolean;
  defaultSize?: '5-inch' | '6-inch' | '9-inch';
}

export const JOOPMAN_PRODUCTS: ProductCatalogItem[] = [
  {
    id: 'solid-concrete-block',
    name: 'Solid Concrete Block',
    category: 'Core Masonry',
    shortDescription: 'Dense concrete block for durable wall construction.',
    availability: 'AVAILABLE',
    defaultQty: 500,
    hasSizes: true,
    defaultSize: '6-inch',
  },
  {
    id: 'hollow-concrete-block',
    name: 'Hollow Concrete Block',
    category: 'Core Masonry',
    shortDescription: 'Strong, practical block for efficient wall construction.',
    availability: 'AVAILABLE',
    defaultQty: 500,
    hasSizes: true,
    defaultSize: '6-inch',
  },
  {
    id: 'concrete-paving-block',
    name: 'Concrete Paving Block',
    category: 'Site Paving',
    shortDescription: 'Durable concrete paving unit for walkways and outdoor surfaces.',
    availability: 'AVAILABLE',
    defaultQty: 1000,
    hasSizes: false,
  },
  {
    id: 'split-face-concrete-block',
    name: 'Split-Face Concrete Block',
    category: 'Architectural Masonry',
    shortDescription: 'Decorative block with a naturally textured exposed face.',
    availability: 'PREORDER',
    defaultQty: 300,
    hasSizes: false,
  },
  {
    id: 'bullnose-concrete-block',
    name: 'Bullnose Concrete Block',
    category: 'Architectural Masonry',
    shortDescription: 'Concrete block with a smooth rounded edge for finished corners.',
    availability: 'PREORDER',
    defaultQty: 300,
    hasSizes: false,
  },
  {
    id: 'partition-concrete-block',
    name: 'Partition Concrete Block',
    category: 'Interior Masonry',
    shortDescription: 'Narrow block designed for internal partition walls.',
    availability: 'PREORDER',
    defaultQty: 400,
    hasSizes: false,
  },
  {
    id: 'fly-ash-concrete-block',
    name: 'Fly-Ash Concrete Block',
    category: 'Blended Masonry',
    shortDescription: 'Uniform masonry block produced with a fly-ash-based concrete blend.',
    availability: 'PREORDER',
    defaultQty: 500,
    hasSizes: false,
  },
  {
    id: 'autoclaved-aerated-concrete-block',
    name: 'Autoclaved Aerated Concrete Block',
    category: 'Lightweight Masonry',
    shortDescription: 'Lightweight masonry block with a fine aerated structure.',
    availability: 'PREORDER',
    defaultQty: 300,
    hasSizes: false,
  },
  {
    id: 'cellular-lightweight-concrete-block',
    name: 'Cellular Lightweight Concrete Block',
    category: 'Lightweight Masonry',
    shortDescription: 'Lightweight concrete block with a cellular internal structure.',
    availability: 'PREORDER',
    defaultQty: 300,
    hasSizes: false,
  },
  {
    id: 'expanded-lightweight-concrete-block',
    name: 'Expanded Lightweight Concrete Block',
    category: 'Lightweight Masonry',
    shortDescription: 'Lightweight block made with expanded aggregate.',
    availability: 'PREORDER',
    defaultQty: 300,
    hasSizes: false,
  },
  {
    id: 'stretcher-concrete-block',
    name: 'Stretcher Concrete Block',
    category: 'Wall Masonry',
    shortDescription: 'Standard block used along straight wall sections.',
    availability: 'PREORDER',
    defaultQty: 500,
    hasSizes: false,
  },
  {
    id: 'pillar-concrete-block',
    name: 'Pillar Concrete Block',
    category: 'Structural Masonry',
    shortDescription: 'Block designed for constructing masonry pillars.',
    availability: 'PREORDER',
    defaultQty: 250,
    hasSizes: false,
  },
  {
    id: 'lintel-concrete-block',
    name: 'Lintel Concrete Block',
    category: 'Structural Masonry',
    shortDescription: 'Channel-shaped block used to form reinforced lintels.',
    availability: 'PREORDER',
    defaultQty: 200,
    hasSizes: false,
  },
  {
    id: 'jamb-concrete-block',
    name: 'Jamb Concrete Block',
    category: 'Opening Masonry',
    shortDescription: 'Block designed for the sides of door and window openings.',
    availability: 'PREORDER',
    defaultQty: 200,
    hasSizes: false,
  },
  {
    id: 'column-concrete-block',
    name: 'Column Concrete Block',
    category: 'Structural Masonry',
    shortDescription: 'Concrete block used to form reinforced columns.',
    availability: 'PREORDER',
    defaultQty: 200,
    hasSizes: false,
  },
  {
    id: 'corner-concrete-block',
    name: 'Corner Concrete Block',
    category: 'Wall Masonry',
    shortDescription: 'Finished-end block designed for wall corners.',
    availability: 'PREORDER',
    defaultQty: 200,
    hasSizes: false,
  },
  {
    id: 'precast-concrete-kerb',
    name: 'Precast Concrete Kerb',
    category: 'Precast Civil',
    shortDescription: 'Durable precast unit for road, driveway and landscape edges.',
    availability: 'PREORDER',
    defaultQty: 150,
    hasSizes: false,
  },
];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = searchParams.get('filter') || 'all';
  const { cms, submitProductOrder } = useCms();
  const jooprPlatform = cms.platforms.find((p) => p.id === 'platform-joopr');

  // Track selected size per product ('5-inch' | '6-inch' | '9-inch')
  const [selectedSizes, setSelectedSizes] = useState<Record<string, '5-inch' | '6-inch' | '9-inch'>>({
    'solid-concrete-block': '6-inch',
    'hollow-concrete-block': '6-inch',
  });

  // Track quantity per product
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    JOOPMAN_PRODUCTS.forEach((p) => {
      initial[p.id] = p.defaultQty;
    });
    return initial;
  });

  // Order form state
  const [selectedProduct, setSelectedProduct] = useState<ProductCatalogItem | null>(null);
  const [formSize, setFormSize] = useState<'5-inch' | '6-inch' | '9-inch' | undefined>(undefined);
  const [orderQuantity, setOrderQuantity] = useState<number>(500);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderNumber: string;
    product: string;
    size?: string;
    quantity: number;
    fullName: string;
    phone: string;
    email?: string;
    isPreorder: boolean;
    submittedAt: string;
  } | null>(null);

  const orderFormRef = useRef<HTMLDivElement | null>(null);

  // Filter products by availability or show all
  const filteredProducts = JOOPMAN_PRODUCTS.filter((p) => {
    if (activeFilter === 'available') return p.availability === 'AVAILABLE';
    if (activeFilter === 'preorder') return p.availability === 'PREORDER';
    return true;
  });

  const availableCount = JOOPMAN_PRODUCTS.filter((p) => p.availability === 'AVAILABLE').length;
  const preorderCount = JOOPMAN_PRODUCTS.filter((p) => p.availability === 'PREORDER').length;

  const handleQuantityDelta = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 100;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleActionClick = (product: ProductCatalogItem) => {
    setSelectedProduct(product);
    const size = product.hasSizes ? selectedSizes[product.id] || '6-inch' : undefined;
    setFormSize(size);
    setOrderQuantity(quantities[product.id] || product.defaultQty);
    setFormError(null);
    setSubmittedOrder(null);

    setTimeout(() => {
      orderFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProduct) {
      setFormError('Please select a building product first.');
      return;
    }

    if (!fullName.trim()) {
      setFormError('Full Name is required.');
      return;
    }

    if (!phoneNumber.trim()) {
      setFormError('Phone Number is required.');
      return;
    }

    if (orderQuantity < 1) {
      setFormError('Quantity must be at least 1.');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const randSuffix = Math.floor(1000 + Math.random() * 9000);
    const uniqueOrderNumber = `JPM-ORD-${dateStr}-${randSuffix}`;
    const timestampIso = now.toISOString();
    const isPreorder = selectedProduct.availability === 'PREORDER';

    const orderPayload = {
      orderNumber: uniqueOrderNumber,
      selectedProduct: formSize ? `${selectedProduct.name} (${formSize})` : selectedProduct.name,
      quantity: Number(orderQuantity),
      fullName: fullName.trim(),
      phone: phoneNumber.trim(),
      email: emailAddress.trim() || undefined,
      submittedAt: timestampIso,
    };

    try {
      const response = await fetch('/api/submit-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderNumber: orderPayload.orderNumber,
          product: selectedProduct.name,
          size: formSize,
          isPreorder,
          quantity: orderPayload.quantity,
          fullName: orderPayload.fullName,
          phone: orderPayload.phone,
          email: orderPayload.email,
          submittedAt: orderPayload.submittedAt,
        }),
      });

      const resJson = await response.json().catch(() => ({}));
      if (!response.ok || !resJson.ok) {
        throw new Error(
          resJson.error ||
            'Unable to send your order request right now. Please try again or email contact@joopman.co.'
        );
      }

      // Record in CMS Context after email provider acceptance
      submitProductOrder(orderPayload);

      // Display official confirmation
      setSubmittedOrder({
        orderNumber: orderPayload.orderNumber,
        product: selectedProduct.name,
        size: formSize,
        quantity: orderPayload.quantity,
        fullName: orderPayload.fullName,
        phone: orderPayload.phone,
        email: orderPayload.email,
        isPreorder,
        submittedAt: orderPayload.submittedAt,
      });

      // Reset fields
      setFullName('');
      setPhoneNumber('');
      setEmailAddress('');
    } catch (err: any) {
      setFormError(
        err.message ||
          'Failed to send order request to contact@joopman.co. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Building Products | JOOPMAN"
        description="JOOPMAN manufactures dependable concrete products for residential, commercial and infrastructure construction."
      />

      {/* HEADER HERO SECTION */}
      <section className="bg-[#0B0B0C] text-white pt-20 pb-16 lg:pt-28 lg:pb-20 border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <RevealBlock className="max-w-4xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#FFC400] uppercase mb-4">
              <Package className="h-4 w-4" aria-hidden="true" />
              <span>MANUFACTURED INFRASTRUCTURE MATERIALS</span>
            </div>

            <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl uppercase">
              BUILDING PRODUCTS
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-300 max-w-2xl font-normal">
              JOOPMAN manufactures dependable concrete products for residential, commercial and infrastructure construction.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t border-white/10 text-xs font-mono tracking-wider text-neutral-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available Core Products: Solid Blocks, Hollow Blocks, Paving Blocks
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FFC400]" />
                Specialty Preorder Masonry Units
              </span>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="sticky top-[70px] lg:top-[84px] z-30 bg-[#121214]/98 backdrop-blur-md border-b border-white/10 py-3.5">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className={`px-4 py-2 font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#E05206] text-white font-bold'
                    : 'text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10'
                }`}
              >
                ALL PRODUCTS ({JOOPMAN_PRODUCTS.length})
              </button>
              <button
                type="button"
                onClick={() => setSearchParams({ filter: 'available' })}
                className={`px-4 py-2 font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  activeFilter === 'available'
                    ? 'bg-[#E05206] text-white font-bold'
                    : 'text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10'
                }`}
              >
                AVAILABLE ({availableCount})
              </button>
              <button
                type="button"
                onClick={() => setSearchParams({ filter: 'preorder' })}
                className={`px-4 py-2 font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  activeFilter === 'preorder'
                    ? 'bg-[#E05206] text-white font-bold'
                    : 'text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10'
                }`}
              >
                PREORDER ({preorderCount})
              </button>
            </div>

            <span className="text-xs font-mono text-neutral-400">
              Showing {filteredProducts.length} Products
            </span>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="relative isolate overflow-hidden bg-[#F6F6F4] py-16 lg:py-24">
        <TopoBackgroundLayer surface="beige" delaySeconds={29} />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
          <RevealBlock className="mb-10 flex flex-wrap items-center justify-between gap-4 border border-[#E5E5E2] bg-white px-6 py-4 jm-card">
            <div className="flex flex-wrap items-center gap-3.5">
              {jooprPlatform && (
                <>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <PlatformWordmark
                      platform={jooprPlatform}
                      size="sm"
                      variant="light"
                      className="shrink-0"
                    />
                    {jooprPlatform.category && (
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5C5C60] uppercase">
                        {jooprPlatform.category}
                      </span>
                    )}
                  </div>
                  <span className="hidden sm:block h-5 w-px bg-[#DCDCDA]" aria-hidden="true" />
                </>
              )}
              <p className="text-sm text-[#1A1A1C]">
                Factory operations run on <strong className="font-semibold text-[#0B0B0C]">JOOPR</strong>, JOOPMAN&apos;s ERP and CRM platform.
              </p>
            </div>
            <a
              href={jooprPlatform?.url || 'https://joopr.io'}
              target="_blank"
              rel="noopener noreferrer"
              className="jm-btn jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase transition-colors hover:text-[#C24504] whitespace-nowrap shrink-0"
            >
              <span>Sign up</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </RevealBlock>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const currentSize = product.hasSizes
                ? selectedSizes[product.id] || product.defaultSize || '6-inch'
                : undefined;

              const currentQty = quantities[product.id] || product.defaultQty;
              const isAvailable = product.availability === 'AVAILABLE';
              const isSelected = selectedProduct?.id === product.id;

              return (
                <StaggerItem key={product.id} className="flex">
                  <article
                    className={`jm-card flex w-full flex-col justify-between border bg-white transition-all duration-200 ${
                      isSelected
                        ? 'border-[#FFC400] shadow-lg ring-1 ring-[#FFC400]'
                        : 'border-[#E5E5E2] hover:border-neutral-400'
                    }`}
                  >
                  {/* Top: Clean Typographic Tile */}
                  <div>
                    <div className="relative flex aspect-[4/3] w-full flex-col justify-between bg-[#121214] p-6 border-b border-[#E5E5E2]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
                          <span className="h-[2px] w-4 bg-[#E05206]" aria-hidden="true" />
                          <span>{product.category}</span>
                        </span>
                        {currentSize && (
                          <span className="font-mono text-[10px] tracking-[0.14em] text-neutral-400 uppercase">
                            {currentSize}
                          </span>
                        )}
                      </div>

                      <p className="font-display text-xl font-semibold leading-snug tracking-tight text-white">
                        {product.name}
                      </p>

                      <div className="border-t border-white/10 pt-3">
                        <span className="font-mono text-[11px] tracking-[0.06em] text-neutral-400">
                          Product photos coming soon
                        </span>
                      </div>
                    </div>

                    {/* Card Content: Title, Short Description, Size Selector, Availability, Quantity */}
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-2 min-h-[52px]">
                        <h2 className="font-display text-lg font-bold text-[#0B0B0C] leading-snug tracking-tight">
                          {product.name}
                        </h2>

                        {/* Availability Badge */}
                        <span
                          className={`shrink-0 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                            isAvailable
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-neutral-100 text-neutral-700 border border-neutral-300'
                          }`}
                        >
                          {product.availability}
                        </span>
                      </div>

                      {/* One Short Description (exact from prompt) */}
                      <p className="mt-2 text-xs leading-relaxed text-[#5C5C60] min-h-[36px]">
                        {product.shortDescription}
                      </p>

                      {/* Available Size Selector (where applicable: Solid & Hollow blocks) */}
                      {product.hasSizes ? (
                        <div className="mt-4 pt-3 border-t border-[#E5E5E2]">
                          <label className="block text-[11px] font-semibold text-neutral-600 uppercase tracking-wider mb-1.5">
                            Select Size
                          </label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(['5-inch', '6-inch', '9-inch'] as const).map((sz) => {
                              const isActiveSize = currentSize === sz;
                              return (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() =>
                                    setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                                  }
                                  className={`py-1.5 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                                    isActiveSize
                                      ? 'border-[#0B0B0C] bg-[#0B0B0C] text-[#FFC400]'
                                      : 'border-[#E5E5E2] bg-neutral-50 text-neutral-700 hover:border-neutral-400'
                                  }`}
                                >
                                  {sz}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-4 pt-3 border-t border-[#E5E5E2] h-[52px] flex items-center">
                          <span className="text-[11px] font-mono text-neutral-400">
                            Standard Catalog Unit
                          </span>
                        </div>
                      )}

                      {/* Quantity Field */}
                      <div className="mt-4">
                        <label
                          htmlFor={`qty-${product.id}`}
                          className="block text-[11px] font-semibold text-neutral-600 uppercase tracking-wider mb-1.5"
                        >
                          Quantity (Units)
                        </label>
                        <div className="flex items-center border border-[#E5E5E2] bg-[#F9F9F8]">
                          <button
                            type="button"
                            onClick={() => handleQuantityDelta(product.id, -100)}
                            className="flex h-9 w-9 items-center justify-center text-neutral-700 hover:bg-neutral-200 font-bold transition-colors select-none cursor-pointer"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            −
                          </button>
                          <input
                            id={`qty-${product.id}`}
                            type="number"
                            min="1"
                            step="10"
                            value={currentQty}
                            onChange={(e) => {
                              const val = Math.max(1, parseInt(e.target.value) || 1);
                              setQuantities((prev) => ({ ...prev, [product.id]: val }));
                            }}
                            className="h-9 flex-1 text-center font-mono text-xs font-semibold text-[#0B0B0C] bg-transparent focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleQuantityDelta(product.id, 100)}
                            className="flex h-9 w-9 items-center justify-center text-neutral-700 hover:bg-neutral-200 font-bold transition-colors select-none cursor-pointer"
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Button: ORDER NOW or REQUEST PREORDER */}
                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => handleActionClick(product)}
                      className={`jm-btn w-full py-3 text-xs font-bold tracking-[0.16em] uppercase transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-[#E05206] text-white'
                          : isAvailable
                          ? 'bg-[#0B0B0C] text-white hover:bg-[#E05206] hover:text-white'
                          : 'bg-neutral-800 text-neutral-100 hover:bg-[#E05206] hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4 text-[#FFC400]" />
                          <span>SELECTED IN FORM</span>
                        </>
                      ) : isAvailable ? (
                        <>
                          <span>ORDER NOW</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          <span>REQUEST PREORDER</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* DEDICATED ORDER / PREORDER FORM SECTION */}
          <div ref={orderFormRef} className="mt-20 scroll-mt-28">
            <RevealBlock>
            <div className="mx-auto max-w-3xl border border-[#E5E5E2] bg-white p-8 sm:p-12 shadow-sm jm-card">
              <div className="border-b border-[#E5E5E2] pb-6">
                <span
                  className={`text-xs font-semibold tracking-[0.18em] px-3 py-1 uppercase inline-block ${
                    selectedProduct?.availability === 'PREORDER'
                      ? 'bg-neutral-800 text-[#FFC400]'
                      : 'bg-[#0B0B0C] text-white'
                  }`}
                >
                  {selectedProduct?.availability === 'PREORDER'
                    ? 'PREORDER REQUEST'
                    : 'PRODUCT ORDER REQUEST'}
                </span>

                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#0B0B0C] tracking-tight">
                  {selectedProduct
                    ? selectedProduct.availability === 'PREORDER'
                      ? `PREORDER REQUEST: ${selectedProduct.name}${formSize ? ` (${formSize})` : ''}`
                      : `Order Request: ${selectedProduct.name}${formSize ? ` (${formSize})` : ''}`
                    : 'Select a Product to Order or Preorder'}
                </h2>

                <p className="mt-2 text-sm text-[#4A4A4E]">
                  {selectedProduct?.availability === 'PREORDER'
                    ? 'Submit a preorder request for advance manufacturing or upcoming project dispatch. A JOOPMAN representative will review requirements and follow up directly.'
                    : 'Complete this form to submit an official enquiry for available concrete products. A JOOPMAN representative will review availability, calculate schedule and logistics, and follow up directly.'}
                </p>
              </div>

              {/* SUCCESS MESSAGE */}
              {submittedOrder && (
                <div
                  role="alert"
                  className="mt-8 border border-emerald-500/40 bg-emerald-50/70 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-7 w-7 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-3 w-full">
                      <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                        {submittedOrder.isPreorder
                          ? 'Preorder Request Submitted Successfully'
                          : 'Order Request Submitted Successfully'}
                      </h3>
                      <p className="text-sm leading-relaxed text-emerald-900 font-medium">
                        Your {submittedOrder.isPreorder ? 'preorder' : 'order'} request has been received. A JOOPMAN representative will contact you to confirm availability, price, payment and delivery.
                      </p>

                      <div className="mt-4 border border-emerald-200 bg-white p-4 font-mono text-xs text-neutral-800 space-y-1.5">
                        <div className="flex justify-between border-b border-neutral-100 pb-1.5">
                          <span className="text-neutral-500">Request Number:</span>
                          <span className="font-bold text-emerald-700">{submittedOrder.orderNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Status:</span>
                          <span className="font-semibold uppercase text-emerald-800">
                            {submittedOrder.isPreorder ? 'Preorder Request' : 'Order Request'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Product:</span>
                          <span className="font-semibold">
                            {submittedOrder.product}
                            {submittedOrder.size ? ` (${submittedOrder.size})` : ''}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Quantity:</span>
                          <span className="font-semibold">{submittedOrder.quantity.toLocaleString()} units</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Customer:</span>
                          <span>{submittedOrder.fullName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Phone:</span>
                          <span>{submittedOrder.phone}</span>
                        </div>
                        {submittedOrder.email && (
                          <div className="flex justify-between">
                            <span className="text-neutral-500">Email:</span>
                            <span>{submittedOrder.email}</span>
                          </div>
                        )}
                        <div className="flex justify-between pt-1 text-[11px] text-neutral-400">
                          <span>Dispatched to:</span>
                          <a href="mailto:contact@joopman.co" className="underline hover:text-neutral-700">
                            contact@joopman.co
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSubmittedOrder(null)}
                        className="mt-3 text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
                      >
                        Submit another product request
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ERROR ALERT */}
              {formError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-xs text-red-800"
                >
                  <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  <p>{formError}</p>
                </div>
              )}

              {/* ORDER FORM */}
              {!submittedOrder && (
                <form onSubmit={handlePlaceOrder} className="mt-8 space-y-6">
                  {/* Selected Product (Required) */}
                  <div>
                    <label
                      htmlFor="form-selected-product"
                      className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2"
                    >
                      Selected Product <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="form-selected-product"
                      value={selectedProduct?.id || ''}
                      onChange={(e) => {
                        const found = JOOPMAN_PRODUCTS.find((p) => p.id === e.target.value);
                        if (found) {
                          setSelectedProduct(found);
                          setFormSize(found.hasSizes ? selectedSizes[found.id] || '6-inch' : undefined);
                          setOrderQuantity(quantities[found.id] || found.defaultQty);
                        }
                      }}
                      required
                      className="w-full border border-[#E5E5E2] bg-white p-3.5 text-sm font-medium text-[#0B0B0C] focus:border-black focus:outline-none"
                    >
                      <option value="" disabled>
                        — Select a building product —
                      </option>
                      {JOOPMAN_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.availability})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Size Selector in Form (if applicable) */}
                  {selectedProduct?.hasSizes && (
                    <div>
                      <label
                        htmlFor="form-product-size"
                        className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2"
                      >
                        Product Size <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['5-inch', '6-inch', '9-inch'] as const).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => {
                              setFormSize(sz);
                              if (selectedProduct) {
                                setSelectedSizes((prev) => ({ ...prev, [selectedProduct.id]: sz }));
                              }
                            }}
                            className={`py-2.5 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                              formSize === sz
                                ? 'border-[#0B0B0C] bg-[#0B0B0C] text-[#FFC400]'
                                : 'border-[#E5E5E2] bg-white text-neutral-700 hover:border-neutral-400'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quantity (Required) */}
                  <div>
                    <label
                      htmlFor="form-quantity"
                      className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2"
                    >
                      Quantity (Units) <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-quantity"
                      type="number"
                      min="1"
                      required
                      value={orderQuantity}
                      onChange={(e) => setOrderQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      placeholder="e.g. 500"
                      className="w-full border border-[#E5E5E2] bg-white p-3.5 text-sm font-medium text-[#0B0B0C] focus:border-black focus:outline-none"
                    />
                  </div>

                  {/* Customer Full Name (Required) */}
                  <div>
                    <label
                      htmlFor="form-full-name"
                      className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Adebayo Alabi / Michael Turner"
                      className="w-full border border-[#E5E5E2] bg-white p-3.5 text-sm text-[#0B0B0C] focus:border-black focus:outline-none"
                    />
                  </div>

                  {/* Phone Number (Required) */}
                  <div>
                    <label
                      htmlFor="form-phone"
                      className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase mb-2"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+234 ... or +1 ..."
                      className="w-full border border-[#E5E5E2] bg-white p-3.5 text-sm text-[#0B0B0C] focus:border-black focus:outline-none"
                    />
                  </div>

                  {/* Email Address (Optional) */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="form-email"
                        className="block text-xs font-semibold tracking-wider text-neutral-700 uppercase"
                      >
                        Email Address
                      </label>
                      <span className="text-[11px] text-neutral-400 font-mono">Optional</span>
                    </div>
                    <input
                      id="form-email"
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full border border-[#E5E5E2] bg-white p-3.5 text-sm text-[#0B0B0C] focus:border-black focus:outline-none"
                    />
                  </div>

                  {/* OFFICIAL MANDATORY NOTICE */}
                  <div className="border-l-2 border-[#FFC400] bg-neutral-50 p-4 text-xs leading-relaxed text-[#3A3A3E]">
                    <div className="flex items-start gap-2.5">
                      <ShieldAlert className="h-4 w-4 text-[#FFC400] shrink-0 mt-0.5" />
                      <p>
                        <strong>Notice:</strong> Submitting this request does not confirm availability, price, payment or delivery. JOOPMAN will contact you to finalize the order.
                      </p>
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="jm-btn w-full bg-[#E05206] py-4 text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-150 hover:bg-[#C24504] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <JoopmanLoader size={24} label="Processing request" />
                          <span>PROCESSING REQUEST...</span>
                        </>
                      ) : selectedProduct?.availability === 'PREORDER' ? (
                        <>
                          <span>REQUEST PREORDER</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <span>ORDER NOW</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
