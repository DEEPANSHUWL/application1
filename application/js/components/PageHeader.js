/**
 * PageHeader - use via app.js (inline). Requires BackButton in scope or passed as dependency.
 * Props: { backHref?, title, subtitle?, rightSlot? }
 */
export default function PageHeader({ backHref = '', title, subtitle = '', rightSlot = '' }, BackButtonFn) {
    const back = backHref && BackButtonFn ? BackButtonFn({ href: backHref }) : (backHref ? `<a href="${backHref}" class="back-btn" data-link aria-label="Go back"><i data-feather="arrow-left"></i></a>` : '');
    return `
        <div class="page-header flex items-center gap-3">
            ${back ? `<div class="page-header-back">${back}</div>` : ''}
            <div class="page-header-text flex-1">
                <h1 class="page-header-title">${title}</h1>
                ${subtitle ? `<p class="page-header-subtitle">${subtitle}</p>` : ''}
            </div>
            ${rightSlot ? `<div class="page-header-right">${rightSlot}</div>` : ''}
        </div>
    `;
}
