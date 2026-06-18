
// ==========================================
// Components
// ==========================================

/** Back button link - use href and optional label */
const BackButton = ({ href = '#/', label = '', ariaLabel = 'Go back' }) => {
    const content = label ? `<i data-feather="arrow-left"></i> ${label}` : '<i data-feather="arrow-left"></i>';
    const extraClass = label ? ' back-btn-with-label' : '';
    return `<a href="${href}" class="back-btn${extraClass}" data-link aria-label="${ariaLabel}">${content}</a>`;
};

/** Page header with optional back button, title, subtitle */
const PageHeader = ({ backHref = '', title, subtitle = '', rightSlot = '' }) => {
    const back = backHref ? BackButton({ href: backHref }) : '';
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
};

/** Badge - variant: default | role | dept | success | featured */
const Badge = ({ text, variant = 'default', icon = '' }) => {
    const iconMarkup = icon ? `<i data-feather="${icon}" class="badge-icon"></i>` : '';
    return `<span class="badge badge-${variant}">${iconMarkup}${text}</span>`;
};

/** Enhanced Card: title, icon, link, color, description, bgImage, badge, ariaLabel */
const Card = ({ title, icon, link, color = 'var(--primary-blue)', description = '', bgImage = '', badge = '', ariaLabel = title }) => {
    if (bgImage) {
        return `
            <a href="${link}" class="dashboard-card image-card" data-link style="background-image: url('${bgImage}');" aria-label="${ariaLabel}">
                <div class="card-overlay">
                    <div class="card-content">
                        ${badge ? Badge({ text: badge, variant: 'featured' }) : ''}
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
    return `
        <a href="${link}" class="dashboard-card" data-link style="--card-color: ${color}" aria-label="${ariaLabel}">
            <div class="card-icon">
                <i data-feather="${icon}"></i>
            </div>
            <div class="card-content">
                ${badge ? Badge({ text: badge, variant: 'default' }) : ''}
                <h3>${title}</h3>
                ${description ? `<p>${description}</p>` : ''}
            </div>
            <div class="card-arrow">
                <i data-feather="chevron-right"></i>
            </div>
        </a>
    `;
};

/** Header with active-route highlighting (set on route-change) */
const Header = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Logout handler
    setTimeout(() => {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('username');
                window.location.hash = '#/login';
                window.location.reload();
            });
        }
    }, 0);

    const setActiveNav = () => {
        const hash = (window.location.hash || '#/').slice(1) || '/';
        document.querySelectorAll('.nav-item').forEach(el => {
            const linkHash = (el.getAttribute('href') || '#/').replace('#', '') || '/';
            el.classList.toggle('active', linkHash === hash);
        });
    };
    // Run once on render and when route changes
    if (typeof window !== 'undefined') {
        setTimeout(setActiveNav, 0);
        window.addEventListener('route-change', setActiveNav);
    }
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
                    ${isLoggedIn ?
            `<a href="#" id="logout-btn" class="nav-item" data-link>Logout</a>` :
            `<a href="#/login" class="nav-item" data-link>Login</a>`
        }
                    <a href="#/" class="nav-item nav-item-avatar" data-link aria-label="My dashboard">
                        <img src="https://ui-avatars.com/api/?name=John+Doe&background=0056b3&color=fff" alt="" class="avatar">
                    </a>
                </nav>
            </div>
        </header>
        <style>
            .header {
                background-color: var(--white);
                box-shadow: var(--shadow-sm);
                padding: var(--spacing-sm) 0;
                margin-bottom: var(--spacing-lg);
                position: sticky;
                top: 0;
                z-index: 100;
            }
            .header-inner {
                height: 48px;
            }
            .logo {
                gap: 0.75rem;
                font-weight: 700;
                font-size: 1.25rem;
                color: var(--primary-blue);
                text-decoration: none;
            }
            .logo:hover { color: var(--primary-dark); }
            .logo-icon {
                background: var(--secondary-blue);
                padding: 8px;
                border-radius: var(--radius-md);
                color: var(--primary-blue);
                display: flex;
            }
            .nav-toggle {
                display: none;
                align-items: center;
                justify-content: center;
                width: 40px;
                height: 40px;
                border: none;
                background: transparent;
                color: var(--text-main);
                cursor: pointer;
                border-radius: var(--radius-md);
            }
            .nav-toggle:hover { background: var(--secondary-blue); color: var(--primary-blue); }
            .nav-links {
                gap: 1.5rem;
            }
            .nav-item {
                font-weight: 500;
                color: var(--text-light);
                transition: color 0.2s;
                font-size: 0.95rem;
            }
            .nav-item:hover, .nav-item.active {
                color: var(--primary-blue);
            }
            .nav-item-avatar .avatar {
                width: 36px;
                height: 36px;
                border-radius: 50%;
                cursor: pointer;
                display: block;
            }
            .badge-icon { width: 12px; height: 12px; vertical-align: -2px; margin-right: 4px; }
            @media (max-width: 640px) {
                .nav-toggle { display: flex; }
                .nav-links {
                    position: fixed;
                    top: 56px;
                    right: 0;
                    width: 220px;
                    background: var(--white);
                    box-shadow: var(--shadow-lg);
                    flex-direction: column;
                    padding: var(--spacing-md);
                    gap: 0;
                    border-radius: 0 0 0 var(--radius-lg);
                    transform: translateX(100%);
                    transition: transform 0.25s ease;
                    z-index: 99;
                }
                .nav-links.is-open { transform: translateX(0); }
                .nav-links .nav-item {
                    padding: 0.75rem 1rem;
                    width: 100%;
                    border-radius: var(--radius-md);
                }
                .nav-links .nav-item:hover { background: var(--secondary-blue); }
            }
        </style>
    `;
};

// ==========================================
// Pages
// ==========================================

const Home = () => {
    const username = localStorage.getItem('username') || 'Student';
    return `
        <section class="dashboard">
            <div class="welcome-section">
                <h1>Welcome back, ${username}</h1>
                <p>What would you like to do today?</p>
            </div>
            
            <div class="grid dashboard-grid">
                ${Card({
        title: 'Campus Blocks',
        icon: 'map',
        link: '#/map',
        bgImage: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=600&q=80', // Modern Tech Campus
        description: 'Explore Buildings'
    })}
                ${Card({
        title: 'Find Faculty',
        icon: 'search',
        link: '#/search',
        bgImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80', // Data overlay / tech
        description: 'Search Directory'
    })}
                ${Card({
        title: 'Navigation',
        icon: 'navigation',
        link: '#/navigation',
        bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80', // Abstract Tech Map
        description: 'Indoor Pathfinding'
    })}
                ${Card({
        title: 'Class Schedule',
        icon: 'calendar',
        link: '#/schedule',
        bgImage: 'https://images.unsplash.com/photo-1506784926709-22f1ec395907?auto=format&fit=crop&w=600&q=80', // Digital Calendar/Abstract
        description: 'Your Timetable'
    })}
                ${Card({
        title: 'Events',
        icon: 'bell',
        link: '#/events',
        bgImage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80', // Conference / Tech Event
        description: 'Campus Activities'
    })}
            </div>
        </section>
        <style>
            .welcome-section {
                margin-bottom: var(--spacing-lg);
            }
            .welcome-section h1 {
                font-size: 1.75rem;
                margin-bottom: 0.5rem;
                color: var(--text-main);
            }
            .welcome-section p {
                color: var(--text-light);
            }
            
            .dashboard-grid {
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: var(--spacing-md);
            }

            /* Card Styles specific to Dashboard */
            .dashboard-card {
                background: white;
                border-radius: var(--radius-lg);
                padding: var(--spacing-md);
                display: flex;
                align-items: center;
                gap: var(--spacing-md);
                box-shadow: var(--shadow-sm);
                transition: all 0.3s ease;
                border: 1px solid transparent;
                cursor: pointer;
            }
            
            .dashboard-card:hover {
                transform: translateY(-4px);
                box-shadow: var(--shadow-md);
                border-color: rgba(0,0,0,0.05);
            }

            /* Image Card Styles */
            .image-card {
                height: 160px;
                background-size: cover;
                background-position: center;
                position: relative;
                overflow: hidden;
                padding: 0;
                align-items: flex-end;
            }

            .card-overlay {
                background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.1));
                width: 100%;
                padding: var(--spacing-md);
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                color: white;
            }

            .image-card h3 {
                color: white !important;
                font-size: 1.25rem;
                margin-bottom: 0.25rem;
                text-shadow: 0 2px 4px rgba(0,0,0,0.3);
            }

            .image-card p {
                color: rgba(255,255,255,0.9) !important;
                font-size: 0.9rem;
            }

            .card-icon-small {
                background: rgba(255,255,255,0.2);
                padding: 8px;
                border-radius: 50%;
                backdrop-filter: blur(4px);
            }

            .dashboard-card:hover {
                transform: translateY(-4px);
                box-shadow: var(--shadow-md);
            }

            .card-icon {
                width: 48px;
                height: 48px;
                border-radius: 12px;
                background-color: var(--card-color);
                color: white; /* Fallback */
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                opacity: 0.1; /* BG opacity style */
                position: relative;
            }
            
            /* Trick to get the color with opacity for BG and solid for Icon */
            .card-icon {
                background-color: color-mix(in srgb, var(--card-color) 15%, transparent);
                color: var(--card-color);
            }

            .card-content {
                flex: 1;
            }

            .card-content h3 {
                font-size: 1.1rem;
                font-weight: 600;
                margin-bottom: 0.25rem;
                color: var(--text-main);
            }
            
            .card-content p {
                font-size: 0.875rem;
                color: var(--text-light);
            }

            .card-arrow {
                color: var(--text-light);
                opacity: 0;
                transform: translateX(-10px);
                transition: all 0.3s;
            }

            .dashboard-card:hover .card-arrow {
                opacity: 1;
                transform: translateX(0);
            }
        </style>
    `;
};

const CampusMap = () => {
    return `
        ${PageHeader({ backHref: '#/', title: 'Campus Map', subtitle: 'Explore our university campus' })}
        
        <div class="map-container card">
            <!-- Using a placeholder pattern for the map background -->
            <div class="map-visual">
                <div class="map-grid"></div>
                
                <!-- Interactive Blocks with Tap to Explore style -->
                <a href="#/department" class="map-pin-card block-ai" data-link>
                    <div class="pin-content">
                        <span class="pin-title">AI Block</span>
                        <span class="pin-action">Tap to Explore</span>
                    </div>
                    <div class="pin-triangle"></div>
                </a>

                <div class="map-pin-card block-cs">
                    <div class="pin-content">
                        <span class="pin-title">CS Block</span>
                        <span class="pin-action">Tap to Explore</span>
                    </div>
                    <div class="pin-triangle"></div>
                </div>

                <div class="map-pin-card block-mech">
                    <div class="pin-content">
                        <span class="pin-title">Mechanical Block</span>
                        <span class="pin-action">Tap to Explore</span>
                    </div>
                    <div class="pin-triangle"></div>
                </div>

                <!-- You are here indicator -->
                <div class="you-are-here">
                    <div class="pulse"></div>
                    <span>You are here</span>
                </div>
            </div>
        </div>

        <style>
            .map-container {
                padding: var(--spacing-sm);
                background: white;
                height: 500px;
                position: relative;
                overflow: hidden;
            }

            .map-visual {
                width: 100%;
                height: 100%;
                background-color: #e5e7eb;
                background-image: 
                    url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80'); /* Modern City/Campus Aerial */
                background-size: cover;
                background-position: center;
                border-radius: var(--radius-md);
                position: relative;
            }

            .map-grid {
                position: absolute;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(255,255,255,0.1); /* Slight overlay */
            }

            /* Tap To Explore Pin Style */
            .map-pin-card {
                position: absolute;
                display: flex;
                flex-direction: column;
                align-items: center;
                cursor: pointer;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                text-decoration: none;
                z-index: 10;
            }

            .map-pin-card:hover {
                transform: scale(1.1) translateY(-5px);
                z-index: 20;
            }

            .pin-content {
                background: rgba(20, 30, 70, 0.85); /* Dark blue glass */
                backdrop-filter: blur(8px);
                padding: 12px 16px;
                border-radius: 12px;
                border: 1px solid rgba(255,255,255,0.2);
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                text-align: center;
                min-width: 120px;
            }

            .pin-title {
                display: block;
                color: white;
                font-weight: 700;
                font-size: 1rem;
                margin-bottom: 4px;
            }

            .pin-action {
                display: block;
                background: var(--primary-blue);
                color: white;
                padding: 4px 10px;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 500;
            }

            .pin-triangle {
                width: 0; 
                height: 0; 
                border-left: 10px solid transparent;
                border-right: 10px solid transparent;
                border-top: 10px solid rgba(20, 30, 70, 0.85);
                margin-top: -1px;
            }

            /* Block Positions */
            .block-ai {
                top: 25%;
                left: 20%;
            }

            .block-cs {
                top: 55%;
                right: 30%;
            }

            .block-mech {
                bottom: 25%;
                left: 35%;
            }

            .you-are-here {
                position: absolute;
                bottom: 20px;
                right: 20px;
                display: flex;
                align-items: center;
                gap: 8px;
                background: var(--primary-blue);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                box-shadow: var(--shadow-md);
                font-size: 0.85rem;
                font-weight: 600;
            }

            .pulse {
                width: 10px;
                height: 10px;
                background-color: white;
                border-radius: 50%;
                position: relative;
            }

            .pulse::after {
                content: '';
                position: absolute;
                top: -4px;
                left: -4px;
                right: -4px;
                bottom: -4px;
                border: 2px solid white;
                border-radius: 50%;
                animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
            }

            @keyframes pulse-ring {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(1.5); opacity: 0; }
            }
        </style>
    `;
};

const Department = () => {
    return `
        <div class="dept-hero">
            <div class="dept-overlay">
                <!-- Back Button Overlay -->
                <a href="#/map" class="back-btn-overlay" style="position:absolute; top: 1rem; left: 1rem; color: white; background: rgba(0,0,0,0.3); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%; backdrop-filter: blur(4px); z-index: 20;"><i data-feather="arrow-left"></i></a>
                
                <div class="container slide-up" style="height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 2rem;">
                    <span class="badge">Department of Technology</span>
                    <h1>Artificial Intelligence (AI) Block</h1>
                    <p><i data-feather="map-pin" style="width: 16px; height: 16px;"></i> Building B, North Campus</p>
                </div>
            </div>
        </div>

        <section class="container" style="margin-top: -3rem; position: relative; z-index: 10;">
            <div class="dept-actions-stack">
                <a href="#/search?q=labs" class="btn-block btn-blue" data-link>
                    <span>Labs & Offices</span>
                </a>

                <a href="#/" class="btn-block btn-blue-dark" data-link>
                    <span>Classrooms</span>
                </a>

                <a href="#/navigation" class="btn-block btn-blue-darker" data-link>
                    <span>Lobby</span>
                </a>
            </div>

            <div class="card faculty-preview">
                <div class="flex justify-between items-center mb-4">
                    <h3>Key Faculty</h3>
                    <a href="#/search" style="color: var(--primary-blue); font-size: 0.9rem;" data-link>View All</a>
                </div>
                <!-- Mini Profile Card for HOD -->
                <a href="#/profile" class="mini-profile" data-link>
                    <img src="https://ui-avatars.com/api/?name=Dr+Smith&background=EB4D4B&color=fff" alt="HOD">
                    <div>
                        <h4>Dr. Robert Smith</h4>
                        <span class="role">Head of Department</span>
                    </div>
                    <div class="status-dot"></div>
                </a>
            </div>
        </section>

        <style>
            .dept-hero {
                height: 300px;
                background-image: url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80'); /* Futuristic Matrix/Lab */
                background-size: cover;
                background-position: center;
                position: relative;
                margin-top: -2rem; /* Pull up behind header padding if needed, or just normal flow */
                margin-bottom: var(--spacing-xl);
                border-radius: 0 0 var(--radius-xl) var(--radius-xl);
                overflow: hidden;
            }

            .dept-overlay {
                background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
                height: 100%;
                width: 100%;
                color: white;
            }

            .dept-overlay h1 {
                margin: 0.5rem 0;
                color: white;
            }

            .badge {
                background: rgba(255,255,255,0.2);
                padding: 4px 12px;
                border-radius: 20px;
                font-size: 0.8rem;
                backdrop-filter: blur(4px);
                display: inline-block;
            }

            /* Stacked Buttons */
            .dept-actions-stack {
                display: flex;
                flex-direction: column;
                gap: 1rem;
                max-width: 500px;
                margin: 0 auto 2rem;
            }

            .btn-block {
                display: block;
                padding: 1.25rem 2rem;
                border-radius: var(--radius-lg);
                color: white;
                font-weight: 600;
                text-align: center;
                transition: transform 0.2s, box-shadow 0.2s;
                text-decoration: none;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }

            .btn-block:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 12px rgba(0,0,0,0.2);
            }

            .btn-blue { background-color: #1e3a8a; } /* dark blue */
            .btn-blue-dark { background-color: #1d4ed8; } /* medium blue */
            .btn-blue-darker { background-color: #172554; } /* darker blue */
            
            /* Gradient look from reference */
            .btn-blue { background: linear-gradient(135deg, #1e3a8a, #2563eb); }
            .btn-blue-dark { background: linear-gradient(135deg, #1e40af, #3b82f6); }
            .btn-blue-darker { background: linear-gradient(135deg, #172554, #1e3a8a); }


            .faculty-preview {
                margin-bottom: 2rem;
            }

            .mini-profile {
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem;
                border: 1px solid #eee;
                border-radius: var(--radius-md);
                transition: background 0.2s;
            }

            .mini-profile:hover {
                background: #f9fafb;
            }

            .mini-profile img {
                width: 48px;
                height: 48px;
                border-radius: 50%;
            }

            .mini-profile h4 {
                font-size: 1rem;
                margin-bottom: 0.1rem;
            }

            .mini-profile .role {
                font-size: 0.85rem;
                color: var(--text-light);
            }

            .status-dot {
                width: 10px;
                height: 10px;
                background: var(--success);
                border-radius: 50%;
                margin-left: auto;
                box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
            }
        </style>
    `;
};

const SmartSearch = () => {
    setTimeout(() => {
        const input = document.getElementById('searchInput');
        if (input) input.focus();
    }, 100);

    return `
        <div class="search-page">
            <div class="search-header slide-up">
                <div class="flex items-center justify-center gap-3 mb-4 search-header-row">
                    <div class="search-back-wrap">${BackButton({ href: '#/', ariaLabel: 'Back to dashboard' })}</div>
                    <h1>Find Faculty & Rooms</h1>
                </div>
                <div class="search-bar-container">
                    <i data-feather="search" class="search-icon"></i>
                    <input type="text" id="searchInput" placeholder="e.g. 'HOD AI Department' or 'Room 302'" value="HOD AI Department">
                    <button class="btn btn-primary active-scale">Search</button>
                </div>
            </div>

            <div class="search-results">
                <h2>Top Result</h2>
                
                <!-- Result Card -->
                <a href="#/profile" class="result-card card" data-link>
                    <div class="profile-image">
                        <img src="https://ui-avatars.com/api/?name=Dr+Smith&background=EB4D4B&color=fff&size=128" alt="Dr Smith">
                    </div>
                    <div class="profile-info">
                        <div class="badges">
                            <span class="badge badge-role">Head of Department</span>
                            <span class="badge badge-dept">AI Dept</span>
                        </div>
                        <h3>Dr. Robert Smith</h3>
                        <div class="details">
                            <div class="detail-item">
                                <i data-feather="map-pin"></i>
                                <span>Room 305, 3rd Floor</span>
                            </div>
                            <div class="detail-item">
                                <i data-feather="clock"></i>
                                <span class="text-success">Present Now</span>
                            </div>
                        </div>
                    </div>
                    <div class="action-arrow">
                        <i data-feather="chevron-right"></i>
                    </div>
                </a>

                <h2 style="margin-top: 2rem; color: var(--text-light); font-size: 1rem;">Recent Searches</h2>
                <div class="recent-searches">
                    <span class="search-tag"><i data-feather="clock" size="14"></i> AI Labs</span>
                    <span class="search-tag"><i data-feather="clock" size="14"></i> Library</span>
                    <span class="search-tag"><i data-feather="clock" size="14"></i> Dr. Sarah</span>
                </div>
            </div>
        </div>

        <style>
            .search-header {
                text-align: center;
                margin-bottom: var(--spacing-lg);
            }
            .search-header-row { position: relative; }
            .search-back-wrap { position: absolute; left: 0; }

            .search-bar-container {
                position: relative;
                max-width: 600px;
                margin: 1.5rem auto 0;
                display: flex;
                gap: 0.5rem;
            }

            .search-bar-container input {
                width: 100%;
                padding: 1rem 1rem 1rem 3rem;
                border: 2px solid #e5e7eb;
                border-radius: var(--radius-lg);
                font-size: 1rem;
                outline: none;
                transition: border-color 0.2s;
            }

            .search-bar-container input:focus {
                border-color: var(--primary-blue);
            }

            .search-icon {
                position: absolute;
                left: 1rem;
                top: 50%;
                transform: translateY(-50%);
                color: var(--text-light);
            }

            .search-results {
                max-width: 800px;
                margin: 0 auto;
            }

            .result-card {
                display: flex;
                align-items: center;
                gap: var(--spacing-md);
                padding: var(--spacing-md);
                cursor: pointer;
                transition: transform 0.2s, box-shadow 0.2s;
            }

            .result-card:hover {
                transform: translateY(-2px);
                box-shadow: var(--shadow-md);
            }

            .profile-image img {
                width: 80px;
                height: 80px;
                border-radius: var(--radius-md);
                object-fit: cover;
            }

            .profile-info {
                flex: 1;
            }

            .badges {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 0.5rem;
            }

            .badge {
                font-size: 0.75rem;
                padding: 2px 8px;
                border-radius: 4px;
                font-weight: 600;
            }

            .badge-role {
                background: #e0e7ff;
                color: #4338ca;
            }

            .badge-dept {
                background: #f3f4f6;
                color: #4b5563;
            }

            .profile-info h3 {
                margin-bottom: 0.5rem;
                font-size: 1.25rem;
            }

            .details {
                display: flex;
                gap: 1.5rem;
                color: var(--text-light);
                font-size: 0.9rem;
            }

            .detail-item {
                display: flex;
                align-items: center;
                gap: 6px;
            }

            .text-success {
                color: var(--success);
                font-weight: 500;
            }

            .recent-searches {
                display: flex;
                gap: 0.5rem;
                flex-wrap: wrap;
                margin-top: 1rem;
            }

            .search-tag {
                background: white;
                padding: 6px 12px;
                border-radius: 20px;
                font-size: 0.85rem;
                color: var(--text-light);
                border: 1px solid #e5e7eb;
                display: flex;
                align-items: center;
                gap: 6px;
            }
        </style>
    `;
};

const Profile = () => {
    return `
        <div class="profile-page">
            <div class="back-nav" style="margin-bottom: 1rem;">
                ${BackButton({ href: '#/search', label: 'Back to Search', ariaLabel: 'Back to search results' })}
            </div>

            <div class="card profile-header-card">
                <div class="profile-cover"></div>
                <div class="profile-content">
                    <div class="profile-main">
                        <div class="avatar-large">
                            <img src="https://ui-avatars.com/api/?name=Dr+Smith&background=EB4D4B&color=fff&size=200" alt="Profile">
                        </div>
                        <div class="info-block">
                            <div class="flex items-center justify-between">
                                <div>
                                    <h1>Dr. Robert Smith</h1>
                                    <p class="role-text">Head of Department • AI Department</p>
                                </div>
                                <span class="status-badge present">
                                    <span class="dot"></span> Present in Office
                                </span>
                            </div>
                            
                            <div class="contact-grid">
                                <div class="contact-item">
                                    <i data-feather="map-pin"></i>
                                    <div>
                                        <span>Room 305</span>
                                        <small>3rd Floor, AI Block</small>
                                    </div>
                                </div>
                                <div class="contact-item">
                                    <i data-feather="mail"></i>
                                    <div>
                                        <span>r.smith@uni.edu</span>
                                        <small>Email</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h3 style="margin: 2rem 0 1rem;">Weekly Schedule</h3>
            <div class="schedule-grid">
                ${['Mon', 'Tue', 'Wed'].map(day => `
                    <div class="schedule-day card">
                        <div class="day-header">${day}</div>
                        <div class="timeline">
                            <div class="time-slot">
                                <span class="time">09:00 AM</span>
                                <div class="event">
                                    <span class="event-title">AI Principles</span>
                                    <span class="event-loc">Room 101</span>
                                </div>
                            </div>
                            <div class="time-slot">
                                <span class="time">11:00 AM</span>
                                <div class="event office-hours">
                                    <span class="event-title">Office Hours</span>
                                    <span class="event-loc">Room 305</span>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div style="text-align: center; margin-top: 2rem;">
                <a href="#/navigation" class="btn btn-primary" data-link>
                    <i data-feather="navigation"></i> Navigate to Office
                </a>
            </div>
        </div>

        <style>
            .profile-header-card {
                padding: 0;
                overflow: hidden;
            }
            
            .profile-cover {
                height: 120px;
                background: linear-gradient(to right, var(--primary-blue), var(--accent-color));
            }

            .profile-content {
                padding: 0 var(--spacing-lg) var(--spacing-lg);
            }

            .profile-main {
                display: flex;
                gap: var(--spacing-lg);
                margin-top: -40px;
            }

            .avatar-large img {
                width: 140px;
                height: 140px;
                border-radius: 50%;
                border: 4px solid white;
                box-shadow: var(--shadow-md);
            }

            .info-block {
                flex: 1;
                padding-top: 48px;
            }

            .role-text {
                color: var(--text-light);
                font-size: 1.1rem;
            }

            .status-badge {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 16px;
                border-radius: 20px;
                font-weight: 600;
                font-size: 0.9rem;
            }

            .status-badge.present {
                background-color: #dcfce7;
                color: #15803d;
            }

            .status-badge .dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background-color: currentColor;
            }

            .contact-grid {
                display: flex;
                gap: 2rem;
                margin-top: 1.5rem;
                padding-top: 1.5rem;
                border-top: 1px solid #f3f4f6;
            }

            .contact-item {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .contact-item i {
                color: var(--primary-blue);
            }

            .contact-item div {
                display: flex;
                flex-direction: column;
                line-height: 1.2;
            }

            .contact-item span {
                font-weight: 600;
            }

            .contact-item small {
                color: var(--text-light);
            }

            .schedule-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 1rem;
            }

            .schedule-day {
                padding: 0;
            }

            .day-header {
                background: #f9fafb;
                padding: 1rem;
                font-weight: 600;
                text-align: center;
                border-bottom: 1px solid #eee;
            }

            .timeline {
                padding: 1rem;
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }

            .time-slot {
                display: flex;
                gap: 1rem;
            }

            .time {
                font-size: 0.8rem;
                color: var(--text-light);
                width: 60px;
                padding-top: 4px;
            }

            .event {
                flex: 1;
                background: #e0e7ff;
                padding: 8px;
                border-radius: 6px;
                border-left: 3px solid var(--primary-blue);
            }
            .event.office-hours {
                background: #fef3c7;
                border-left-color: #d97706;
            }

            .event-title {
                display: block;
                font-weight: 600;
                font-size: 0.9rem;
            }

            .event-loc {
                font-size: 0.8rem;
                color: var(--text-main);
                opacity: 0.8;
            }
            
            /* Responsive adjust for profile */
            @media (max-width: 768px) {
                .profile-main {
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    margin-top: -60px;
                }
                .info-block {
                    padding-top: 1rem;
                }
                .contact-grid {
                    justify-content: center;
                    flex-wrap: wrap;
                }
                .flex.items-center.justify-between {
                    flex-direction: column;
                    gap: 1rem;
                }
            }
        </style>
    `;
};

const IndoorNavigation = () => {
    return `
        <div class="nav-page">
            <div class="nav-header flex justify-between items-center mb-4">
                <div class="flex items-center gap-3">
                    <a href="#/" class="back-btn"><i data-feather="arrow-left"></i></a>
                    <div>
                        <h1>Navigation</h1>
                        <p style="color: var(--text-light);">Entrance <i data-feather="arrow-right" size="14"></i> Room 305 (HOD Office)</p>
                    </div>
                </div>
                <div class="est-time badge" style="background:var(--primary-blue); color: white;">
                    <i data-feather="clock" size="12"></i> 2 min
                </div>
            </div>

            <div class="floor-map-container card">
                <div class="floor-level-selector">
                    <button class="level-btn">L1</button>
                    <button class="level-btn">L2</button>
                    <button class="level-btn active">L3</button>
                </div>

                <div class="floor-plan">
                    <!-- Corridor Layout using Grid/Flex -->
                    <div class="corridor corridor-main">
                        <div class="room left">301</div>
                        <div class="room left">302</div>
                        <div class="room left">303</div>
                        <!-- Path Line -->
                        <svg class="path-line" width="100%" height="100%">
                            <path d="M 50 300 L 50 150 L 200 150" fill="none" stroke="var(--primary-blue)" stroke-width="4" stroke-dasharray="8 4" class="animated-path"/>
                            <circle cx="50" cy="300" r="6" fill="var(--primary-blue)" />
                            <circle cx="200" cy="150" r="6" fill="var(--success)" />
                        </svg>
                    </div>
                    
                    <div class="corridor corridor-cross">
                        <div class="room top target-room">
                            <span>305</span>
                            <small>HOD</small>
                            <div class="pin-marker">
                                <i data-feather="map-pin" size="16"></i>
                            </div>
                        </div>
                        <div class="room top">306</div>
                    </div>
                </div>

                <div class="nav-instructions">
                    <div class="step">
                        <div class="step-icon"><i data-feather="arrow-up"></i></div>
                        <span>Go straight from elevator</span>
                    </div>
                    <div class="step">
                        <div class="step-icon"><i data-feather="corner-up-right"></i></div>
                        <span>Turn right at corridor</span>
                    </div>
                    <div class="step active">
                        <div class="step-icon box-success"><i data-feather="check"></i></div>
                        <span>Room 305 is on your left</span>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .floor-map-container {
                height: 500px;
                position: relative;
                display: flex;
                flex-direction: column;
                background: #f8fafc;
            }

            .floor-level-selector {
                position: absolute;
                top: 1rem;
                right: 1rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                z-index: 10;
            }

            .level-btn {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                border: none;
                background: white;
                box-shadow: var(--shadow-sm);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
            }

            .level-btn.active {
                background: var(--primary-blue);
                color: white;
            }

            .floor-plan {
                flex: 1;
                position: relative;
                padding: 2rem;
                overflow: hidden;
            }

            .corridor {
                background: white;
                border: 2px solid #e2e8f0;
                position: absolute;
                display: flex;
            }

            .corridor-main {
                width: 100px;
                height: 300px;
                left: 20px;
                bottom: 20px;
                flex-direction: column;
                border-bottom: none; /* Entrance */
            }

            .corridor-cross {
                width: 300px;
                height: 80px;
                left: 120px;
                bottom: 150px; /* Connects to main */
                border-left: none;
            }

            .room {
                background: #f1f5f9;
                border: 1px solid #cbd5e1;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 600;
                color: var(--text-light);
            }

            .room.left {
                width: 60px;
                height: 60px;
                margin: 10px -60px 10px 0; /* Position outside corridor */
            }

            .room.top {
                width: 80px;
                height: 60px;
                margin: -60px 10px 0 10px;
            }

            .target-room {
                background: #dcfce7;
                border-color: var(--success);
                color: var(--success);
                flex-direction: column;
                line-height: 1;
                font-size: 0.9rem;
                position: relative;
            }

            .pin-marker {
                position: absolute;
                top: -20px;
                color: var(--danger);
                animation: bounce 1s infinite;
            }
            .pin-marker i { margin: 0; }

            .path-line {
                position: absolute;
                top: 0;
                left: 0;
                pointer-events: none;
                z-index: 5;
            }

            .animated-path {
                animation: dash 2s linear infinite;
            }

            @keyframes dash {
                to { stroke-dashoffset: -24; }
            }

            .nav-instructions {
                background: white;
                padding: 1rem;
                border-top: 1px solid #eee;
                display: flex;
                gap: 1rem;
                overflow-x: auto;
            }

            .step {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-size: 0.85rem;
                min-width: 180px;
                opacity: 0.6;
            }

            .step.active {
                opacity: 1;
                font-weight: 600;
                color: var(--primary-blue);
            }

            .step-icon {
                width: 32px;
                height: 32px;
                background: #f3f4f6;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .box-success {
                background: #dcfce7;
                color: var(--success);
            }
        </style>
    `;
};

const Events = () => {
    return `
        <div class="page-header">
            <div class="flex items-center gap-2 mb-2">
                 <a href="#/" class="back-btn"><i data-feather="arrow-left"></i></a>
                <h1>Campus Events</h1>
            </div>
            <p>Upcoming activities and workshops</p>
        </div>

        <div class="container fade-in">
            <!-- Featured Event -->
            <div class="card event-highlight mb-8">
                <div class="event-banner">
                    <span class="event-badge">Featured</span>
                    <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Event Banner">
                </div>
                <div class="event-details-lg p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h2 class="text-2xl font-bold mb-2">National Science Day 2024</h2>
                            <p class="text-gray-600 flex items-center gap-2">
                                <i data-feather="map-pin" class="w-4 h-4"></i> CGC Landran, Main Auditorium
                            </p>
                        </div>
                        <div class="date-box">
                            <span class="month">AUG</span>
                            <span class="day">28</span>
                        </div>
                    </div>
                    <p class="mb-6 text-gray-700">
                        Join us for an inspiring day celebrating scientific discovery and innovation. 
                        Featuring keynote speakers, project exhibitions, and the annual Science Quiz competition.
                        Theme: "Indigenous Technologies for Viksit Bharat".
                    </p>
                    <div class="flex gap-3">
                        <button class="btn btn-primary">Register Now</button>
                        <button class="btn" style="background: #f1f5f9; color: var(--text-main);">View Details</button>
                    </div>
                </div>
            </div>

            <!-- Other Events List -->
            <h3 class="mb-4 text-lg font-semibold">Upcoming This Month</h3>
            <div class="grid gap-4">
                <div class="card flex gap-4 p-4 item-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <div class="date-box-sm bg-blue-50 text-blue-600 rounded-lg p-3 text-center min-w-[60px]">
                        <span class="block text-xs font-bold">SEP</span>
                        <span class="block text-xl font-bold">05</span>
                    </div>
                    <div class="flex-1">
                        <h4 class="font-bold">Teachers' Day Celebration</h4>
                        <p class="text-sm text-gray-500">Central Library • 10:00 AM</p>
                    </div>
                    <button class="btn-icon rounded-full h-8 w-8 flex items-center justify-center bg-gray-100">
                        <i data-feather="chevron-right" class="w-4 h-4"></i>
                    </button>
                </div>

                <div class="card flex gap-4 p-4 item-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <div class="date-box-sm bg-purple-50 text-purple-600 rounded-lg p-3 text-center min-w-[60px]">
                        <span class="block text-xs font-bold">SEP</span>
                        <span class="block text-xl font-bold">12</span>
                    </div>
                    <div class="flex-1">
                        <h4 class="font-bold">Tech Fest: Hackathon</h4>
                        <p class="text-sm text-gray-500">Engineering Block • 09:00 AM</p>
                    </div>
                    <button class="btn-icon rounded-full h-8 w-8 flex items-center justify-center bg-gray-100">
                        <i data-feather="chevron-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>

        <style>
            .event-highlight {
                overflow: hidden;
                padding: 0;
            }
            .event-banner {
                position: relative;
                height: 200px;
            }
            .event-banner img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            .event-badge {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: #FCD34D;
                color: #78350F;
                padding: 4px 12px;
                border-radius: 20px;
                font-weight: 700;
                font-size: 0.75rem;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .date-box {
                background: var(--primary-blue);
                color: white;
                padding: 8px 16px;
                border-radius: 12px;
                text-align: center;
                line-height: 1;
            }
            .date-box .month { font-size: 0.8rem; display: block; opacity: 0.9; margin-bottom: 2px; }
            .date-box .day { font-size: 1.5rem; font-weight: 700; display: block; }
            
            .back-btn {
                width: 32px; height: 32px;
                display: flex; align-items: center; justify-content: center;
                background: white; border-radius: 50%;
                color: var(--text-main);
                box-shadow: var(--shadow-sm);
                transition: transform 0.2s;
            }
            .back-btn:hover { transform: translateX(-2px); }
        </style>
    `;
};

const ClassSchedule = () => {
    return `
        <div class="page-header">
            <div class="flex items-center gap-2 mb-2">
                <a href="#/" class="back-btn"><i data-feather="arrow-left"></i></a>
                <h1>Time Table</h1>
            </div>
            <p>Semester 4 • Computer Science</p>
        </div>

        <div class="container fade-in">
            <!-- Day Selector -->
            <div class="flex overflow-x-auto gap-3 pb-4 mb-2 no-scrollbar">
                <button class="date-pill active">Mon</button>
                <button class="date-pill">Tue</button>
                <button class="date-pill">Wed</button>
                <button class="date-pill">Thu</button>
                <button class="date-pill">Fri</button>
            </div>

            <div class="schedule-timeline relative pl-4 border-l-2 border-gray-200 ml-3 space-y-6">
                <!-- 9:00 AM -->
                <div class="timeline-item relative">
                    <div class="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>
                    <div class="time text-sm font-bold text-gray-500 mb-1">09:30 AM - 10:30 AM</div>
                    <div class="card p-4 border-l-4 border-l-blue-500">
                        <h3 class="font-bold text-lg">Data Structures</h3>
                        <p class="text-sm text-gray-600 mb-2">Lecture Hall 302 • Dr. Sharma</p>
                        <span class="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">Core Subject</span>
                    </div>
                </div>

                <!-- 11:00 AM -->
                <div class="timeline-item relative">
                    <div class="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-white shadow-sm"></div>
                    <div class="time text-sm font-bold text-gray-500 mb-1">11:00 AM - 01:00 PM</div>
                    <div class="card p-4 border-l-4 border-l-green-500">
                        <h3 class="font-bold text-lg">Web Development Lab</h3>
                        <p class="text-sm text-gray-600 mb-2">Computer Lab 2 • Ms. Priya</p>
                        <span class="inline-block bg-green-50 text-green-700 text-xs px-2 py-1 rounded">Practical</span>
                    </div>
                </div>

                <!-- 02:00 PM -->
                <div class="timeline-item relative">
                    <div class="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-orange-500 border-4 border-white shadow-sm"></div>
                    <div class="time text-sm font-bold text-gray-500 mb-1">02:00 PM - 03:00 PM</div>
                    <div class="card p-4 border-l-4 border-l-orange-500">
                        <h3 class="font-bold text-lg">Operating Systems</h3>
                        <p class="text-sm text-gray-600 mb-2">Room 401 • Mr. Singh</p>
                        <span class="inline-block bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded">Core Subject</span>
                    </div>
                </div>

                 <!-- 03:00 PM -->
                <div class="timeline-item relative">
                    <div class="absolute -left-[25px] top-0 w-4 h-4 rounded-full bg-gray-300 border-4 border-white shadow-sm"></div>
                    <div class="time text-sm font-bold text-gray-500 mb-1">03:00 PM - 04:00 PM</div>
                    <div class="card p-4 border-l-4 border-l-gray-300 bg-gray-50">
                        <h3 class="font-bold text-lg text-gray-500">Library / Sports Hour</h3>
                        <p class="text-sm text-gray-400">Free Period</p>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .date-pill {
                padding: 8px 20px;
                border-radius: 20px;
                background: white;
                border: 1px solid #e2e8f0;
                color: var(--text-light);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s;
                min-width: 80px;
            }
            .date-pill.active {
                background: var(--primary-blue);
                color: white;
                border-color: var(--primary-blue);
                transform: scale(1.05);
            }
            .no-scrollbar::-webkit-scrollbar {
                display: none;
            }
            .no-scrollbar {
                -ms-overflow-style: none;
                scrollbar-width: none;
            }
            .border-l-4 { border-left-width: 4px; }
            .border-l-blue-500 { border-color: #3b82f6; }
            .border-l-green-500 { border-color: #22c55e; }
            .border-l-orange-500 { border-color: #f97316; }
            .border-l-gray-300 { border-color: #cbd5e1; }
        </style>
    `;
};

// ==========================================
// Router & App
// ==========================================

class Router {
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
                // Only route if it shares the same origin/protocol or is hash related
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
        let path = window.location.hash.slice(1) || '/';
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

        // Auth Guard
        if (!isLoggedIn) {
            if (path !== '/login') {
                window.history.pushState({}, "", "#/login");
                path = '/login';
            }
        } else {
            // Redirect logged-in user away from login page
            if (path === '/login') {
                window.history.pushState({}, "", "#/");
                path = '/';
            }
        }

        const route = this.routes[path] || this.routes['/login']; // Default to login if route not found (and likely not auth)

        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = await route();
            if (window.feather) window.feather.replace();
            window.dispatchEvent(new Event('route-change'));
        }
    }
}


const Login = () => {
    return `
        <div class="login-container slide-up">
            <div class="card login-card">
                <div class="login-header">
                     <div class="logo-icon mb-4" style="margin: 0 auto 1rem; width: 48px; height: 48px; justify-content: center;">
                        <i data-feather="lock"></i>
                    </div>
                    <h1>Welcome Back</h1>
                    <p>Please sign in to continue</p>
                </div>
                
                <form id="login-form" class="login-form">
                    <div class="form-group">
                        <label for="username">Username</label>
                        <div class="input-wrapper">
                            <i data-feather="user" class="input-icon"></i>
                            <input type="text" id="username" name="username" placeholder="Enter username" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="password">Password</label>
                        <div class="input-wrapper">
                            <i data-feather="lock" class="input-icon"></i>
                            <input type="password" id="password" name="password" placeholder="Enter password" required>
                        </div>
                    </div>

                    <p id="login-error" class="error-message" style="display: none;"></p>

                    <button type="submit" class="btn btn-primary btn-block-full">
                        Sign In
                    </button>
                    ${BackButton({ href: '#/', label: 'Back to Home', ariaLabel: 'Back to Home' })}
                </form>
            </div>
        </div>

        <style>
            .login-container {
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 80vh;
                padding: var(--spacing-md);
            }

            .login-card {
                width: 100%;
                max-width: 400px;
                padding: 2.5rem;
            }

            .login-header {
                text-align: center;
                margin-bottom: 2rem;
            }

            .login-header h1 {
                font-size: 1.75rem;
                margin-bottom: 0.5rem;
                color: var(--primary-blue);
            }

            .login-header p {
                color: var(--text-light);
            }

            .form-group {
                margin-bottom: 1.5rem;
            }

            .form-group label {
                display: block;
                margin-bottom: 0.5rem;
                font-weight: 500;
                color: var(--text-main);
                font-size: 0.9rem;
            }

            .input-wrapper {
                position: relative;
            }

            .input-icon {
                position: absolute;
                left: 1rem;
                top: 50%;
                transform: translateY(-50%);
                color: var(--text-light);
                width: 18px;
                height: 18px;
            }

            .input-wrapper input {
                width: 100%;
                padding: 0.75rem 1rem 0.75rem 2.75rem;
                border: 1px solid #e5e7eb;
                border-radius: var(--radius-md);
                font-family: inherit;
                font-size: 1rem;
                transition: all 0.2s;
            }

            .input-wrapper input:focus {
                outline: none;
                border-color: var(--primary-blue);
                box-shadow: 0 0 0 3px var(--secondary-blue);
            }

            .btn-block-full {
                width: 100%;
                padding: 1rem;
                font-size: 1rem;
                margin-top: 1rem;
                margin-bottom: 1rem;
            }

            .error-message {
                color: var(--danger);
                text-align: center;
                margin-bottom: 1rem;
                font-size: 0.9rem;
                background: #fee2e2;
                padding: 0.5rem;
                border-radius: var(--radius-sm);
            }
        </style>
    `;
};

const routes = {
    '/': Home,
    '/login': Login,
    '/map': CampusMap,
    '/department': Department,
    '/search': SmartSearch,
    '/profile': Profile,
    '/navigation': IndoorNavigation,
    '/events': Events,
    '/schedule': ClassSchedule
};

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');

    // Initialize Router
    const router = new Router(routes);

    // Render Layout
    const renderApp = (path) => {
        app.innerHTML = `
            ${Header()}
            <main id="main-content" class="container fade-in">
                <!-- Page Content -->
            </main>
        `;

        // Re-render icons after DOM update
        if (window.feather) window.feather.replace();

        // Handle initial route
        router.handleLocation();
    };

    // Initial Render
    renderApp();

    // Listen for navigation events from Router
    window.addEventListener('route-change', () => {
        const content = document.getElementById('main-content');
        if (content) {
            content.classList.remove('fade-in');
            void content.offsetWidth;
            content.classList.add('fade-in');
        }
        if (window.feather) window.feather.replace();
        // Update header active state
        document.querySelectorAll('.nav-item').forEach(el => {
            const hash = (window.location.hash || '#/').slice(1) || '/';
            const linkHash = (el.getAttribute('href') || '#/').replace('#', '') || '/';
            el.classList.toggle('active', linkHash === hash);
        });
    });

    // Mobile nav toggle (event delegation)
    app.addEventListener('click', (e) => {
        const toggle = e.target.closest('.nav-toggle');
        if (!toggle) return;
        const nav = document.querySelector('.nav-links');
        if (nav) {
            nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', nav.classList.contains('is-open'));
            toggle.innerHTML = nav.classList.contains('is-open') ? '<i data-feather="x"></i>' : '<i data-feather="menu"></i>';
            if (window.feather) window.feather.replace();
        }
    });

    // Login Form Handler (Event Delegation)
    document.body.addEventListener('submit', (e) => {
        if (e.target && e.target.id === 'login-form') {
            e.preventDefault();
            const form = e.target;
            const errorMsg = document.getElementById('login-error');

            const username = form.username.value;
            const password = form.password.value;

            if (username === 'deepanshu' && password === 'ranaji') {
                // Success
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                window.location.hash = '#/';
                // Force reload to update UI state
                window.location.reload();
            } else {
                // Error
                if (errorMsg) {
                    errorMsg.textContent = 'Invalid username or password';
                    errorMsg.style.display = 'block';
                }
            }
        }
    });
});
