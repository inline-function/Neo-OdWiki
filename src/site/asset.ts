// 拼接 public 资源路径，兼容 GitHub Pages 的子路径部署（Vite base: './'）
export function asset(path: string): string {
  if (!path) return path
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }
  const clean = path.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL || '/'
  // 相对 base 部署时，用当前文档地址解析成绝对路径，兼容 hash 路由与子目录部署
  if (base === './' && typeof document !== 'undefined') {
    return new URL(clean, document.baseURI).href
  }
  return `${base}${clean}`
}
