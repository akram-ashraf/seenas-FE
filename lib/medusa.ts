const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:7000';

export interface MedusaProduct {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  images?: Array<{ id: string; url: string }>;
  variants?: Array<{
    id: string;
    title: string;
    prices: Array<{ amount: number; currency_code: string }>;
  }>;
  options?: Array<{
    id: string;
    title: string;
    values: Array<{ id: string; value: string }>;
  }>;
}

export interface MedusaCart {
  id: string;
  items: Array<{
    id: string;
    title: string;
    quantity: number;
    unit_price: number;
    total: number;
    thumbnail?: string;
  }>;
  subtotal: number;
  total: number;
}

export async function fetchProducts(): Promise<MedusaProduct[]> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/products`, {
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!response.ok) {
      console.error('Failed to fetch products:', response.statusText);
      return [];
    }

    const data = await response.json();
    return data.products || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function fetchProduct(id: string): Promise<MedusaProduct | null> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/products/${id}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.product || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function createCart(): Promise<string | null> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.cart?.id || null;
  } catch (error) {
    console.error('Error creating cart:', error);
    return null;
  }
}

export async function addToCart(cartId: string, variantId: string, quantity: number = 1): Promise<MedusaCart | null> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}/line-items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        variant_id: variantId,
        quantity,
      }),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.cart || null;
  } catch (error) {
    console.error('Error adding to cart:', error);
    return null;
  }
}

export async function getCart(cartId: string): Promise<MedusaCart | null> {
  try {
    const response = await fetch(`${MEDUSA_BACKEND_URL}/store/carts/${cartId}`);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.cart || null;
  } catch (error) {
    console.error('Error fetching cart:', error);
    return null;
  }
}
