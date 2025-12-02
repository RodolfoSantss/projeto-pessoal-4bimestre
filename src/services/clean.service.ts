export function cleanName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

export function cleanAddress(address: string): string {
  return address.trim().replace(/\s+/g, " ").replace(/[^\w\s.,-]/g, "")
}
