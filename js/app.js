document.addEventListener('DOMContentLoaded', () => {
    // Auth Logic
    const initPassword = localStorage.getItem('nexus_admin_pwd') || 'Admin123';
    if (!localStorage.getItem('nexus_admin_pwd')) localStorage.setItem('nexus_admin_pwd', initPassword);
    
    const commNameDisplay = document.getElementById('community-name-display');
    const loadCommunityName = () => {
        if(commNameDisplay) {
            commNameDisplay.textContent = localStorage.getItem('nexus_community_name') || 'Nexus Community';
        }
    };
    loadCommunityName();

    let isAdmin = sessionStorage.getItem('nexus_logged_in') === 'true';

    function updateAuthUI() {
        const loginBtn = document.getElementById('login-btn');
        const logoutBtn = document.getElementById('logout-btn');
        const changePwdBtn = document.getElementById('change-pwd-btn');
        const userName = document.getElementById('user-name');
        const userRole = document.getElementById('user-role');
        const userAvatar = document.getElementById('user-avatar');
        const editCommNameBtn = document.getElementById('edit-community-name-btn');

        if(isAdmin) {
            loginBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
            changePwdBtn.style.display = 'inline-block';
            if(editCommNameBtn) editCommNameBtn.style.display = 'inline-flex';
            userName.textContent = 'Admin';
            userRole.textContent = 'Manager';
            userAvatar.src = 'https://ui-avatars.com/api/?name=Admin&background=6d28d9&color=fff';
        } else {
            loginBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
            changePwdBtn.style.display = 'none';
            if(editCommNameBtn) editCommNameBtn.style.display = 'none';
            userName.textContent = 'Guest';
            userRole.textContent = 'View Only';
            userAvatar.src = 'https://ui-avatars.com/api/?name=Guest&background=64748b&color=fff';
        }
    }

    updateAuthUI();

    document.getElementById('login-btn').addEventListener('click', () => {
        document.getElementById('login-screen').style.display = 'flex';
    });
    
    document.getElementById('close-login-btn').addEventListener('click', () => {
        document.getElementById('login-screen').style.display = 'none';
    });

    document.getElementById('logout-btn').addEventListener('click', () => {
        sessionStorage.removeItem('nexus_logged_in');
        isAdmin = false;
        updateAuthUI();
        reRenderCurrentView();
    });

    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pwd = document.getElementById('login-password').value;
        if (pwd === localStorage.getItem('nexus_admin_pwd')) {
            sessionStorage.setItem('nexus_logged_in', 'true');
            isAdmin = true;
            document.getElementById('login-screen').style.display = 'none';
            document.getElementById('login-password').value = '';
            document.getElementById('login-error').style.display = 'none';
            updateAuthUI();
            reRenderCurrentView();
        } else {
            document.getElementById('login-error').style.display = 'block';
        }
    });

    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('light-theme')) {
            icon.classList.remove('ri-sun-line');
            icon.classList.add('ri-moon-line');
        } else {
            icon.classList.remove('ri-moon-line');
            icon.classList.add('ri-sun-line');
        }
    });

    const navItems = document.querySelectorAll('.nav-item');
    const contentArea = document.getElementById('content-area');
    const pageTitle = document.getElementById('page-title');

    const views = {
        'dashboard': renderDashboard,
        'announcements': renderAnnouncements,
        'fundraising': renderFundraising,
        'mapping': renderMapping,
        'representatives': renderReps,
        'dues': renderDues
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-target');
            pageTitle.textContent = item.querySelector('span').textContent;
            
            contentArea.innerHTML = '';
            contentArea.classList.remove('fade-in');
            void contentArea.offsetWidth;
            contentArea.classList.add('fade-in');

            if (views[target]) contentArea.appendChild(views[target]());
        });
    });

    const modalOverlay = document.getElementById('profile-modal');
    const modalBody = document.getElementById('modal-body');

    function openModal() { modalOverlay.classList.remove('hidden'); }
    function closeModal() { modalOverlay.classList.add('hidden'); }

    modalOverlay.addEventListener('click', (e) => {
        if(e.target === modalOverlay || e.target.closest('.close-modal')) closeModal();
    });

    const changePwdBtn = document.getElementById('change-pwd-btn');
    if (changePwdBtn) {
        changePwdBtn.addEventListener('click', () => {
            if(!isAdmin) return;
            modalBody.innerHTML = `
                <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">Change Password</h2>
                <form id="pwd-form">
                    <div class="form-group"><label>Current Password</label><input type="password" id="old-pwd" required></div>
                    <div class="form-group"><label>New Password</label><input type="password" id="new-pwd" required></div>
                    <div id="pwd-error" class="text-danger" style="display:none;font-size:0.85rem;margin-top:-1rem;margin-bottom:1rem;">Incorrect current password.</div>
                    <div id="pwd-success" class="text-success" style="display:none;color:var(--success);font-size:0.85rem;margin-top:-1rem;margin-bottom:1rem;">Password updated successfully.</div>
                    <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save Changes</button></div>
                </form>
            `;
            openModal();
            modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
            modalBody.querySelector('#pwd-form').addEventListener('submit', (e) => {
                e.preventDefault();
                if (document.getElementById('old-pwd').value === localStorage.getItem('nexus_admin_pwd')) {
                    localStorage.setItem('nexus_admin_pwd', document.getElementById('new-pwd').value);
                    document.getElementById('pwd-error').style.display = 'none';
                    document.getElementById('pwd-success').style.display = 'block';
                    setTimeout(closeModal, 1500);
                } else {
                    document.getElementById('pwd-success').style.display = 'none';
                    document.getElementById('pwd-error').style.display = 'block';
                }
            });
        });
    }

    const editCommNameBtn = document.getElementById('edit-community-name-btn');
    if (editCommNameBtn) {
        editCommNameBtn.addEventListener('click', () => {
            if(!isAdmin) return;
            modalBody.innerHTML = `
                <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">Edit Community Name</h2>
                <form id="comm-name-form">
                    <div class="form-group"><label>Community Name</label><input type="text" id="comm-name-input" value="${localStorage.getItem('nexus_community_name') || 'Nexus Community'}" required></div>
                    <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save Changes</button></div>
                </form>
            `;
            openModal();
            modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
            modalBody.querySelector('#comm-name-form').addEventListener('submit', (e) => {
                e.preventDefault();
                localStorage.setItem('nexus_community_name', document.getElementById('comm-name-input').value);
                loadCommunityName();
                closeModal();
            });
        });
    }

    function updateStats() {
        communityData.overview.totalHouses = communityData.houses.length;
        communityData.overview.occupied = communityData.houses.filter(h => h.status === 'occupied').length;
        communityData.overview.vacant = communityData.houses.filter(h => h.status === 'vacant').length;
        
        let outstanding = 0, collected = 0;
        communityData.dues.forEach(d => {
            let amount = parseFloat(d.amount.replace('$', '').replace(',',''));
            if(d.status === 'paid') collected += amount;
            else outstanding += amount;
        });
        communityData.overview.totalDuesCollected = "$" + collected.toLocaleString(undefined, {minimumFractionDigits: 2});
        communityData.overview.outstandingDues = "$" + outstanding.toLocaleString(undefined, {minimumFractionDigits: 2});
    }

    function reRenderCurrentView() {
        const activeItem = document.querySelector('.nav-item.active');
        if(activeItem && views[activeItem.getAttribute('data-target')]) {
            contentArea.innerHTML = '';
            contentArea.appendChild(views[activeItem.getAttribute('data-target')]());
        }
    }

    function renderDashboard() {
        updateStats();
        const container = document.createElement('div');
        container.innerHTML = `
            <div class="dashboard-grid" style="margin-bottom: 2rem;">
                <div class="glass-card stat-card">
                    <div class="stat-icon primary"><i class="ri-home-smile-line"></i></div>
                    <div class="stat-details">
                        <h3>Total Houses</h3>
                        <div class="value">${communityData.overview.totalHouses}</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon success"><i class="ri-user-follow-line"></i></div>
                    <div class="stat-details">
                        <h3>Occupied</h3>
                        <div class="value">${communityData.overview.occupied}</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon accent"><i class="ri-wallet-3-line"></i></div>
                    <div class="stat-details">
                        <h3>Dues Collected</h3>
                        <div class="value">${communityData.overview.totalDuesCollected}</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon warning"><i class="ri-error-warning-line"></i></div>
                    <div class="stat-details">
                        <h3>Outstanding</h3>
                        <div class="value">${communityData.overview.outstandingDues}</div>
                    </div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
                <div>
                    <h2 class="mb-2" style="font-size: 1.25rem; color: var(--text-muted)">Latest Announcement</h2>
                    ${communityData.announcements.slice(0, 1).map(ann => `
                        <div class="glass-card announcement-card mb-4" style="background: linear-gradient(135deg, var(--bg-glass), rgba(139, 92, 246, 0.1)); border-color: rgba(139, 92, 246, 0.2);">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                <div>
                                    <div class="announcement-title" style="font-size: 1.4rem;">${ann.title}</div>
                                    <div class="announcement-meta mt-2">
                                        <span><i class="ri-calendar-line"></i> ${ann.date}</span>
                                        <span><i class="ri-user-line"></i> ${ann.author}</span>
                                        <span class="priority-badge priority-${ann.priority}">${ann.priority}</span>
                                    </div>
                                </div>
                            </div>
                            <div class="announcement-content" style="font-size: 1.05rem;">${ann.content}</div>
                        </div>
                    `).join('')}

                    <h2 class="mb-2 mt-4" style="font-size: 1.25rem; color: var(--text-muted)">Recent Dues Updates</h2>
                    <div class="glass-card data-table-container">
                        <table class="data-table">
                            <thead><tr><th>Invoice</th><th>House</th><th>Amount</th><th>Status</th></tr></thead>
                            <tbody>
                                ${communityData.dues.slice(0, 4).map(due => `
                                    <tr>
                                        <td class="font-bold">${due.id}</td><td>${due.houseId}</td>
                                        <td>${due.amount}</td>
                                        <td><span class="badge-status ${due.status}">${due.status.toUpperCase()}</span></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div>
                    <h2 class="mb-2" style="font-size: 1.25rem; color: var(--text-muted)">Active Fundraisers</h2>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        ${communityData.fundraising.slice(0, 2).map(fund => {
                            let pct = Math.min(100, Math.round((fund.raised / fund.target) * 100));
                            return `
                                <div class="glass-card" style="padding: 1.5rem; display: flex; flex-direction: column;">
                                    <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem;">${fund.title}</h3>
                                    <div class="progress-container" style="margin-bottom: 0.5rem; height: 8px;">
                                        <div class="progress-bar" style="width: ${pct}%;"></div>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 500;">
                                        <span class="fundraising-raised">$${fund.raised}</span>
                                        <span class="fundraising-target">Goal: $${fund.target}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
        return container;
    }

    function renderMapping() {
        const container = document.createElement('div');
        container.innerHTML = isAdmin ? `<div style="display:flex; justify-content:flex-end; margin-bottom:1.5rem;"><button class="btn btn-primary" id="add-house-btn"><i class="ri-add-line"></i> Add House Plot</button></div>` : ``;
        const mapContainer = document.createElement('div');
        mapContainer.classList.add('map-container');
        const layout = document.createElement('div');
        layout.classList.add('community-layout');

        communityData.houses.forEach(house => {
            const plot = document.createElement('div');
            plot.classList.add('glass-card', 'house-plot');
            plot.innerHTML = `<div class="status-dot ${house.status}"></div><i class="ri-home-4-line"></i><div class="house-id">${house.id}</div>`;
            plot.addEventListener('click', () => showHouseDetails(house.id));
            layout.appendChild(plot);
        });

        if (isAdmin) {
            container.querySelector('#add-house-btn').addEventListener('click', () => openHouseForm());
        }
        mapContainer.appendChild(layout);
        container.appendChild(mapContainer);
        return container;
    }

    function renderReps() {
        const container = document.createElement('div');
        container.innerHTML = isAdmin ? `<div style="display:flex; justify-content:flex-end; margin-bottom:1.5rem;"><button class="btn btn-primary" id="add-rep-btn"><i class="ri-user-add-line"></i> Add Representative</button></div>` : ``;
        const grid = document.createElement('div');
        grid.classList.add('reps-grid');

        communityData.representatives.forEach(rep => {
            const card = document.createElement('div');
            card.className = 'glass-card rep-card';
            let tagClass = 'tag' + (rep.role === 'President' ? ' president' : rep.role === 'Committee' ? ' committee' : '');
            card.innerHTML = `
                <img src="${rep.image}" alt="${rep.name}" class="rep-img">
                <div class="rep-name">${rep.name}</div>
                <div class="rep-house"><i class="ri-map-pin-line"></i> ${rep.houseId}</div>
                <div class="rep-tags"><span class="${tagClass}">${rep.role}</span></div>
            `;
            card.addEventListener('click', () => showProfileModal(rep));
            grid.appendChild(card);
        });

        if(isAdmin) {
            container.querySelector('#add-rep-btn').addEventListener('click', () => openRepForm());
        }
        container.appendChild(grid);
        return container;
    }

    function renderDues() {
        const container = document.createElement('div');
        container.innerHTML = isAdmin ? `<div style="display:flex; justify-content:flex-end; margin-bottom:1.5rem;"><button class="btn btn-primary" id="add-due-btn"><i class="ri-add-box-line"></i> Create Invoice</button></div>` : ``;
        const tableContainer = document.createElement('div');
        tableContainer.classList.add('glass-card', 'data-table-container');

        tableContainer.innerHTML = `
            <table class="data-table">
                <thead><tr><th>Invoice ID</th><th>House ID</th><th>Owner</th><th>Item</th><th>Amount</th><th>Date</th><th>Status</th>${isAdmin ? '<th>Actions</th>' : ''}</tr></thead>
                <tbody>
                    ${communityData.dues.map((due, index) => `
                        <tr>
                            <td class="font-bold">${due.id}</td><td>${due.houseId}</td><td>${due.owner}</td>
                            <td>${due.item || 'N/A'}</td>
                            <td>${due.amount}</td><td>${due.date}</td>
                            <td><span class="badge-status ${due.status}">${due.status.toUpperCase()}</span></td>
                            ${isAdmin ? `
                            <td>
                                <button class="icon-btn text-primary action-edit" data-idx="${index}"><i class="ri-edit-line"></i></button>
                                <button class="icon-btn text-danger action-del" data-idx="${index}"><i class="ri-delete-bin-line"></i></button>
                            </td>` : ''}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        if(isAdmin) {
            container.querySelector('#add-due-btn').addEventListener('click', () => openDueForm());
            tableContainer.querySelectorAll('.action-edit').forEach(btn => btn.addEventListener('click', (e) => openDueForm(communityData.dues[e.currentTarget.dataset.idx], e.currentTarget.dataset.idx)));
            tableContainer.querySelectorAll('.action-del').forEach(btn => btn.addEventListener('click', (e) => {
                if(confirm('Delete this invoice?')) { communityData.dues.splice(e.currentTarget.dataset.idx, 1); reRenderCurrentView(); }
            }));
        }

        container.appendChild(tableContainer);
        return container;
    }

    function renderAnnouncements() {
        const container = document.createElement('div');
        container.innerHTML = isAdmin ? `<div style="display:flex; justify-content:flex-end; margin-bottom:1.5rem;"><button class="btn btn-primary" id="add-announcement-btn"><i class="ri-add-line"></i> Post Announcement</button></div>` : ``;
        
        const grid = document.createElement('div');
        grid.style.display = 'flex';
        grid.style.flexDirection = 'column';
        grid.style.gap = '1.5rem';

        communityData.announcements.forEach((ann, index) => {
            const card = document.createElement('div');
            card.className = 'glass-card announcement-card';
            
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <div class="announcement-title">${ann.title}</div>
                        <div class="announcement-meta mt-2">
                            <span><i class="ri-calendar-line"></i> ${ann.date}</span>
                            <span><i class="ri-user-line"></i> ${ann.author}</span>
                            <span class="priority-badge priority-${ann.priority}">${ann.priority}</span>
                        </div>
                    </div>
                    ${isAdmin ? `
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="icon-btn text-primary action-edit" data-idx="${index}"><i class="ri-edit-line"></i></button>
                        <button class="icon-btn text-danger action-del" data-idx="${index}"><i class="ri-delete-bin-line"></i></button>
                    </div>` : ''}
                </div>
                <div class="announcement-content">${ann.content}</div>
            `;
            grid.appendChild(card);
        });

        if (isAdmin) {
            container.querySelector('#add-announcement-btn').addEventListener('click', () => openAnnouncementForm());
            grid.querySelectorAll('.action-edit').forEach(btn => btn.addEventListener('click', (e) => openAnnouncementForm(communityData.announcements[e.currentTarget.dataset.idx], e.currentTarget.dataset.idx)));
            grid.querySelectorAll('.action-del').forEach(btn => btn.addEventListener('click', (e) => {
                if(confirm('Delete this announcement?')) { communityData.announcements.splice(e.currentTarget.dataset.idx, 1); reRenderCurrentView(); }
            }));
        }

        container.appendChild(grid);
        return container;
    }

    function renderFundraising() {
        const container = document.createElement('div');
        container.innerHTML = isAdmin ? `<div style="display:flex; justify-content:flex-end; margin-bottom:1.5rem;"><button class="btn btn-primary" id="add-fund-btn"><i class="ri-add-line"></i> New Fundraiser</button></div>` : ``;
        
        const grid = document.createElement('div');
        grid.className = 'fundraising-grid';

        communityData.fundraising.forEach((fund, index) => {
            const card = document.createElement('div');
            card.className = 'glass-card fundraising-card';
            
            let percent = Math.min(100, Math.round((fund.raised / fund.target) * 100));
            
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h3 class="fundraising-title">${fund.title}</h3>
                    ${isAdmin ? `
                    <div style="display: flex; gap: 0.2rem; margin-top: -0.5rem; margin-right: -0.5rem;">
                        <button class="icon-btn text-primary action-edit" style="font-size: 1rem; padding: 0.25rem;" data-idx="${index}"><i class="ri-edit-line"></i></button>
                        <button class="icon-btn text-danger action-del" style="font-size: 1rem; padding: 0.25rem;" data-idx="${index}"><i class="ri-delete-bin-line"></i></button>
                    </div>` : ''}
                </div>
                <p class="fundraising-desc">${fund.description}</p>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${percent}%;"></div>
                </div>
                <div class="fundraising-stats">
                    <span class="fundraising-raised">$${fund.raised.toLocaleString()} raised</span>
                    <span class="fundraising-target">Goal: $${fund.target.toLocaleString()}</span>
                </div>
                <div class="fundraising-meta">
                    <span><i class="ri-pie-chart-line"></i> ${percent}% Funded</span>
                    <span><i class="ri-time-line"></i> Deadline: ${fund.deadline}</span>
                </div>
                ${!isAdmin && percent < 100 ? `<button class="btn btn-primary mt-4 donate-btn" style="width: 100%; justify-content: center; font-size: 0.9rem; padding: 0.6rem;">Donate Now</button>` : ''}
            `;
            grid.appendChild(card);
        });

        if (isAdmin) {
            container.querySelector('#add-fund-btn').addEventListener('click', () => openFundraisingForm());
            grid.querySelectorAll('.action-edit').forEach(btn => btn.addEventListener('click', (e) => openFundraisingForm(communityData.fundraising[e.currentTarget.dataset.idx], e.currentTarget.dataset.idx)));
            grid.querySelectorAll('.action-del').forEach(btn => btn.addEventListener('click', (e) => {
                if(confirm('Delete this fundraiser?')) { communityData.fundraising.splice(e.currentTarget.dataset.idx, 1); reRenderCurrentView(); }
            }));
        } else {
            grid.querySelectorAll('.donate-btn').forEach(btn => btn.addEventListener('click', () => alert('Donation feature coming soon!')));
        }

        container.appendChild(grid);
        return container;
    }

    function showProfileModal(rep) {
        modalBody.innerHTML = `
            <div class="profile-detail-header">
                <img src="${rep.image}" alt="${rep.name}">
                <div>
                    <h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">${rep.name}</h2>
                    <span class="tag committee" style="font-size: 0.8rem">${rep.role}</span>
                    <div style="color: var(--primary-light); margin-top: 0.5rem; font-weight: 500;"><i class="ri-home-4-line"></i> ${rep.houseId} Representative</div>
                </div>
            </div>
            <div class="profile-contact">
                <h3 class="mb-2" style="font-size: 1.1rem; color: var(--text-muted)">Contact Information</h3>
                <a href="tel:${rep.phone}" class="contact-item"><i class="ri-phone-line"></i><span>${rep.phone}</span></a>
                <a href="mailto:${rep.email}" class="contact-item"><i class="ri-mail-line"></i><span>${rep.email}</span></a>
            </div>
            ${isAdmin ? `
            <div class="form-actions mt-4">
                <button class="btn text-danger" id="del-rep-btn" style="background:rgba(239, 68, 68, 0.2);"><i class="ri-delete-bin-line"></i> Delete</button>
                <button class="btn" id="edit-rep-btn" style="background:rgba(255,255,255,0.1);"><i class="ri-edit-line"></i> Edit</button>
            </div>` : ''}
        `;
        if(isAdmin) {
            modalBody.querySelector('#edit-rep-btn').addEventListener('click', () => openRepForm(rep, communityData.representatives.indexOf(rep)));
            modalBody.querySelector('#del-rep-btn').addEventListener('click', () => {
                if(confirm('Delete this representative?')) {
                    communityData.representatives.splice(communityData.representatives.indexOf(rep), 1);
                    closeModal(); reRenderCurrentView();
                }
            });
        }
        openModal();
    }

    function showHouseDetails(houseId) {
        const house = communityData.houses.find(h => h.id === houseId);
        if (!house) return;
        modalBody.innerHTML = `
            <div class="profile-detail-header">
                <div style="width: 100px; height: 100px; border-radius: 50%; background: var(--bg-glass); display: flex; align-items: center; justify-content: center; font-size: 3rem; color: var(--text-muted);"><i class="ri-home-4-line"></i></div>
                <div><h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">House ${house.id}</h2><span class="badge-status ${house.status}" style="font-size: 0.8rem">${house.status.toUpperCase()}</span></div>
            </div>
            <div class="profile-contact">
                <div class="contact-item"><i class="ri-user-line"></i><span><strong>Owner/Resident:</strong> ${house.owner}</span></div>
                <div class="contact-item"><i class="ri-calendar-check-line"></i><span><strong>Last Payment:</strong> ${house.lastPayment}</span></div>
            </div>
            ${isAdmin ? `
            <div class="form-actions mt-4">
                <button class="btn text-danger" id="del-house-btn" style="background:rgba(239, 68, 68, 0.2);"><i class="ri-delete-bin-line"></i> Delete</button>
                <button class="btn btn-primary" id="edit-house-btn"><i class="ri-edit-line"></i> Edit Plot</button>
            </div>` : ''}
        `;
        if(isAdmin) {
            modalBody.querySelector('#edit-house-btn').addEventListener('click', () => openHouseForm(house, communityData.houses.indexOf(house)));
            modalBody.querySelector('#del-house-btn').addEventListener('click', () => {
                 if(confirm('Delete this House?')) { communityData.houses.splice(communityData.houses.indexOf(house), 1); closeModal(); reRenderCurrentView(); }
            });
        }
        openModal();
    }

    // Forms
    function openHouseForm(house = null, index = -1) {
        if(!isAdmin) return;
        modalBody.innerHTML = `
            <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">${house ? 'Edit' : 'Add'} House Plot</h2>
            <form id="h-form">
                <div class="form-group"><label>House ID</label><input id="h-id" value="${house ? house.id : ''}" required></div>
                <div class="form-group"><label>Owner / Resident Name</label><input id="h-owner" value="${house ? house.owner : ''}" required></div>
                <div class="form-group"><label>Status</label><select id="h-status"><option value="occupied" ${house&&house.status==='occupied'?'selected':''}>Occupied</option><option value="vacant" ${house&&house.status==='vacant'?'selected':''}>Vacant</option><option value="delinquent" ${house&&house.status==='delinquent'?'selected':''}>Delinquent</option></select></div>
                <div class="form-group"><label>Last Payment Date</label><input type="date" id="h-last" value="${house&&house.lastPayment!=='N/A'?house.lastPayment:''}"></div>
                <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
            </form>`;
        modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modalBody.querySelector('#h-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newHouse = { id: document.getElementById('h-id').value, owner: document.getElementById('h-owner').value, status: document.getElementById('h-status').value, lastPayment: document.getElementById('h-last').value || 'N/A' };
            if (index !== -1) communityData.houses[index] = newHouse; else communityData.houses.push(newHouse);
            closeModal(); reRenderCurrentView();
        });
        openModal();
    }

    function openRepForm(rep = null, index = -1) {
        if(!isAdmin) return;
        modalBody.innerHTML = `
            <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">${rep ? 'Edit' : 'Add'} Rep</h2>
            <form id="r-form">
                <div class="form-group"><label>Name</label><input id="r-name" value="${rep ? rep.name : ''}" required></div>
                <div class="form-group"><label>House ID</label><input id="r-hid" value="${rep ? rep.houseId : ''}" required></div>
                <div class="form-group"><label>Role</label><select id="r-role"><option value="President" ${rep&&rep.role==='President'?'selected':''}>President</option><option value="Treasurer" ${rep&&rep.role==='Treasurer'?'selected':''}>Treasurer</option><option value="Committee" ${rep&&rep.role==='Committee'?'selected':''}>Committee</option><option value="Resident" ${rep&&rep.role==='Resident'?'selected':''}>Resident</option></select></div>
                <div class="form-group"><label>Phone</label><input id="r-phone" value="${rep ? rep.phone : ''}" required></div>
                <div class="form-group"><label>Email</label><input type="email" id="r-email" value="${rep ? rep.email : ''}" required></div>
                <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
            </form>`;
        modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modalBody.querySelector('#r-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const nm = document.getElementById('r-name').value;
            const newRep = { id: rep ? rep.id : 'r'+Date.now(), name: nm, houseId: document.getElementById('r-hid').value, role: document.getElementById('r-role').value, phone: document.getElementById('r-phone').value, email: document.getElementById('r-email').value, image: rep ? rep.image : 'https://ui-avatars.com/api/?name='+encodeURIComponent(nm)+'&background=8b5cf6&color=fff' };
            if (index !== -1) communityData.representatives[index] = newRep; else communityData.representatives.push(newRep);
            closeModal(); reRenderCurrentView();
        });
        openModal();
    }

    function openDueForm(due = null, index = -1) {
        if(!isAdmin) return;
        modalBody.innerHTML = `
            <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">${due ? 'Edit' : 'Add'} Invoice</h2>
            <form id="d-form">
                <div class="form-group"><label>Invoice ID</label><input id="d-id" value="${due ? due.id : 'D-'+Math.floor(Math.random()*9000+1000)}" required></div>
                <div class="form-group"><label>House ID</label><input id="d-hid" value="${due ? due.houseId : ''}" required></div>
                <div class="form-group"><label>Owner</label><input id="d-owner" value="${due ? due.owner : ''}" required></div>
                <div class="form-group"><label>Item / Title</label><input id="d-item" value="${due && due.item ? due.item : ''}" required placeholder="e.g. Monthly HOA"></div>
                <div class="form-group"><label>Amount</label><input id="d-amount" value="${due ? due.amount : '$150.00'}" required></div>
                <div class="form-group"><label>Date (e.g. Oct 10, 2023)</label><input id="d-date" value="${due ? due.date : ''}" required></div>
                <div class="form-group"><label>Status</label><select id="d-status"><option value="paid" ${due&&due.status==='paid'?'selected':''}>Paid</option><option value="pending" ${due&&due.status==='pending'?'selected':''}>Pending</option><option value="overdue" ${due&&due.status==='overdue'?'selected':''}>Overdue</option></select></div>
                <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
            </form>`;
        modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modalBody.querySelector('#d-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newDue = { id: document.getElementById('d-id').value, houseId: document.getElementById('d-hid').value, owner: document.getElementById('d-owner').value, item: document.getElementById('d-item').value, amount: document.getElementById('d-amount').value, date: document.getElementById('d-date').value, status: document.getElementById('d-status').value };
            if (index !== -1) communityData.dues[index] = newDue; else communityData.dues.unshift(newDue);
            closeModal(); reRenderCurrentView();
        });
        openModal();
    }

    function openAnnouncementForm(ann = null, index = -1) {
        if(!isAdmin) return;
        modalBody.innerHTML = `
            <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">${ann ? 'Edit' : 'Post'} Announcement</h2>
            <form id="a-form">
                <div class="form-group"><label>Title</label><input id="a-title" value="${ann ? ann.title : ''}" required></div>
                <div class="form-group"><label>Content</label><textarea id="a-content" required style="min-height: 100px;">${ann ? ann.content : ''}</textarea></div>
                <div class="form-group"><label>Priority</label><select id="a-priority"><option value="low" ${ann&&ann.priority==='low'?'selected':''}>Low</option><option value="medium" ${ann&&ann.priority==='medium'?'selected':''}>Medium</option><option value="high" ${ann&&ann.priority==='high'?'selected':''}>High</option></select></div>
                <div class="form-group"><label>Date (e.g. Oct 20, 2023)</label><input id="a-date" value="${ann ? ann.date : new Date().toLocaleDateString('en-US', {month: 'short', day: '2-digit', year: 'numeric'})}" required></div>
                <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
            </form>`;
        modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modalBody.querySelector('#a-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newAnn = { 
                id: ann ? ann.id : 'A-'+Math.floor(Math.random()*9000+1000), 
                title: document.getElementById('a-title').value, 
                content: document.getElementById('a-content').value,
                priority: document.getElementById('a-priority').value,
                date: document.getElementById('a-date').value,
                author: ann ? ann.author : 'Admin' 
            };
            if (index !== -1) communityData.announcements[index] = newAnn; else communityData.announcements.unshift(newAnn);
            closeModal(); reRenderCurrentView();
        });
        openModal();
    }

    function openFundraisingForm(fund = null, index = -1) {
        if(!isAdmin) return;
        modalBody.innerHTML = `
            <h2 style="font-size:1.5rem;margin-bottom:1.5rem;">${fund ? 'Edit' : 'Create'} Fundraiser</h2>
            <form id="f-form">
                <div class="form-group"><label>Title</label><input id="f-title" value="${fund ? fund.title : ''}" required></div>
                <div class="form-group"><label>Description</label><textarea id="f-desc" required style="min-height: 80px;">${fund ? fund.description : ''}</textarea></div>
                <div style="display: flex; gap: 1rem;">
                    <div class="form-group" style="flex: 1;"><label>Target Amount ($)</label><input type="number" id="f-target" value="${fund ? fund.target : ''}" required></div>
                    <div class="form-group" style="flex: 1;"><label>Amount Raised ($)</label><input type="number" id="f-raised" value="${fund ? fund.raised : '0'}" required></div>
                </div>
                <div class="form-group"><label>Deadline</label><input id="f-deadline" value="${fund ? fund.deadline : ''}" required placeholder="e.g. Dec 31, 2023"></div>
                <div class="form-actions"><button type="button" class="btn close-modal-btn">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
            </form>`;
        modalBody.querySelector('.close-modal-btn').addEventListener('click', closeModal);
        modalBody.querySelector('#f-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const newFund = { 
                id: fund ? fund.id : 'F-'+Math.floor(Math.random()*9000+1000), 
                title: document.getElementById('f-title').value, 
                description: document.getElementById('f-desc').value,
                target: parseFloat(document.getElementById('f-target').value),
                raised: parseFloat(document.getElementById('f-raised').value),
                deadline: document.getElementById('f-deadline').value
            };
            if (index !== -1) communityData.fundraising[index] = newFund; else communityData.fundraising.unshift(newFund);
            closeModal(); reRenderCurrentView();
        });
        openModal();
    }

    // Init display
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    contentArea.appendChild(renderDashboard());
    contentArea.classList.add('fade-in');
});
