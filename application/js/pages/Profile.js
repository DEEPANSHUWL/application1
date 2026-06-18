export default function Profile() {
    return `
        <div class="profile-page">
            <div class="back-nav" style="margin-bottom: 1rem;">
                <a href="#/search" style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-light);" data-link>
                    <i data-feather="arrow-left"></i> Back to Search
                </a>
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
                                    <h1>Dr. Sourav Sharma</h1>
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
                                        <span>S.shRM@uni.edu</span>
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
}
