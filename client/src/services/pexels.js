// Optional Pexels API Service for Travel100
// Zero monetary cost, operates strictly if VITE_PEXELS_API_KEY is configured in .env.
// Never exposes secrets, provides immediate static fallback images.

const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY || '';
const pexelsCache = new Map();

/**
 * Fetch dynamic destination photos from Pexels if API key is provided,
 * otherwise safely returns null so curated fallback images are used.
 */
export async function fetchPexelsPhotos(query, perPage = 10) {
  if (!PEXELS_API_KEY || !query) {
    return null;
  }

  const cacheKey = `${query.toLowerCase()}_${perPage}`;
  if (pexelsCache.has(cacheKey)) {
    return pexelsCache.get(cacheKey);
  }

  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query + ' luxury travel')}&per_page=${perPage}&orientation=landscape`;
    const res = await fetch(url, {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    if (!res.ok) {
      console.warn(`Pexels API responded with status ${res.status}`);
      return null;
    }

    const data = await res.json();
    const photos = (data.photos || []).map((p) => p.src?.large2x || p.src?.large || p.src?.medium);
    pexelsCache.set(cacheKey, photos);
    return photos;
  } catch (err) {
    console.warn('Pexels API fetch error:', err.message);
    return null;
  }
}
