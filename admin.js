document.addEventListener('DOMContentLoaded', () => {
    try {
        // --- Authentication Logic ---
        const loginOverlay = document.getElementById('loginOverlay');
        const dashboardContent = document.getElementById('dashboardContent');
        const adminBody = document.getElementById('adminBody');
        const loginForm = document.getElementById('loginForm');
        const passwordInput = document.getElementById('adminPassword');
        const loginError = document.getElementById('loginError');

        // Check if recently authenticated in this session
        if (sessionStorage.getItem('adminAuthenticated') === 'true') {
            unlockDashboard();
        }

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const pass = passwordInput.value;

                if (pass === 'rajit18oct') {
                    sessionStorage.setItem('adminAuthenticated', 'true');
                    unlockDashboard();
                } else {
                    loginError.classList.remove('hidden');
                    passwordInput.classList.add('border-red-500');
                    // Shake animation for poor password attempt
                    loginOverlay.querySelector('.bg-bgCard').classList.add('animate-shake');
                    setTimeout(() => loginOverlay.querySelector('.bg-bgCard').classList.remove('animate-shake'), 500);
                }
            });
        }

        // Clear error on input
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                loginError.classList.add('hidden');
                passwordInput.classList.remove('border-red-500');
            });
        }

        function unlockDashboard() {
            if (loginOverlay) {
                loginOverlay.classList.add('hidden');
                loginOverlay.style.display = 'none';
            }
            if (dashboardContent) {
                dashboardContent.classList.remove('hidden');
                dashboardContent.style.display = 'block';
                dashboardContent.style.opacity = '1';
                dashboardContent.style.pointerEvents = 'auto';
            }
            if (adminBody) {
                adminBody.classList.remove('overflow-hidden');
            }
        }
        const form = document.getElementById('adminForm');
        const resetBtn = document.getElementById('resetBtn');
        const saveStatus = document.getElementById('saveStatus');
        const primaryColorInput = document.getElementById('primaryColor');
        const primaryColorHex = document.getElementById('primaryColorHex');
        const heroImageFile = document.getElementById('heroImageFile');
        const heroImageUrlInput = document.getElementById('heroImageUrl');

        // Keep color picker and hex input in sync
        primaryColorInput.addEventListener('input', (e) => {
            primaryColorHex.value = e.target.value.toUpperCase();
        });
        primaryColorHex.addEventListener('input', (e) => {
            if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                primaryColorInput.value = e.target.value;
            }
        });

        // Handle file upload -> base64
        let uploadedImageBase64 = null;
        if (heroImageFile) {
            heroImageFile.addEventListener('change', function () {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        uploadedImageBase64 = e.target.result;
                        // clear URL input if file is uploaded
                        if (heroImageUrlInput) heroImageUrlInput.value = '';
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
        }

        if (heroImageUrlInput) {
            heroImageUrlInput.addEventListener('input', () => {
                if (heroImageUrlInput.value.trim() !== '') {
                    if (heroImageFile) heroImageFile.value = ''; // clear file input if URL is pasted
                    uploadedImageBase64 = null;
                }
            });
        }


        // --- Project Management Logic ---
        const projectsContainer = document.getElementById('projectsContainer');
        const addProjectBtn = document.getElementById('addProjectBtn');
        let projectCount = 0;

        const createProjectInput = (project = { title: '', tags: '', image: '', link: '' }) => {
            projectCount++;
            const index = projectCount;

            const projectDiv = document.createElement('div');
            projectDiv.className = 'project-item p-4 border border-gray-700 bg-black/30 rounded-xl space-y-3 relative';
            projectDiv.innerHTML = `
                <button type="button" class="absolute top-2 right-2 text-gray-500 hover:text-red-400 transition" onclick="this.parentElement.remove()">
                    <i class="fa-solid fa-times"></i> Remove
                </button>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-medium text-gray-400 mb-1">Project Title</label>
                        <input type="text" name="projectTitle[]" value="${project.title}" class="w-full bg-black/80 border border-gray-600 rounded-lg px-3 py-1.5 text-white focus:border-primary text-sm">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-400 mb-1">Tags (e.g. Web, App)</label>
                        <input type="text" name="projectTags[]" value="${project.tags}" class="w-full bg-black/80 border border-gray-600 rounded-lg px-3 py-1.5 text-white focus:border-primary text-sm">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-400 mb-1">Image URL</label>
                        <input type="text" name="projectImage[]" value="${project.image}" class="w-full bg-black/80 border border-gray-600 rounded-lg px-3 py-1.5 text-white focus:border-primary text-sm">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-400 mb-1">Project Link</label>
                        <input type="text" name="projectLink[]" value="${project.link}" class="w-full bg-black/80 border border-gray-600 rounded-lg px-3 py-1.5 text-white focus:border-primary text-sm">
                    </div>
                </div>
            `;
            projectsContainer.appendChild(projectDiv);
        };

        addProjectBtn.addEventListener('click', () => createProjectInput());

        // --- About Section Image Upload ---
        const aboutImageFile = document.getElementById('aboutImageFile');
        const aboutImageUrlInput = document.getElementById('aboutImageUrl');
        let uploadedAboutImageBase64 = null;

        if (aboutImageFile) {
            aboutImageFile.addEventListener('change', function () {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        uploadedAboutImageBase64 = e.target.result;
                        if (aboutImageUrlInput) aboutImageUrlInput.value = '';
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
        }

        // --- Load Existing Data ---
        const loadSettings = () => {
            const settings = JSON.parse(localStorage.getItem('portfolioSettings')) || {};

            if (settings.primaryColor) {
                primaryColorInput.value = settings.primaryColor;
                primaryColorHex.value = settings.primaryColor;
            }

            if (settings.heroName) document.getElementById('heroName').value = settings.heroName;
            if (settings.heroHeading) document.getElementById('heroHeading').value = settings.heroHeading;
            if (settings.heroRoles) document.getElementById('heroRoles').value = settings.heroRoles;
            if (settings.heroDesc) document.getElementById('heroDesc').value = settings.heroDesc;

            if (settings.heroImage) document.getElementById('heroImageUrl').value = settings.heroImage.startsWith('data:image') ? '' : settings.heroImage;

            if (settings.frameStyle) {
                const radio = document.querySelector(`input[name="frameStyle"][value="${settings.frameStyle}"]`);
                if (radio) radio.checked = true;
            }

            if (settings.aboutHeading) document.getElementById('aboutHeading').value = settings.aboutHeading;
            if (settings.aboutDesc) document.getElementById('aboutDesc').value = settings.aboutDesc;
            if (settings.aboutImage) document.getElementById('aboutImageUrl').value = settings.aboutImage.startsWith('data:image') ? '' : settings.aboutImage;

            // Load Projects
            if (settings.projects && settings.projects.length > 0) {
                settings.projects.forEach(proj => createProjectInput(proj));
            } else {
                // Add one default empty input if no projects exist
                createProjectInput();
            }
        };

        // --- Save Data ---
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Determine final hero image source
            let finalImageUrl = document.getElementById('heroImageUrl').value.trim();
            if (uploadedImageBase64) finalImageUrl = uploadedImageBase64;

            // Determine final about image source
            let finalAboutImageUrl = document.getElementById('aboutImageUrl').value.trim();
            if (uploadedAboutImageBase64) finalAboutImageUrl = uploadedAboutImageBase64;

            // Gather Projects Data
            const projects = [];
            const projectItems = document.querySelectorAll('.project-item');
            projectItems.forEach(item => {
                const title = item.querySelector('input[name="projectTitle[]"]').value.trim();
                const tags = item.querySelector('input[name="projectTags[]"]').value.trim();
                const image = item.querySelector('input[name="projectImage[]"]').value.trim();
                const link = item.querySelector('input[name="projectLink[]"]').value.trim();

                if (title || image) { // Only save if at least title or image is provided
                    projects.push({ title, tags, image, link });
                }
            });

            const settings = {
                primaryColor: primaryColorHex.value,
                heroName: document.getElementById('heroName').value.trim(),
                heroHeading: document.getElementById('heroHeading').value.trim(),
                heroRoles: document.getElementById('heroRoles').value.trim(),
                heroDesc: document.getElementById('heroDesc').value.trim(),
                heroImage: finalImageUrl,
                frameStyle: document.querySelector('input[name="frameStyle"]:checked').value,
                aboutHeading: document.getElementById('aboutHeading').value.trim(),
                aboutDesc: document.getElementById('aboutDesc').value.trim(),
                aboutImage: finalAboutImageUrl,
                projects: projects
            };

            // Save to LocalStorage
            localStorage.setItem('portfolioSettings', JSON.stringify(settings));

            // Show Success Message
            saveStatus.classList.remove('hidden');
            setTimeout(() => saveStatus.classList.add('hidden'), 3000);
        });

        // --- Reset Data ---
        resetBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to reset all custom settings? This will revert the site to its default state.")) {
                localStorage.removeItem('portfolioSettings');
                form.reset();
                uploadedImageBase64 = null;
                uploadedAboutImageBase64 = null;
                projectsContainer.innerHTML = '';
                createProjectInput(); // Reset UI to one empty project
                alert("Settings reset! Refresh the live site to see default content.");
            }
        });

        // --- Message Management Logic ---
        const messagesContainer = document.getElementById('messagesContainer');
        const messageCountEl = document.getElementById('messageCount');

        const loadMessages = () => {
            if (!messagesContainer) return;
            const messagesRow = JSON.parse(localStorage.getItem('portfolioMessages')) || [];

            if (messageCountEl) {
                messageCountEl.textContent = `${messagesRow.length} total`;
            }
            messagesContainer.innerHTML = '';

            if (messagesRow.length === 0) {
                messagesContainer.innerHTML = `<div class="text-gray-500 text-sm text-center py-6 bg-black/20 rounded-xl border border-gray-800">No messages yet.</div>`;
                return;
            }

            messagesRow.forEach((msg) => {
                const date = new Date(msg.date).toLocaleString(undefined, {
                    year: 'numeric', month: 'short', day: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                });
                const msgDiv = document.createElement('div');
                msgDiv.className = 'p-4 border border-gray-700 bg-black/30 rounded-xl relative group';

                // Basic escaping to prevent XSS
                const escapeHTML = str => str ? str.replace(/[&<>'"]/g, tag => ({
                    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
                }[tag] || tag)) : '';

                const safeName = escapeHTML(msg.name);
                const safeEmail = escapeHTML(msg.email);
                const safeMsg = escapeHTML(msg.message);

                msgDiv.innerHTML = `
                    <div class="flex flex-col sm:flex-row justify-between items-start gap-4 mb-3">
                        <div>
                            <h4 class="text-white font-semibold text-sm">${safeName}</h4>
                            <a href="mailto:${safeEmail}" class="text-primary hover:underline text-xs">${safeEmail}</a>
                        </div>
                        <div class="text-left sm:text-right w-full sm:w-auto flex justify-between sm:block items-center">
                            <p class="text-gray-500 text-xs sm:mb-2">${date}</p>
                            <button type="button" class="text-gray-400 hover:text-red-400 transition text-xs bg-black/50 px-2.5 py-1.5 rounded border border-gray-700 hover:border-red-500/50" onclick="window.deleteMessage('${msg.id}')">
                                <i class="fa-solid fa-trash-can mr-1"></i> Delete
                            </button>
                        </div>
                    </div>
                    <div class="p-4 bg-black/50 rounded-lg text-gray-300 text-sm border border-gray-800 whitespace-pre-wrap leading-relaxed">${safeMsg}</div>
                `;
                messagesContainer.appendChild(msgDiv);
            });
        };

        window.deleteMessage = (id) => {
            if (confirm('Are you sure you want to delete this message?')) {
                let messages = JSON.parse(localStorage.getItem('portfolioMessages')) || [];
                messages = messages.filter(m => m.id !== id);
                localStorage.setItem('portfolioMessages', JSON.stringify(messages));
                loadMessages();
            }
        };

        // Initialize
        loadSettings();
        loadMessages();
    } catch (err) {
        console.error("Initialization Error:", err);
        const errDiv = document.createElement('div');
        errDiv.style = "position:absolute; top:0; left:0; width:100%; height:100%; background:red; color:white; z-index:9999; padding:20px; font-family:monospace; overflow:auto;";
        errDiv.innerText = err.stack || err.message || err;
        document.body.appendChild(errDiv);
    }
});
