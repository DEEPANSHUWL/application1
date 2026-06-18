/**
 * Card component - use via app.js (inline) or import when using modules.
 * Props: { title, icon, link, color?, description?, bgImage?, badge?, ariaLabel? }
 */
export default function Card({ title, icon, link, color = 'var(--primary-blue)', description = '', bgImage = '', badge = '', ariaLabel }) {
    const label = ariaLabel != null ? ariaLabel : title;
    if (bgImage) {
        const badgeMarkup = badge ? `<span class="badge badge-featured">${badge}</span>` : '';
        return `
            <a href="${link}" class="dashboard-card image-card" data-link style="background-image: url('${bgImage}');" aria-label="${label}">
                <div class="card-overlay">
                    <div class="card-content">
                        ${badgeMarkup}
                        <h3>${title}</h3>
                        ${description ? `<p>${description}</p>` : ''}
                    </div>
                    <div class="card-icon-small">
                        <i data-feather="${icon}"></i>
                    </div>
                </div>
            </a>
        `;
    }
    const badgeMarkup = badge ? `<span class="badge badge-default">${badge}</span>` : '';
    return `
        <a href="${link}" class="dashboard-card" data-link style="--card-color: ${color}" aria-label="${label}">
            <div class="card-icon">
                <i data-feather="${icon}"></i>
            </div>
            <div class="card-content">
                ${badgeMarkup}
                <h3>${title}</h3>
                ${description ? `<p>${description}</p>` : ''}
            </div>
            <div class="card-arrow">
                <i data-feather="chevron-right"></i>
            </div>
        </a>
    `;
}
