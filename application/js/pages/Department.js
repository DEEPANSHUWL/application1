export default function Department() {
    return `
        <div class="dept-hero">
            <div class="dept-overlay">
                <div class="container" style="height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 2rem;">
                    <span class="badge">Department of Technology</span>
                    <h1>Artificial Intelligence (AI) Block</h1>
                    <p><i data-feather="map-pin" style="width: 16px; height: 16px;"></i> Building B, North Campus</p>
                </div>
            </div>
        </div>

        <section class="container" style="margin-top: -3rem; position: relative; z-index: 10;">
            <div class="grid dept-grid">
                <div class="card action-card">
                    <div class="icon-box" style="background: #e0e7ff; color: #4338ca;">
                        <i data-feather="cpu"></i>
                    </div>
                    <h3>Labs & Offices</h3>
                    <p>Research labs and faculty cabins</p>
                    <a href="#/search?q=labs" class="btn-link" data-link>View Details <i data-feather="arrow-right"></i></a>
                </div>

                <div class="card action-card">
                    <div class="icon-box" style="background: #fce7f3; color: #be185d;">
                        <i data-feather="book"></i>
                    </div>
                    <h3>Classrooms</h3>
                    <p>Lecture halls 101 - 105</p>
                    <a href="#/" class="btn-link" data-link>View Schedule <i data-feather="arrow-right"></i></a>
                </div>

                <div class="card action-card">
                    <div class="icon-box" style="background: #dcfce7; color: #15803d;">
                        <i data-feather="users"></i>
                    </div>
                    <h3>Lobby</h3>
                    <p>Reception and waiting area</p>
                    <a href="#/navigation" class="btn-link" data-link>Navigate <i data-feather="arrow-right"></i></a>
                </div>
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
                        <h4>Dr. Sourav Sharma</h4>
                        <span class="role">Head of Department</span>
                    </div>
                    <div class="status-dot"></div>
                </a>
            </div>
        </section>

        <style>
            .dept-hero {
                height: 300px;
                background-image: url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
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

            .dept-grid {
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: var(--spacing-md);
                margin-bottom: var(--spacing-lg);
            }

            .action-card {
                text-align: center;
                padding: var(--spacing-lg);
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 0.5rem;
            }

            .icon-box {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 0.5rem;
            }

            .icon-box i {
                width: 28px;
                height: 28px;
            }

            .btn-link {
                margin-top: 1rem;
                color: var(--primary-blue);
                font-weight: 500;
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 0.9rem;
            }

            .btn-link:hover {
                gap: 8px; /* animation on hover */
            }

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
}
