import type { VolumeResponse, VolumesResponse } from '../api/types';

export function volume(id: string, overrides: Partial<VolumeResponse['volumeInfo']> = {}, saleInfo: VolumeResponse['saleInfo'] = { saleability: 'NOT_FOR_SALE' }): VolumeResponse {
  return {
    id,
    volumeInfo: {
      title: `Book ${id}`,
      authors: [`Author ${id}`],
      imageLinks: { thumbnail: `http://books.google.com/books/content?id=${id}&img=1&zoom=1&edge=curl` },
      infoLink: `https://books.google.com/books?id=${id}`,
      ...overrides,
    },
    saleInfo,
  };
}

export const forSale = (amount: number, currencyCode = 'PLN'): VolumeResponse['saleInfo'] => ({
  saleability: 'FOR_SALE',
  retailPrice: { amount, currencyCode },
});

export function page(items: VolumeResponse[], totalItems = items.length): VolumesResponse {
  return { totalItems, items };
}
