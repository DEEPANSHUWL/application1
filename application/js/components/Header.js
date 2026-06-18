/**
 * Header component - use via app.js (inline). Renders app header with logo, nav, and mobile toggle.
 * Active route is set by app.js on 'route-change' and initial load.
 */
export default function Header() {
    return `
        <header class="header" role="banner">
            <div class="container header-inner flex items-center justify-between">
                <a href="#/" class="logo flex items-center" data-link aria-label="UniApp Home">
                    <div class="logo-icon">
                        <i data-feather="book-open"></i>
                    </div>
                    <span class="logo-text">UniApp</span>
                </a>
                <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">
                    <i data-feather="menu"></i>
                </button>
                <nav class="nav-links flex items-center" role="navigation" aria-label="Main">
                    <a href="#/" class="nav-item" data-link>Dashboard</a>
                    <a href="#/map" class="nav-item" data-link>Map</a>
                    <a href="#/search" class="nav-item" data-link>Search</a>
                    <a href="#/" class="nav-item nav-item-avatar" data-link aria-label="My dashboard">
                        <img src="https://ui-avatars.com/api/?name=John+Doe&background=0056b3&color=fff" alt="" class="avatar">
                    </a>
                </nav>
            </div>
        </header>
    `;
}
