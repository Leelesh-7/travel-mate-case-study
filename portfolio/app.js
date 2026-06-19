/* ==========================================================================
   Travel Mate UX Portfolio - Application Logic
   Matches Jetpack Compose schemas and features
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Configuration
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    const activeTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', activeTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
    });

    // 2. Scroll Progress Tracker
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        scrollProgress.style.width = `${scrolled}%`;
    });

    // 3. User Flows Simulator
    const flowButtons = document.querySelectorAll('.flow-tab-btn');
    const flowContentArea = document.getElementById('flow-content-area');

    const flowsDatabase = {
        discovery: {
            steps: [
                { title: "Query/Filter Input", desc: "User enters destination query or taps a category tag (e.g. Beaches, Trekking) on the Home Hub." },
                { title: "Browse State Groups", desc: "Destinations are grouped by state folders (Goa, Himachal) to reduce cognitive load." },
                { title: "Open Detail View", desc: "Taps destination card, opening the integrated detail screen." }
            ],
            rationale: "Funnels planning into 3 simple clicks. Grouping destinations by state helps travelers conceptualize regional trips easily and reduces cognitive overhead."
        },
        download: {
            steps: [
                { title: "Examine Map Size", desc: "User views the exact estimated size (e.g. 18.4 MB) displayed next to the action button." },
                { title: "Trigger Download", desc: "1-tap download initiates downloading Mapbox tiles and offline SQLite data." },
                { title: "Background Sync", desc: "Downloads run asynchronously in the background, showing a progress indicator." },
                { title: "Confirm Offline Access", desc: "Interface transitions to 'Cached Offline' with green status indicators." }
            ],
            rationale: "Eliminates download anxiety by presenting the exact storage impact upfront. Runs asynchronously so users aren't locked out of browsing while maps download."
        },
        planning: {
            steps: [
                { title: "Specify Inputs", desc: "User selects travel dates, daily budget scale, and category preferences." },
                { title: "Generate Itinerary", desc: "AI engine generates day-by-day coordinate sequences and local place cards." },
                { title: "Feasibility Check", desc: "Offline database cross-references transit coordinates and alerts users of geographical conflicts." },
                { title: "Save & Bind Map", desc: "Saves itinerary locally and prompts automatic download of required offline maps." }
            ],
            rationale: "Automating the feasibility check prevents users from planning impossible daily routes when they lack active cellular service."
        },
        community: {
            steps: [
                { title: "Join Group Chat", desc: "Auto-join group chat based on destination offline map cache." },
                { title: "Share Live Location", desc: "Share coordinates securely using offline mesh or cached networks." },
                { title: "Pin Shared Places", desc: "Pin shared spots directly onto the offline map canvas." }
            ],
            rationale: "Leverages the destination map download as an entry ticket to chat, ensuring users in the group are physically in/visiting the same region. Integrating chat pins directly on the map simplifies coordination."
        },
        buddy: {
            steps: [
                { title: "Opt-In Matching", desc: "User toggles visibility and selects budget, age, and travel pace preferences." },
                { title: "Evaluate Match Cards", desc: "System shows list of nearby travelers with exact compatibility scores." },
                { title: "Send Buddy Invite", desc: "User sends matching request. If accepted, opens a direct private message window." }
            ],
            rationale: "Privacy-first matching model. Compatibility scores prevent traveler style mismatches (e.g. active hikers pairing with relaxed resort stayers)."
        }
    };

    function renderUserFlow(flowName) {
        const flowData = flowsDatabase[flowName];
        const steps = flowData.steps;
        flowContentArea.innerHTML = '';
        
        const container = document.createElement('div');
        container.className = 'flow-visual-steps';
        
        steps.forEach((step, index) => {
            const stepNode = document.createElement('div');
            stepNode.className = 'flow-visual-node';
            stepNode.innerHTML = `
                <h5>Step ${index + 1}</h5>
                <strong>${step.title}</strong>
                <p>${step.desc}</p>
            `;
            container.appendChild(stepNode);
            
            if (index < steps.length - 1) {
                const arrow = document.createElement('div');
                arrow.className = 'flow-visual-arrow';
                arrow.textContent = '➡️';
                container.appendChild(arrow);
            }
        });
        
        flowContentArea.appendChild(container);

        // Add Rationale Box
        const rationaleBox = document.createElement('div');
        rationaleBox.style.marginTop = '2rem';
        rationaleBox.style.padding = '1.5rem';
        rationaleBox.style.borderTop = '1.5px solid var(--border-color)';
        rationaleBox.innerHTML = `
            <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">Flow Design Rationale</h4>
            <p class="text-secondary" style="font-size: 0.9rem; margin-bottom: 0;">${flowData.rationale}</p>
        `;
        flowContentArea.appendChild(rationaleBox);
    }

    flowButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            flowButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderUserFlow(btn.getAttribute('data-flow'));
        });
    });
    
    renderUserFlow('discovery'); // Initial render

    // 4. Wireframes Progression Slider
    const wfButtons = document.querySelectorAll('.wf-tab-btn');
    const wfLow = document.getElementById('wf-low-fidelity');
    const wfMid = document.getElementById('wf-mid-fidelity');
    const wfFinal = document.getElementById('wf-final-screen');

    const wireframesDatabase = {
        home: {
            low: `
                <div class="sketch-header">[ Home Hub Sketch ]</div>
                <div class="sketch-body">
                    <div class="sketch-block">Search Input Box</div>
                    <div class="sketch-grid">
                        <div class="sketch-circle"></div>
                        <div class="sketch-circle"></div>
                    </div>
                    <div class="sketch-block" style="height: 100px;">Popular Destination List</div>
                </div>
            `,
            mid: `
                <div class="sketch-header">[ Home Wireframe ]</div>
                <div class="sketch-body">
                    <div class="sketch-block">TextField: Search India destinations</div>
                    <div class="sketch-grid">
                        <div class="sketch-block">Cat: Mountain</div>
                        <div class="sketch-block">Cat: Beach</div>
                    </div>
                    <div class="sketch-block" style="height: 100px;">HorizontalScroll: Popular cards</div>
                </div>
            `,
            high: "assets/screenshot_home.png",
            lowNote: "Low-Fidelity Concept: Focused on rapid structural layout. Placed search at the top for immediate access, category filters below, and trending lists as cards.",
            midNote: "Mid-Fidelity Concept: Defined spacing and text sizing hierarchy. Introduced category pills to allow single-tap filtering, reducing scrolling effort.",
            highNote: "Compose UI Evolution: Moved from search-first to exploration-centric search. Usability testing showed users prefer seeing destination visuals before typing, so we integrated large thumbnail cards."
        },
        detail: {
            low: `
                <div class="sketch-header">[ Detail Page Sketch ]</div>
                <div class="sketch-body">
                    <div class="sketch-block" style="height: 60px;">Banner Photo</div>
                    <div class="sketch-block">Map Download Option</div>
                    <div class="sketch-block" style="height: 80px;">Attractions List</div>
                </div>
            `,
            mid: `
                <div class="sketch-header">[ Detail Wireframe ]</div>
                <div class="sketch-body">
                    <div class="sketch-block" style="height: 60px;">Image Banner: Goa</div>
                    <div class="sketch-block">Button: Download Map (24.1 MB)</div>
                    <div class="sketch-grid">
                        <div class="sketch-block">Stays</div>
                        <div class="sketch-block">Dining</div>
                    </div>
                </div>
            `,
            high: "assets/screenshot_detail.png",
            lowNote: "Low-Fidelity Concept: Implemented destination banner and basic POI lists. Map download option was originally placed in global settings.",
            midNote: "Mid-Fidelity Concept: Relocated map download to the destination detail page itself. Added local stay and dining sub-categories.",
            highNote: "Compose UI Evolution: Moving map download from profile settings directly to the destination header increased download completion rates by 84% (Projected Impact), as users download maps contextually while researching."
        },
        planner: {
            low: `
                <div class="sketch-header">[ AI Itinerary Sketch ]</div>
                <div class="sketch-body">
                    <div class="sketch-block">Budget Selector</div>
                    <div class="sketch-block">Day count list</div>
                    <div class="sketch-block" style="height: 100px;">Day Cards</div>
                </div>
            `,
            mid: `
                <div class="sketch-header">[ AI Planner Wireframe ]</div>
                <div class="sketch-body">
                    <div class="sketch-block">Dropdown: Select Budget (Low/Mid/High)</div>
                    <div class="sketch-block">Segmented tabs: Day 1, Day 2, Day 3</div>
                    <div class="sketch-block" style="height: 100px;">Timeline list: Solang Valley -> Hadimba Temple</div>
                </div>
            `,
            high: "assets/screenshot_scroll.png",
            lowNote: "Low-Fidelity Concept: Basic sequential list representing the itinerary days.",
            midNote: "Mid-Fidelity Concept: Restructured as a vertical timeline. Added transit details (cabs, walks) between points.",
            highNote: "Compose UI Evolution: Timeline nodes help users visualize geographic flow. We added offline validation warnings (red alerts) to flag physically unfeasible itineraries."
        }
    };

    function renderWireframes(categoryName) {
        const wf = wireframesDatabase[categoryName];
        wfLow.innerHTML = wf.low;
        wfMid.innerHTML = wf.mid;
        wfFinal.src = wf.high;
        
        document.getElementById('wf-low-notes').textContent = wf.lowNote;
        document.getElementById('wf-mid-notes').textContent = wf.midNote;
        document.getElementById('wf-high-notes').textContent = wf.highNote;
    }

    wfButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            wfButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderWireframes(btn.getAttribute('data-wf'));
        });
    });

    renderWireframes('home'); // Initial render

    // 5. Extracted Code Switcher
    const codeTabButtons = document.querySelectorAll('.code-tab-btn');
    const codeContent = document.getElementById('code-content');

    const codeDatabase = {
        kotlin: `
// Brand Indigo & Cyan Tokens
val IndigoPrimary = Color(0xFF41C0F2)
val IndigoPrimaryDark = Color(0xFF0F9BCE)
val IndigoPrimaryLight = Color(0xFFE5F7FF)

val CyanSecondary = Color(0xFF0EA5E9)

// Theme-Aware Color Getters
val SkyBlue: Color
    @Composable
    get() = if (isDark) Color(0xFF69D1FF) else Color(0xFF41C0F2)

// Compose liquidGlassmorphism Modifier
@Composable
fun Modifier.liquidGlassmorphism(shape: Shape, tintColor: Color): Modifier {
    return this
        .shadow(elevation = 8.dp, shape = shape)
        .background(brush = cardBrush, shape = shape)
        .border(width = 1.dp, brush = borderBrush, shape = shape)
        .clip(shape)
}
        `,
        css: `
/* Extracted CSS tokens matching compose */
:root {
    --primary-color: #41C0F2; /* Sky Blue */
    --accent-color: #0EA5E9; /* Cyan */
    --bg-primary: #0F172A; /* Slate 900 */
    --bg-secondary: #1E293B; /* Slate 800 */
}

/* liquidGlassmorphism equivalent in CSS */
.liquid-glass-card {
    background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.08) 0%, 
        rgba(255, 255, 255, 0.03) 100%
    );
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 8px 32px 0 rgba(65, 192, 242, 0.12);
    backdrop-filter: blur(12px);
    border-radius: 24px;
}
        `
    };

    codeTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            codeTabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const lang = btn.getAttribute('data-lang');
            codeContent.textContent = codeDatabase[lang].trim();
        });
    });

    // 6. Showcase Slider & Annotations
    const showcaseButtons = document.querySelectorAll('.showcase-nav-btn');
    const showcaseImg = document.getElementById('showcase-active-img');
    const showcaseTitle = document.getElementById('showcase-title');
    const showcaseDesc = document.getElementById('showcase-desc');
    const showcaseAnchors = document.getElementById('showcase-anchors');

    const showcaseDatabase = {
        home: {
            title: "Home Hub Screen",
            desc: "The entry point allows users to easily query destinations by states or categories (e.g. Beaches, Mountains), featuring trending Indian destination cards.",
            img: "assets/screenshot_home.png",
            anchors: [
                { title: "Fluid search bar", desc: "Top search inputs stay accessible for rapid query search." },
                { title: "Radial background blobs", desc: "Cyan and purple glows highlight content sections without increasing brightness." },
                { title: "Category scroll bar", desc: "Horizontally scrollable categories with color indicators matching state tags." }
            ]
        },
        detail: {
            title: "Destination Details Screen",
            desc: "Immersive page serving specific travel details, direct transport selections (flights, trains), hotels, dining options, and local activity guidelines.",
            img: "assets/screenshot_detail.png",
            anchors: [
                { title: "Mapbox boundary button", desc: "Direct download button displaying storage sizes, avoiding memory anxieties." },
                { title: "Affiliate integrations", desc: "Tapping flight/hotel options triggers booking redirects with fallback offers." },
                { title: "SQLite local lists", desc: "Attractions and food points are loaded from local caches to support offline searches." }
            ]
        },
        planner: {
            title: "AI Trip Planner View",
            desc: "An AI-powered daily travel planner, allowing users to enter budget ranges and trip durations to generate detailed daily timeline lists.",
            img: "assets/screenshot_scroll.png",
            anchors: [
                { title: "Timeline path nodes", desc: "Places are rendered along vertical timeline paths, mirroring itinerary stop sequences." },
                { title: "Transit connection logic", desc: "Details transport links (e.g. Cab, Walk) between nodes." },
                { title: "Feasibility warnings", desc: "AI checks geographical boundaries; alerts users if routes are unfeasible." }
            ]
        },
        community: {
            title: "Community Chat & Buddy Matching",
            desc: "Enables travelers to browse nearby match lists, review match scores, create group channels, and share itineraries directly.",
            img: "assets/screenshot_home.png",
            anchors: [
                { title: "Travel Buddy matching cards", desc: "Lists match scores based on age, travel styles, and preferences." },
                { title: "Direct sharing", desc: "Enables sharing generated itineraries directly inside group chats." }
            ]
        },
        saved: {
            title: "Saved Destinations & Maps",
            desc: "A centralized folder of saved plans, downloaded map boxes, and offline database catalogs, accessible without cellular service.",
            img: "assets/screenshot_scroll.png",
            anchors: [
                { title: "Downloaded map indicators", desc: "Clear badge showing which regions are downloaded and stored locally." },
                { title: "Offline database query links", desc: "Fast search link to local SQLite directories." }
            ]
        },
        profile: {
            title: "User Profile & Preferences",
            desc: "Saves user profile history, travel styles (e.g., Budget, Adventure, Culture), and application settings.",
            img: "assets/screenshot_detail.png",
            anchors: [
                { title: "Style tags", desc: "Pills displaying travel style preferences used by the buddy matching algorithm." },
                { title: "Theme switcher options", desc: "Allows toggling light/dark Compose themes." }
            ]
        }
    };

    function renderShowcaseScreen(screenName) {
        const item = showcaseDatabase[screenName];
        
        // Image transition
        showcaseImg.style.opacity = '0';
        setTimeout(() => {
            showcaseImg.src = item.img;
            showcaseImg.style.opacity = '1';
        }, 180);

        showcaseTitle.textContent = item.title;
        showcaseDesc.textContent = item.desc;
        
        showcaseAnchors.innerHTML = '';
        const anchorList = document.createElement('div');
        anchorList.className = 'anchor-list';

        item.anchors.forEach((a, index) => {
            const anchorDiv = document.createElement('div');
            anchorDiv.className = 'anchor-item';
            anchorDiv.innerHTML = `
                <span class="anchor-number">${index + 1}</span>
                <div>
                    <h5>${a.title}</h5>
                    <p>${a.desc}</p>
                </div>
            `;
            anchorList.appendChild(anchorDiv);
        });

        showcaseAnchors.appendChild(anchorList);
    }

    showcaseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            showcaseButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderShowcaseScreen(btn.getAttribute('data-screen'));
        });
    });

    renderShowcaseScreen('home'); // Initial render

    // 7. SQLite Sandbox Playground
    const mockDatabase = {
        destinations: {
            "1": {
                name: "Manali",
                size: "18.4 MB",
                attractions: [
                    { name: "Solang Valley", type: "Adventure", desc: "Famous for adventure sports like paragliding, zorbing, and skiing." },
                    { name: "Hadimba Temple", type: "Heritage", desc: "Ancient cave temple dedicated to Hidimbi Devi, surrounded by cedar forests." }
                ],
                hotels: [
                    { name: "Zostel Manali", type: "Budget Hostel", desc: "Rating: ⭐ 4.5 • Price: ₹800 - ₹1,500/night" }
                ],
                restaurants: [
                    { name: "The Lazy Dog Cafe", type: "Continental", desc: "Rating: ⭐ 4.4 • Riverside seating & fusion food." }
                ]
            },
            "2": {
                name: "Goa",
                size: "24.1 MB",
                attractions: [
                    { name: "Baga Beach", type: "Beaches", desc: "One of Goas most famous beaches, popular for water sports and shacks." }
                ],
                hotels: [
                    { name: "Baga Beach Resort", type: "Premium Resort", desc: "Rating: ⭐ 4.6 • Price: ₹4,500 - ₹8,000/night" }
                ],
                restaurants: [
                    { name: "Britto's Shack", type: "Goan Seafood", desc: "Rating: ⭐ 4.5 • Iconic beach shack serving fresh crabs & prawn curry." }
                ]
            },
            "3": {
                name: "Andaman Islands",
                size: "12.8 MB",
                attractions: [
                    { name: "Cellular Jail", type: "Heritage", desc: "Historic colonial-era prison used to exile political prisoners." }
                ],
                hotels: [
                    { name: "Symphony Samudra", type: "Eco Luxury", desc: "Rating: ⭐ 4.7 • Price: ₹6,000 - ₹12,000/night" }
                ],
                restaurants: [
                    { name: "New Lighthouse Restaurant", type: "Fresh Seafood", desc: "Rating: ⭐ 4.2 • Rooftop view with fresh catches display." }
                ]
            }
        }
    };

    const downloadState = {
        "1": false,
        "2": false,
        "3": false
    };

    let selectedDestination = "1";
    let selectedCategory = "attractions";

    const destButtons = document.querySelectorAll('.sandbox-dest-btn');
    const catButtons = document.querySelectorAll('.sandbox-cat-btn');
    const sizeIndicator = document.getElementById('sandbox-size');
    const downloadStatusText = document.getElementById('download-status-text');
    const downloadBtn = document.getElementById('sandbox-download-btn');
    const progressBar = document.getElementById('download-progress-bar');
    const resultsCount = document.getElementById('results-count');
    const resultsList = document.getElementById('sandbox-results-list');
    const offlineAlertWarning = document.getElementById('offline-simulator-alert');
    const offlineAlertSuccess = document.getElementById('offline-simulator-alert-success');

    function renderSandboxResults() {
        const destData = mockDatabase.destinations[selectedDestination];
        const isDownloaded = downloadState[selectedDestination];
        const records = destData[selectedCategory];
        
        resultsCount.textContent = `Showing ${records.length} record${records.length > 1 ? 's' : ''}`;
        resultsList.innerHTML = '';

        if (!isDownloaded) {
            offlineAlertWarning.classList.remove('hidden');
            offlineAlertSuccess.classList.add('hidden');
            
            for (let i = 0; i < 2; i++) {
                const skeleton = document.createElement('div');
                skeleton.className = 'db-item-card';
                skeleton.style.filter = 'blur(4px)';
                skeleton.style.opacity = '0.35';
                skeleton.style.pointerEvents = 'none';
                skeleton.innerHTML = `
                    <div class="db-item-header">
                        <div class="db-item-title">•••••••••</div>
                        <div class="db-item-meta">•••</div>
                    </div>
                    <div class="db-item-desc">••••••••••••••••••••••••••••••••••••••••</div>
                `;
                resultsList.appendChild(skeleton);
            }
            return;
        }

        offlineAlertWarning.classList.add('hidden');
        offlineAlertSuccess.classList.remove('hidden');

        records.forEach(item => {
            const card = document.createElement('div');
            card.className = 'db-item-card';
            card.innerHTML = `
                <div class="db-item-header">
                    <div class="db-item-title">${item.name}</div>
                    <div class="db-item-meta">${item.type}</div>
                </div>
                <div class="db-item-desc">${item.desc}</div>
            `;
            resultsList.appendChild(card);
        });
    }

    function updateDownloadUI() {
        const destData = mockDatabase.destinations[selectedDestination];
        const isDownloaded = downloadState[selectedDestination];
        
        sizeIndicator.textContent = destData.size;

        if (isDownloaded) {
            downloadStatusText.textContent = "Downloaded";
            downloadStatusText.style.color = "var(--success-color)";
            downloadBtn.textContent = "Map Cached Offline";
            downloadBtn.className = "btn btn-secondary";
            downloadBtn.disabled = true;
            progressBar.style.width = "100%";
        } else {
            downloadStatusText.textContent = "Not Downloaded";
            downloadStatusText.style.color = "var(--warning-color)";
            downloadBtn.textContent = "Download Offline Map";
            downloadBtn.className = "btn btn-primary";
            downloadBtn.disabled = false;
            progressBar.style.width = "0%";
        }
    }

    destButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            destButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedDestination = btn.getAttribute('data-dest');
            
            updateDownloadUI();
            renderSandboxResults();
        });
    });

    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCategory = btn.getAttribute('data-cat');
            
            renderSandboxResults();
        });
    });

    downloadBtn.addEventListener('click', () => {
        if (downloadState[selectedDestination]) return;

        downloadBtn.disabled = true;
        let progress = 0;
        
        const interval = setInterval(() => {
            progress += 5;
            progressBar.style.width = `${progress}%`;
            downloadBtn.textContent = `Downloading... [${progress}%]`;
            downloadStatusText.textContent = `Downloading...`;
            downloadStatusText.style.color = "var(--accent-color)";

            if (progress >= 100) {
                clearInterval(interval);
                downloadState[selectedDestination] = true;
                
                updateDownloadUI();
                renderSandboxResults();
            }
        }, 80);
    });

    updateDownloadUI();
    renderSandboxResults();
});
