export default function CampusMap() {
    return `
        <div class="page-header">
            <h1>Campus Map</h1>
            <p>Explore our university campus</p>
        </div>
        
        <div class="map-container card">
            <!-- Using a placeholder pattern for the map background -->
            <div class="map-visual">
                <div class="map-grid"></div>
                
                <!-- Interactive Blocks -->
                <a href="#/department" class="map-block block-ai" data-link>
                    <span class="block-label">AI Block</span>
                    <span class="block-marker">
                        <i data-feather="map-pin"></i>
                    </span>
                </a>

                <div class="map-block block-cs">
                    <span class="block-label">CS Block</span>
                </div>

                <div class="map-block block-mech">
                    <span class="block-label">Mechanical Block</span>
                </div>

                <!-- You are here indicator -->
                <div class="you-are-here">
                    <div class="pulse"></div>
                    <span>You are here</span>
                </div>
            </div>
        </div>

        <style>
            .page-header {
                margin-bottom: var(--spacing-md);
            }
            .page-header h1 {
                font-size: 1.5rem;
                margin-bottom: 0.25rem;
            }
            .page-header p {
                color: var(--text-light);
            }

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
                    linear-gradient(45deg, #f3f4f6 25%, transparent 25%), 
                    linear-gradient(-45deg, #f3f4f6 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #f3f4f6 75%), 
                    linear-gradient(-45deg, transparent 75%, #f3f4f6 75%);
                background-size: 20px 20px;
                background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
                border-radius: var(--radius-md);
                position: relative;
            }

            .map-block {
                position: absolute;
                background: white;
                border: 2px solid var(--text-light);
                border-radius: var(--radius-md);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: var(--shadow-md);
            }

            .map-block:hover {
                transform: scale(1.05);
                z-index: 10;
                border-color: var(--primary-blue);
                background-color: var(--secondary-blue);
            }

            .block-label {
                font-weight: 600;
                font-size: 0.875rem;
                text-align: center;
            }

            /* Block Positions */
            .block-ai {
                top: 20%;
                left: 30%;
                width: 120px;
                height: 100px;
                border-color: var(--primary-blue);
                background: var(--white);
            }

            .block-cs {
                top: 50%;
                right: 25%;
                width: 140px;
                height: 120px;
            }

            .block-mech {
                bottom: 20%;
                left: 20%;
                width: 160px;
                height: 90px;
            }

            .block-marker {
                margin-top: 4px;
                color: var(--primary-blue);
                animation: bounce 2s infinite;
            }

            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-5px); }
            }

            .you-are-here {
                position: absolute;
                bottom: 10%;
                right: 10%;
                display: flex;
                align-items: center;
                gap: 8px;
                background: rgba(255, 255, 255, 0.9);
                padding: 6px 12px;
                border-radius: var(--radius-full);
                box-shadow: var(--shadow-sm);
                font-size: 0.75rem;
                font-weight: 600;
            }

            .pulse {
                width: 12px;
                height: 12px;
                background-color: var(--primary-blue);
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
                border: 2px solid var(--primary-blue);
                border-radius: 50%;
                animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
            }

            @keyframes pulse-ring {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(1.5); opacity: 0; }
            }
        </style>
    `;
}
