/**
 * Badge - use via app.js (inline).
 * Props: { text, variant? = 'default' | 'role' | 'dept' | 'success' | 'featured', icon? }
 */
export default function Badge({ text, variant = 'default', icon = '' }) {
    const iconMarkup = icon ? `<i data-feather="${icon}" class="badge-icon"></i>` : '';
    return `<span class="badge badge-${variant}">${iconMarkup}${text}</span>`;
}
