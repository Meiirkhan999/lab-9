export interface ItemLike {
  title: string
  category?: string
}

export function expensiveSqrtSum(iterations: number): number {
  let result = 0
  for (let i = 0; i < iterations; i++) result += Math.sqrt(i)
  return result
}

export function formatMs(ms: number): string {
  return `${ms.toFixed(1)} ms`
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

export function randomInt(min: number, max: number): number {
  const lo = Math.ceil(min)
  const hi = Math.floor(max)
  return Math.floor(Math.random() * (hi - lo + 1)) + lo
}

export function makeUser(id: number) {
  return {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
  }
}

export function normalizeFilter(filter: string): string {
  return filter.trim().toLowerCase()
}

export function filterByText<T extends ItemLike>(items: T[], filter: string): T[] {
  const q = normalizeFilter(filter)
  if (!q) return items
  return items.filter((item) => {
    const title = item.title.toLowerCase()
    const category = (item.category ?? '').toLowerCase()
    return title.includes(q) || category.includes(q)
  })
}

export function sortByTitle<T extends ItemLike>(items: T[]): T[] {
  return [...items].sort((a, b) => a.title.localeCompare(b.title))
}

export function groupCountByCategory<T extends { category: string }>(
  items: T[],
): Record<string, number> {
  const map: Record<string, number> = {}
  for (const item of items) map[item.category] = (map[item.category] ?? 0) + 1
  return map
}

export function measure<T>(label: string, fn: () => T): { value: T; ms: number } {
  const start = performance.now()
  const value = fn()
  const ms = performance.now() - start
  console.log(`${label}: ${formatMs(ms)}`)
  return { value, ms }
}

