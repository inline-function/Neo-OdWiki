// 拼接 public 资源路径，兼容 GitHub Pages 的子路径部署（Vite base: './'）
export function asset(path: string): string {
  if (!path) return path
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}
