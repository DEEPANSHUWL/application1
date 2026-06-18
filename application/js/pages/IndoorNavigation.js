export default function IndoorNavigation() {
    return `
        <div class="nav-page">
            <div class="nav-header flex justify-between items-center mb-4">
                <div>
                    <h1>Navigation</h1>
                    <p style="color: var(--text-light);">Entrance <i data-feather="arrow-right" size="14"></i> Room 305 (HOD Office)</p>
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
}
