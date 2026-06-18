/**
 * BackButton - use via app.js (inline).
 * Props: { href?, label?, ariaLabel? }
 */
export default function BackButton({ href = '#/', label = '', ariaLabel = 'Go back' }) {
    const content = label ? `<i data-feather="arrow-left"></i> ${label}` : '<i data-feather="arrow-left"></i>';
    const extraClass = label ? ' back-btn-with-label' : '';
    return `<a href="${href}" class="back-btn${extraClass}" data-link aria-label="${ariaLabel}">${content}</a>`;
}
