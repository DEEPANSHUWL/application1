export default class Router {
    constructor(routes) {
        this.routes = routes;

        // Bind methods
        this.handleLocation = this.handleLocation.bind(this);
        this.route = this.route.bind(this);

        // Listen to popstate (back/forward button)
        window.addEventListener('popstate', this.handleLocation);

        // Intercept all clicks for SPA navigation
        document.body.addEventListener('click', e => {
            if (e.target.matches('[data-link]') || e.target.closest('[data-link]')) {
                e.preventDefault();
                const link = e.target.matches('[data-link]') ? e.target : e.target.closest('[data-link]');
                this.route(link.href);
            }
        });
    }

    route(href) {
        window.history.pushState({}, "", href);
        this.handleLocation();
        window.dispatchEvent(new Event('route-change'));
    }

    async handleLocation() {
        // Hash based or Path based? Using path based but might need fallback for local file:// which behaves differently.
        // For file:// usage, it's tricky. Let's assume we use hash router if no server.
        // Actually, for simple local file testing, HashRouter is safer.
        // Let's implement a simple Hash lookup for robustness in non-server environments

        let path = window.location.hash.slice(1) || '/';

        const route = this.routes[path] || this.routes['/'];

        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = await route();
            if (window.feather) window.feather.replace();
        }
    }
}
