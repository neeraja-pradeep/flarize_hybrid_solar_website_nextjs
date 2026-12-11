/** Opens absolute http(s) links in a new tab, as the design does for WhatsApp. */
export function externalLinkProps(href: string, isNewTab?: boolean) {
  const opensNewTab = isNewTab ?? href.startsWith('https://wa.me/');
  return opensNewTab ? { target: '_blank', rel: 'noopener' } : {};
}
