
const categoryMapping = {
  posters: 'posters',
  calendars: 'calendars',
  bookmarks: 'bookmarks',
  'invitation-cards': 'invitations',
  't-shirts': 'tshirts',
  'coffee-mugs': 'mugs',
  'fridge-magnets': 'magnets',
  coasters: 'coasters',
}

async function request(path, signal) {
  const response = await fetch(`/api${path}`, {
    signal,
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(
      `Catalogue API error: ${response.status}`
    )
  }

  return response.json()
}

export async function getProducts({
  category,
  featured,
  query,
  signal,
} = {}) {
  const params = new URLSearchParams()

  if (category) {
    params.set(
      'category',
      categoryMapping[category] ?? category
    )
  }

  if (typeof featured === 'boolean') {
    params.set('featured', String(featured))
  }

  if (query) {
    params.set('q', query)
  }

  const search = params.toString()

  const result = await request(
    `/products${search ? `?${search}` : ''}`,
    signal
  )

  return result.data
}

export async function getProduct(id, signal) {
  const result = await request(
    `/products/${encodeURIComponent(id)}`,
    signal
  )

  return result.data
}

export async function getCategories(signal) {
  const result = await request('/categories', signal)

  return result.data
}

export async function getHealth(signal) {
  return request('/health', signal)
}
