export default function SmartSearch() {
    // Determine initial search from URL if present (simplified)
    setTimeout(() => {
        // Init logic could go here if we were using a real component class
        // For vanilla JS string templates, we rely on standard DOM events
        const input = document.getElementById('searchInput');
        if (input) input.focus();
    }, 100);

    return `
        <div class="search-page">
            <div class="search-header">
                <h1>Find Faculty & Rooms</h1>
                <div class="search-bar-container">
                    <i data-feather="search" class="search-icon"></i>
                    <input type="text" id="searchInput" placeholder="e.g. 'HOD AI Department' or 'Room 302'" value="HOD AI Department">
                    <button class="btn btn-primary">Search</button>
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
                        <h3>Dr. Sourav Sharma</h3>
                        <div class="details">
                            <div class="detail-item">
                                <i data-feather="map-pin"></i>
                                <span>Room 305, 3rd Floor</span>
                            </div>
                            <div class="detail-item">
                                <i data-feather="clock"></i>
                                <span class="text-success">Present Now</span>
                            </div>
                            a href="#/profile" class="result-card card" data-link>
                    <div class="profile-image">
                        <img src="https://ui-avatars.com/api/?name=Dr+Smith&background=EB4D4B&color=fff&size=128" alt="Dr Smith">
                    </div>
                    <div class="profile-info">
                        <div class="badges">
                            <span class="badge badge-role">Head of Department</span>
                            <span class="badge badge-dept">AI Dept</span>
                    
                        
                        </div>
                         <h3>Dr. Sourav Sharma</h3>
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
}
