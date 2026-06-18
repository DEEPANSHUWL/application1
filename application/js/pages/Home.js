import Card from '../components/Card.js';

export default function Home() {
    return `
        <section class="dashboard">
            <div class="welcome-section">
                <h1>Welcome back, Student</h1>
                <p>What would you like to do today?</p>
            </div>
            
            <div class="grid dashboard-grid">
                ${Card({
        title: 'Campus Map',
        icon: 'map',
        link: '#/map',
        color: '#4f46e5',
        description: 'Navigate through campus blocks'
    })}
                ${Card({
        title: 'Find Faculty',
        icon: 'search',
        link: '#/search',
        color: '#0891b2',
        description: 'Search for professors and labs'
    })}
                ${Card({
        title: 'Indoor Navigation',
        icon: 'navigation',
        link: '#/navigation',
        color: '#ea580c',
        description: 'Get directions inside buildings'
    })}
                ${Card({
        title: 'Class Schedule',
        icon: 'calendar',
        link: '#/', // Placeholder
        color: '#16a34a',
        description: 'View your weekly classes'
    })}
                ${Card({
        title: 'Events',
        icon: 'bell',
        link: '#/', // Placeholder
        color: '#db2777',
        description: 'Upcoming university activities'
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
}
