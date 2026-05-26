/* -------------------------------------------------------------
   PREMIUM DEVELOPER PORTFOLIO - CORE ENGINE SCRIPT
   Owner: Awadhesh (Backend Developer & DSA Enthusiast)
   Theme: Modern Developer Room Setup / Premium Cyber-Tech Setup
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // HIDE PRELOADER
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.classList.remove('loading');
            
            // Start terminal typing sequence after preloader finishes
            startTerminalTyping();
        }, 800);
    });

    // 1. MOBILE NAVIGATION TOGGLE
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navbar = document.querySelector('.navbar');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navbar.classList.toggle('open');
        });
    }
    
    // Close nav on clicking a link (mobile view)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('open');
            navbar.classList.remove('open');
        });
    });

    // Header scroll background modification
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. SCROLL REVEAL INTERSECT OBSERVER
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 3. BACKGROUND AMBIENT PARTICLES CANVAS
    const bgCanvas = document.getElementById('ambient-particles');
    const bgCtx = bgCanvas.getContext('2d');
    
    let width = bgCanvas.width = window.innerWidth;
    let height = bgCanvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        width = bgCanvas.width = window.innerWidth;
        height = bgCanvas.height = window.innerHeight;
    });
    
    const particles = [];
    const particleCount = 65;
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.2)' : 'rgba(79, 172, 254, 0.15)';
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }
        
        draw() {
            bgCtx.fillStyle = this.color;
            bgCtx.beginPath();
            bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            bgCtx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        bgCtx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        // Draw delicate connection lines
        bgCtx.strokeStyle = 'rgba(0, 242, 254, 0.02)';
        bgCtx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 120) {
                    bgCtx.beginPath();
                    bgCtx.moveTo(particles[i].x, particles[i].y);
                    bgCtx.lineTo(particles[j].x, particles[j].y);
                    bgCtx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // 4. STATS ANIMATED COUNTERS & CIRCULAR PROGRESS RINGS
    const statsSection = document.getElementById('dashboard');
    const counters = document.querySelectorAll('.counter-num');
    let statsAnimated = false;
    
    function animateStats() {
        // Leetcode Progress Ring fill
        const lcProgress = document.getElementById('lc-progress');
        // Let's set 55/100 solved progress or dynamic ratio
        const lcSolved = 55;
        const lcTotal = 120; // Simulated benchmark total
        const lcPct = lcSolved / lcTotal;
        const circumference = 364.4; // 2 * Math.PI * radius (58)
        lcProgress.style.strokeDashoffset = circumference - (circumference * lcPct);
        
        // Codechef Progress Ring fill (based on highest score rating of 945, benchmark rating 1600)
        const ccProgress = document.getElementById('cc-progress');
        const ccRating = 945;
        const ccMax = 1500;
        const ccPct = ccRating / ccMax;
        ccProgress.style.strokeDashoffset = circumference - (circumference * ccPct);
        
        // Count up numbers
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = target / 60; // 60 frames transition
            
            function updateCounter() {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count) + (target === 55 ? '+' : '');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target + (target === 55 ? '+' : '');
                }
            }
            updateCounter();
        });
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, { threshold: 0.25 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // 5. ABOUT TERMINAL CONSOLE ENGINE
    const cmdWhoami = "whoami";
    const cmdFocus = "focus";
    const cmdStack = "stack";
    
    const lines = [
        { el: document.querySelector('[data-cmd="whoami"]'), text: cmdWhoami, output: document.querySelector('.whoami-result'), nextLine: '.next-line-1' },
        { el: document.querySelector('[data-cmd="focus"]'), text: cmdFocus, output: document.querySelector('.focus-result'), nextLine: '.next-line-2' },
        { el: document.querySelector('[data-cmd="stack"]'), text: cmdStack, output: document.querySelector('.stack-result'), nextLine: '#terminal-interactive-line' }
    ];
    
    function typeCommand(lineIndex, charIndex, callback) {
        if (lineIndex >= lines.length) {
            if (callback) callback();
            return;
        }
        
        const currentLine = lines[lineIndex];
        const cmdText = currentLine.text;
        
        if (charIndex < cmdText.length) {
            currentLine.el.innerHTML += cmdText.charAt(charIndex);
            setTimeout(() => {
                typeCommand(lineIndex, charIndex + 1, callback);
            }, 120);
        } else {
            // Typing finished, reveal result output
            setTimeout(() => {
                currentLine.output.classList.remove('hide');
                
                // Show next line prompt
                if (currentLine.nextLine) {
                    const nextPromptLine = document.querySelector(currentLine.nextLine);
                    nextPromptLine.classList.remove('hide');
                    
                    // Scroll terminal screen down
                    const screen = document.getElementById('terminal-screen');
                    screen.scrollTop = screen.scrollHeight;
                    
                    // Initiate typing on next line
                    setTimeout(() => {
                        typeCommand(lineIndex + 1, 0, callback);
                    }, 400);
                }
            }, 300);
        }
    }
    
    let terminalStarted = false;
    function startTerminalTyping() {
        if (terminalStarted) return;
        terminalStarted = true;
        
        typeCommand(0, 0, () => {
            // After initial typing sequence completes, focus and activate manual interactive input
            const interactiveInputLine = document.getElementById('terminal-interactive-line');
            interactiveInputLine.classList.remove('hide');
            
            const terminalInput = document.getElementById('terminal-input');
            if (terminalInput) {
                terminalInput.focus();
                setupInteractiveTerminal();
            }
        });
    }

    function setupInteractiveTerminal() {
        const terminalInput = document.getElementById('terminal-input');
        const terminalWelcome = document.querySelector('.terminal-output');
        const screen = document.getElementById('terminal-screen');
        
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = terminalInput.value.trim().toLowerCase();
                terminalInput.value = '';
                
                // Append typed line to output log
                const logLine = document.createElement('p');
                logLine.className = 'terminal-line';
                logLine.innerHTML = `<span class="term-prompt">guest@awadhesh:~$</span> <span>${escapeHTML(command)}</span>`;
                terminalWelcome.appendChild(logLine);
                
                // Process output command
                const responseDiv = document.createElement('div');
                responseDiv.className = 'term-result';
                
                if (command === 'help') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Available commands:</span></p>
                        <p>  • <span class="term-highlight">whoami</span>       - Detailed professional profile summary</p>
                        <p>  • <span class="term-highlight">focus</span>        - Focus sectors of systems engineering</p>
                        <p>  • <span class="term-highlight">stack</span>        - Detailed toolkit list</p>
                        <p>  • <span class="term-highlight">education</span>    - Overview of academic credentials</p>
                        <p>  • <span class="term-highlight">projects</span>     - Highlight active project repositories</p>
                        <p>  • <span class="term-highlight">contact</span>      - Contact coordinate paths</p>
                        <p>  • <span class="term-highlight">clear</span>        - Clear terminal console screen</p>
                    `;
                } else if (command === 'whoami') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Name:</span> Awadhesh Kumar</p>
                        <p><span class="term-cyan">Education:</span> B.Tech Computer Science and Engineering, IIIT Sri City</p>
                        <p><span class="term-cyan">Mission:</span> Developing robust, high-performance backend systems and algorithmic problem solving.</p>
                    `;
                } else if (command === 'focus') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Focus Areas:</span></p>
                        <p>  • Scalable Software Systems & Distributed Backends</p>
                        <p>  • Data Structures, Algorithms & Time Complexity Optimizations</p>
                        <p>  • Performance Analysis & Low-Latency C++ Engine Foundations</p>
                    `;
                } else if (command === 'stack') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Core Technologies:</span></p>
                        <p>  • Languages : C | C++ | Java | JavaScript</p>
                        <p>  • Backend   : NestJS | Node.js | REST APIs | JWT Auth | RBAC</p>
                        <p>  • Database  : SQL | PostgreSQL | MySQL | DBMS Foundations</p>
                        <p>  • Tools     : Git | GitHub | VS Code | Postman</p>
                    `;
                } else if (command === 'education') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Institution:</span> Indian Institute of Information Technology, Sri City</p>
                        <p><span class="term-cyan">Degree:</span> B.Tech in Computer Science and Engineering</p>
                        <p><span class="term-cyan">Duration:</span> 2024 - 2028</p>
                    `;
                } else if (command === 'projects') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Active Repositories:</span></p>
                        <p>  • <span class="term-highlight">TaskFlow Pro</span> [NestJS, PostgreSQL] - Scalable task workflow backend with role access.</p>
                        <p>  • <span class="term-highlight">Turing Simulator</span> [HTML, CSS, JS] - Visual finite automata simulator.</p>
                    `;
                } else if (command === 'contact') {
                    responseDiv.innerHTML = `
                        <p><span class="term-cyan">Contact channels:</span></p>
                        <p>  • Email    : awadhesh.s24@iiits.in</p>
                        <p>  • GitHub   : github.com/Awadhesh8076</p>
                        <p>  • LinkedIn : linkedin.com/in/awadhesh-kumar-413196324</p>
                    `;
                } else if (command === 'clear') {
                    terminalWelcome.innerHTML = '';
                    responseDiv.innerHTML = '';
                } else if (command === '') {
                    responseDiv.innerHTML = '';
                } else {
                    responseDiv.innerHTML = `<p>Command not found: <span class="term-highlight">${escapeHTML(command)}</span>. Type <span class="term-cyan">help</span> to list operations.</p>`;
                }
                
                if (command !== 'clear' || command === '') {
                    terminalWelcome.appendChild(responseDiv);
                }
                
                screen.scrollTop = screen.scrollHeight;
            }
        });
        
        // Keep focus on input when clicking terminal window
        document.querySelector('.terminal-body').addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    // 6. THREE.JS 3D WORKSTATION SCENE (WebGL procedural desktop environment)
    const sceneContainer = document.getElementById('webgl-canvas-container');
    if (sceneContainer) {
        initThreeJSWorkspace();
    }

    function initThreeJSWorkspace() {
        const width = sceneContainer.clientWidth;
        const height = sceneContainer.clientHeight;
        
        // SCENE
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x060913, 0.015);
        
        // CAMERA
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.set(4, 3, 5); // Angle view
        
        // RENDERER
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        sceneContainer.appendChild(renderer.domElement);
        
        // LIGHTS
        const ambientLight = new THREE.AmbientLight(0x0c1020, 1.5);
        scene.add(ambientLight);
        
        const spotLight = new THREE.SpotLight(0x00f2fe, 3);
        spotLight.position.set(4, 5, 3);
        spotLight.angle = Math.PI / 4;
        spotLight.penumbra = 0.5;
        spotLight.castShadow = true;
        scene.add(spotLight);
        
        // Accent point lights (monitor glowing emission)
        const screenLight = new THREE.PointLight(0x4facfe, 2, 5);
        screenLight.position.set(0, 0.8, -0.5);
        scene.add(screenLight);
        
        // 3D GEOMETRY WORKSTATION COMPONENTS
        const workstationGroup = new THREE.Group();
        
        // Material systems
        const metalMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.8 });
        const matteMaterial = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
        const emissiveBlue = new THREE.MeshBasicMaterial({ color: 0x00f2fe });
        const glowMaterial = new THREE.MeshStandardMaterial({
            color: 0x00f2fe,
            emissive: 0x00c3ff,
            emissiveIntensity: 1.5,
            roughness: 0.1
        });
        
        // 1. Desk Surface (black glass matte slate)
        const deskGeo = new THREE.BoxGeometry(3.5, 0.08, 2);
        const desk = new THREE.Mesh(deskGeo, matteMaterial);
        desk.position.y = 0;
        desk.receiveShadow = true;
        workstationGroup.add(desk);
        
        // 2. Desk Legs (Futuristic geometric structural bars)
        const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2);
        const leg1 = new THREE.Mesh(legGeo, metalMaterial);
        leg1.position.set(-1.6, -0.6, -0.8);
        const leg2 = leg1.clone();
        leg2.position.set(1.6, -0.6, -0.8);
        const leg3 = leg1.clone();
        leg3.position.set(-1.6, -0.6, 0.8);
        const leg4 = leg1.clone();
        leg4.position.set(1.6, -0.6, 0.8);
        
        workstationGroup.add(leg1, leg2, leg3, leg4);
        
        // 3. Glowing LED Strip behind desk
        const ledStripGeo = new THREE.BoxGeometry(3.4, 0.02, 0.02);
        const ledStrip = new THREE.Mesh(ledStripGeo, glowMaterial);
        ledStrip.position.set(0, 0.05, -0.98);
        workstationGroup.add(ledStrip);
        
        // 4. Central Ultrawide Curved Monitor
        const monitorStandGeo = new THREE.CylinderGeometry(0.03, 0.05, 0.7);
        const monitorStand = new THREE.Mesh(monitorStandGeo, metalMaterial);
        monitorStand.position.set(0, 0.35, -0.6);
        workstationGroup.add(monitorStand);
        
        const monitorBaseGeo = new THREE.CylinderGeometry(0.2, 0.22, 0.02, 16);
        const monitorBase = new THREE.Mesh(monitorBaseGeo, metalMaterial);
        monitorBase.position.set(0, 0.04, -0.6);
        workstationGroup.add(monitorBase);
        
        // Glowing Screen
        const monitorBackGeo = new THREE.BoxGeometry(1.6, 0.65, 0.05);
        const monitorBack = new THREE.Mesh(monitorBackGeo, metalMaterial);
        monitorBack.position.set(0, 0.75, -0.6);
        
        const monitorScreenGeo = new THREE.BoxGeometry(1.54, 0.58, 0.02);
        const monitorScreen = new THREE.Mesh(monitorScreenGeo, glowMaterial);
        monitorScreen.position.set(0, 0.75, -0.57);
        
        workstationGroup.add(monitorBack, monitorScreen);
        
        // 5. High-Tech mechanical keyboard
        const kbBaseGeo = new THREE.BoxGeometry(0.8, 0.02, 0.25);
        const kbBase = new THREE.Mesh(kbBaseGeo, matteMaterial);
        kbBase.position.set(0, 0.05, 0.1);
        
        // Mini keys glow outline
        const keysGeo = new THREE.BoxGeometry(0.76, 0.015, 0.21);
        const keys = new THREE.Mesh(keysGeo, new THREE.MeshStandardMaterial({
            color: 0x1e293b,
            emissive: 0x4facfe,
            emissiveIntensity: 0.5
        }));
        keys.position.set(0, 0.06, 0.1);
        
        workstationGroup.add(kbBase, keys);
        
        // 6. PC Chassis Case (Glowing cyan towers)
        const pcCaseGeo = new THREE.BoxGeometry(0.35, 0.8, 0.7);
        const pcCase = new THREE.Mesh(pcCaseGeo, metalMaterial);
        pcCase.position.set(1.3, 0.44, -0.4);
        
        // Glass side panel
        const pcGlassGeo = new THREE.BoxGeometry(0.02, 0.76, 0.66);
        const pcGlass = new THREE.Mesh(pcGlassGeo, new THREE.MeshPhysicalMaterial({
            color: 0x00f2fe,
            transparent: true,
            opacity: 0.35,
            roughness: 0.1,
            metalness: 0.9,
            transmission: 0.9
        }));
        pcGlass.position.set(1.12, 0.44, -0.4);
        
        // Glowing cooling fans internals
        const fanGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16);
        const fanMaterial = new THREE.MeshBasicMaterial({ color: 0x4facfe, wireframe: true });
        const fan1 = new THREE.Mesh(fanGeo, fanMaterial);
        fan1.rotation.z = Math.PI / 2;
        fan1.position.set(1.18, 0.65, -0.4);
        const fan2 = fan1.clone();
        fan2.position.set(1.18, 0.35, -0.4);
        
        workstationGroup.add(pcCase, pcGlass, fan1, fan2);
        
        // 7. Ambient Glowing Floating Particles (Floating Code / Ideas)
        const floatingParticlesCount = 30;
        const floatGeo = new THREE.BufferGeometry();
        const floatPositions = new Float32Array(floatingParticlesCount * 3);
        
        for (let i = 0; i < floatingParticlesCount; i++) {
            floatPositions[i * 3] = (Math.random() - 0.5) * 3;
            floatPositions[i * 3 + 1] = Math.random() * 1.5 + 0.1;
            floatPositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
        }
        
        floatGeo.setAttribute('position', new THREE.BufferAttribute(floatPositions, 3));
        const floatMat = new THREE.PointsMaterial({
            size: 0.05,
            color: 0x00f2fe,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        const floatPoints = new THREE.Points(floatGeo, floatMat);
        workstationGroup.add(floatPoints);
        
        scene.add(workstationGroup);
        
        // MOUSE AND INTERACTION LOGIC
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };
        let rotationTargetY = -0.3; // Default angle
        let rotationTargetX = 0.15;
        
        // Mouse movement tracking for subtle camera tilt follow
        let targetCamX = 0;
        let targetCamY = 0;
        
        document.addEventListener('mousemove', (e) => {
            // Sway values normalized between -0.5 and 0.5
            const xVal = (e.clientX / window.innerWidth) - 0.5;
            const yVal = (e.clientY / window.innerHeight) - 0.5;
            
            targetCamX = xVal * 0.8;
            targetCamY = yVal * 0.5;
        });

        // Click-and-drag logic on container
        sceneContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        sceneContainer.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isDragging = true;
                previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }
        });

        document.addEventListener('mouseup', () => { isDragging = false; });
        document.addEventListener('touchend', () => { isDragging = false; });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaMove = {
                x: e.clientX - previousMousePosition.x,
                y: e.clientY - previousMousePosition.y
            };
            
            rotationTargetY += deltaMove.x * 0.005;
            rotationTargetX = Math.max(-0.2, Math.min(0.6, rotationTargetX + deltaMove.y * 0.005));
            
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });
        
        sceneContainer.addEventListener('touchmove', (e) => {
            if (!isDragging || e.touches.length !== 1) return;
            
            const deltaMove = {
                x: e.touches[0].clientX - previousMousePosition.x,
                y: e.touches[0].clientY - previousMousePosition.y
            };
            
            rotationTargetY += deltaMove.x * 0.008;
            rotationTargetX = Math.max(-0.2, Math.min(0.6, rotationTargetX + deltaMove.y * 0.008));
            
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }, { passive: true });

        // ANIMATION LOOP
        const clock = new THREE.Clock();
        
        function animate() {
            requestAnimationFrame(animate);
            
            const elapsedTime = clock.getElapsedTime();
            
            // Rotate cooling fans
            fan1.rotation.y = elapsedTime * 4;
            fan2.rotation.y = elapsedTime * 4;
            
            // Animate floating dust motes
            const positions = floatPoints.geometry.attributes.position.array;
            for (let i = 0; i < floatingParticlesCount; i++) {
                // Wave y coordinate slightly
                positions[i * 3 + 1] += Math.sin(elapsedTime + i) * 0.001;
            }
            floatPoints.geometry.attributes.position.needsUpdate = true;
            
            // Interpolate rotation target values (Smoothing math)
            workstationGroup.rotation.y += (rotationTargetY - workstationGroup.rotation.y) * 0.08;
            workstationGroup.rotation.x += (rotationTargetX - workstationGroup.rotation.x) * 0.08;
            
            // Camera subtle lag tilt
            camera.position.x += ((4 + targetCamX) - camera.position.x) * 0.05;
            camera.position.y += ((3 + targetCamY) - camera.position.y) * 0.05;
            camera.lookAt(0, 0.4, 0);
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        // RESIZING ADAPTER
        window.addEventListener('resize', () => {
            const newW = sceneContainer.clientWidth;
            const newH = sceneContainer.clientHeight;
            camera.aspect = newW / newH;
            camera.updateProjectionMatrix();
            renderer.setSize(newW, newH);
        });
    }

    // 7. INTERACTIVE 3D SKILLS SPHERE TAG CLOUD
    const orbitContainer = document.getElementById('skills-orbit-canvas-container');
    if (orbitContainer) {
        init3DTagCloud();
    }

    function init3DTagCloud() {
        const canvas = document.createElement('canvas');
        orbitContainer.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        
        let cWidth = canvas.width = orbitContainer.clientWidth;
        let cHeight = canvas.height = orbitContainer.clientHeight;
        
        window.addEventListener('resize', () => {
            if (orbitContainer.clientWidth > 0) {
                cWidth = canvas.width = orbitContainer.clientWidth;
                cHeight = canvas.height = orbitContainer.clientHeight;
            }
        });
        
        const skillList = [
            "C++", "NestJS", "SQL", "PostgreSQL", "C", "Java", 
            "Node.js", "REST APIs", "DSA", "Algorithms", "Git", 
            "Postman", "CSS", "HTML", "JWT Auth", "RBAC", "DBMS"
        ];
        
        const tags = [];
        const tagRadius = Math.min(cWidth, cHeight) * 0.35;
        
        class Tag3D {
            constructor(text, index, total) {
                this.text = text;
                // Distribute points evenly on a sphere using Golden Ratio spiral
                const phi = Math.acos(-1 + (2 * index) / total);
                const theta = Math.sqrt(total * Math.PI) * phi;
                
                this.x3d = tagRadius * Math.sin(phi) * Math.cos(theta);
                this.y3d = tagRadius * Math.sin(phi) * Math.sin(theta);
                this.z3d = tagRadius * Math.cos(phi);
                
                this.x2d = 0;
                this.y2d = 0;
                this.scale = 1;
                this.alpha = 1;
            }
            
            rotate(angleX, angleY) {
                // Rotate around X axis
                const cosX = Math.cos(angleX);
                const sinX = Math.sin(angleX);
                const y1 = this.y3d * cosX - this.z3d * sinX;
                const z1 = this.z3d * cosX + this.y3d * sinX;
                
                // Rotate around Y axis
                const cosY = Math.cos(angleY);
                const sinY = Math.sin(angleY);
                const x2 = this.x3d * cosY - z1 * sinY;
                const z2 = z1 * cosY + this.x3d * sinY;
                
                this.x3d = x2;
                this.y3d = y1;
                this.z3d = z2;
                
                // Project to 2D screen coordinates
                const fov = 350; // Perspective focal depth
                this.scale = fov / (fov + this.z3d);
                this.alpha = (this.z3d + tagRadius) / (2 * tagRadius) * 0.8 + 0.2; // Back fading
                
                this.x2d = cWidth / 2 + this.x3d * this.scale;
                this.y2d = cHeight / 2 + this.y3d * this.scale;
            }
            
            draw() {
                ctx.save();
                ctx.translate(this.x2d, this.y2d);
                ctx.scale(this.scale, this.scale);
                
                // Dynamic styling: Cyan for DSA, Blue for standard
                let fontColor = 'rgba(79, 172, 254, ' + this.alpha + ')';
                if (["C++", "C", "DSA", "Algorithms", "PostgreSQL", "SQL"].includes(this.text)) {
                    fontColor = 'rgba(0, 242, 254, ' + this.alpha + ')';
                }
                
                ctx.fillStyle = fontColor;
                ctx.font = `bold ${Math.max(12, Math.floor(15 * this.scale))}px Outfit`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                // Subtle glow on foreground tags
                if (this.z3d < 0) {
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = fontColor;
                }
                
                ctx.fillText(this.text, 0, 0);
                ctx.restore();
            }
        }
        
        for (let i = 0; i < skillList.length; i++) {
            tags.push(new Tag3D(skillList[i], i, skillList.length));
        }
        
        // Mouse interact velocities
        let speedX = 0.003;
        let speedY = 0.003;
        
        orbitContainer.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left - cWidth / 2;
            const mouseY = e.clientY - rect.top - cHeight / 2;
            
            // Map cursor coordinates to rotation speed velocities
            speedX = -mouseY * 0.00008;
            speedY = mouseX * 0.00008;
        });
        
        // Decay speed when mouse leaves
        orbitContainer.addEventListener('mouseleave', () => {
            speedX = 0.002;
            speedY = 0.002;
        });
        
        function renderTags() {
            ctx.clearRect(0, 0, cWidth, cHeight);
            
            // Sort tag depths so background tags are drawn behind foreground tags
            tags.sort((a, b) => b.z3d - a.z3d);
            
            tags.forEach(tag => {
                tag.rotate(speedX, speedY);
                tag.draw();
            });
            
            requestAnimationFrame(renderTags);
        }
        
        renderTags();
    }
});
