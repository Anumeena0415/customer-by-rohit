// --- threejs-map.js CONCEPTUAL CODE ---

// THREE is loaded from CDN in HTML, so it's available globally
// For OrbitControls, we'll use the CDN version or implement basic controls

// Nav scroll effect - runs immediately
(function() {
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
})();

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
// 1. Scene Setup
const canvas = document.getElementById('plot-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setClearColor(0xefefef); // Matches the light background

camera.position.set(30, 28, 30); // Adjusted camera for smaller ground plane with more plots
camera.lookAt(0, 0, 0); // Look at the center of the scene

// 2. Lighting and Controls
// Basic mouse controls (OrbitControls would need to be loaded separately)
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };

canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    previousMousePosition = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('mousemove', (e) => {
    if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        
        // Rotate camera around the scene
        const spherical = new THREE.Spherical();
        spherical.setFromVector3(camera.position);
        spherical.theta -= deltaX * 0.01;
        spherical.phi += deltaY * 0.01;
        spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi));
        
        camera.position.setFromSpherical(spherical);
        camera.lookAt(0, 0, 0);
        
        previousMousePosition = { x: e.clientX, y: e.clientY };
    }
});

canvas.addEventListener('mouseup', () => {
    isDragging = false;
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const distance = camera.position.length();
    const newDistance = distance + e.deltaY * 0.01;
    if (newDistance > 10 && newDistance < 60) {
        camera.position.normalize().multiplyScalar(newDistance);
    }
});
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // brighter ambient light
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(15, 25, 15);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Add a second light for better visibility
const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
directionalLight2.position.set(-15, 20, -15);
scene.add(directionalLight2);

// Data structure for plots - More plots added
const plotData = [
    { id: 1, status: 'Sold', location: 'Sector A1', area: '0.5 Acres', return: 'N/A' },
    { id: 2, status: 'Available', location: 'Sector B4', area: '1 Acre', return: '12%' },
    { id: 3, status: 'Hot', location: 'Sector C2', area: '0.75 Acres', return: '15%' },
    { id: 4, status: 'Available', location: 'Sector D3', area: '1.2 Acres', return: '14%' },
    { id: 5, status: 'Hot', location: 'Sector E1', area: '0.8 Acres', return: '18%' },
    { id: 6, status: 'Available', location: 'Sector F2', area: '1.5 Acres', return: '13%' },
    { id: 7, status: 'Sold', location: 'Sector G4', area: '0.6 Acres', return: 'N/A' },
    { id: 8, status: 'Hot', location: 'Sector H3', area: '1.1 Acres', return: '16%' },
    { id: 9, status: 'Available', location: 'Sector I5', area: '0.9 Acres', return: '11%' },
    { id: 10, status: 'Available', location: 'Sector J2', area: '1.3 Acres', return: '15%' },
    { id: 11, status: 'Hot', location: 'Sector K1', area: '0.7 Acres', return: '17%' },
    { id: 12, status: 'Available', location: 'Sector L4', area: '1.4 Acres', return: '12%' },
    { id: 13, status: 'Available', location: 'Sector M1', area: '1.6 Acres', return: '14%' },
    { id: 14, status: 'Hot', location: 'Sector N2', area: '0.9 Acres', return: '19%' },
    { id: 15, status: 'Sold', location: 'Sector O3', area: '0.7 Acres', return: 'N/A' },
    { id: 16, status: 'Available', location: 'Sector P4', area: '1.2 Acres', return: '13%' },
    { id: 17, status: 'Hot', location: 'Sector Q1', area: '1.0 Acres', return: '16%' },
    { id: 18, status: 'Available', location: 'Sector R2', area: '1.5 Acres', return: '12%' },
    { id: 19, status: 'Sold', location: 'Sector S3', area: '0.8 Acres', return: 'N/A' },
    { id: 20, status: 'Available', location: 'Sector T4', area: '1.3 Acres', return: '15%' },
    { id: 21, status: 'Hot', location: 'Sector U1', area: '0.9 Acres', return: '18%' },
    { id: 22, status: 'Available', location: 'Sector V2', area: '1.4 Acres', return: '14%' },
    { id: 23, status: 'Available', location: 'Sector W3', area: '1.1 Acres', return: '13%' },
    { id: 24, status: 'Hot', location: 'Sector X4', area: '1.2 Acres', return: '17%' },
    { id: 25, status: 'Available', location: 'Sector Y1', area: '1.0 Acres', return: '13%' },
    { id: 26, status: 'Hot', location: 'Sector Z2', area: '0.8 Acres', return: '16%' },
    { id: 27, status: 'Available', location: 'Sector AA3', area: '1.3 Acres', return: '14%' },
    { id: 28, status: 'Sold', location: 'Sector BB4', area: '0.9 Acres', return: 'N/A' },
    { id: 29, status: 'Available', location: 'Sector CC1', area: '1.5 Acres', return: '12%' },
    { id: 30, status: 'Hot', location: 'Sector DD2', area: '1.1 Acres', return: '18%' },
    { id: 31, status: 'Available', location: 'Sector EE3', area: '1.2 Acres', return: '15%' },
    { id: 32, status: 'Available', location: 'Sector FF4', area: '0.9 Acres', return: '13%' },
    { id: 33, status: 'Hot', location: 'Sector GG1', area: '1.4 Acres', return: '17%' },
    { id: 34, status: 'Available', location: 'Sector HH2', area: '1.1 Acres', return: '14%' },
    { id: 35, status: 'Sold', location: 'Sector II3', area: '0.7 Acres', return: 'N/A' },
    { id: 36, status: 'Available', location: 'Sector JJ4', area: '1.3 Acres', return: '15%' },
];

const plotObjects = []; // To store the 3D meshes for raycasting

// Color Map - Bright and clear colors
const COLORS = {
    Available: new THREE.Color(0x4CAF50), // Bright Green
    Hot: new THREE.Color(0xFFC107),     // Bright Yellow/Gold
    Sold: new THREE.Color(0xE91E63),      // Bright Pink/Red
    Base: new THREE.Color(0xB7D2CC)      // Soft Sage Green for padding/ground
};

// 3. Create Plot Grid (Simplified example)
function createPlotGrid() {
    // Create the base ground plane - smaller to fit better in container
    const groundGeometry = new THREE.PlaneGeometry(60, 60);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: COLORS.Base });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    scene.add(ground);

    let xOffset = -15;
    let zOffset = -15;
    const gridSize = 6; // 6 plots per row

    plotData.forEach((data, index) => {
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;
        
        // Create a group to hold all plot elements
        const plotGroup = new THREE.Group();
        
        // Base ground layer (like actual land/terrain) - Much smaller plots to show more grey background
        const plotSize = 3.5; // Further reduced to show more grey area around plots
        const baseGeometry = new THREE.BoxGeometry(plotSize, 0.3, plotSize);
        
        // Different base colors based on status
        let baseColor;
        if (data.status === 'Available') {
            baseColor = new THREE.Color(0x66BB6A); // Green grass-like
        } else if (data.status === 'Hot') {
            baseColor = new THREE.Color(0xFFD54F); // Yellow/golden
        } else {
            baseColor = new THREE.Color(0xF48FB1); // Pink/coral
        }
        
        const baseMaterial = new THREE.MeshLambertMaterial({ 
            color: baseColor,
            transparent: true,
            opacity: 0.9
        });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        base.position.y = 0.15;
        plotGroup.add(base);
        
        // Add internal features: Roads, Park, Gate
        
        // Add roads inside the plot (cross pattern) - scaled for smaller plots
        const roadWidth = 0.2;
        const roadHeight = 0.32;
        const roadMaterial = new THREE.MeshPhongMaterial({ color: 0x424242 }); // Dark gray road
        
        // Horizontal road
        const roadH = new THREE.Mesh(
            new THREE.BoxGeometry(plotSize, roadHeight, roadWidth),
            roadMaterial
        );
        roadH.position.set(0, roadHeight/2 + 0.15, 0);
        plotGroup.add(roadH);
        
        // Vertical road
        const roadV = new THREE.Mesh(
            new THREE.BoxGeometry(roadWidth, roadHeight, plotSize),
            roadMaterial
        );
        roadV.position.set(0, roadHeight/2 + 0.15, 0);
        plotGroup.add(roadV);
        
        // Add park/green area in one corner - scaled for smaller plots
        const parkSize = plotSize * 0.35;
        const parkGeometry = new THREE.BoxGeometry(parkSize, 0.31, parkSize);
        const parkMaterial = new THREE.MeshLambertMaterial({ color: 0x4CAF50 }); // Green park
        const park = new THREE.Mesh(parkGeometry, parkMaterial);
        park.position.set(-plotSize/3, 0.155, plotSize/3); // Top-left corner
        plotGroup.add(park);
        
        // Add small trees in park - scaled down
        for (let i = 0; i < 2; i++) {
            const treeTrunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.06, 0.06, 0.3, 6),
                new THREE.MeshPhongMaterial({ color: 0x5D4037 })
            );
            treeTrunk.position.set(-plotSize/3 + (i - 0.5) * 0.4, 0.45, plotSize/3 + (i - 0.5) * 0.4);
            plotGroup.add(treeTrunk);
            
            const treeLeaves = new THREE.Mesh(
                new THREE.ConeGeometry(0.2, 0.4, 6),
                new THREE.MeshPhongMaterial({ color: 0x2E7D32 })
            );
            treeLeaves.position.set(-plotSize/3 + (i - 0.5) * 0.4, 0.7, plotSize/3 + (i - 0.5) * 0.4);
            plotGroup.add(treeLeaves);
        }
        
        // Add gate at front (one side) - scaled for smaller plots
        const gateWidth = 0.9;
        const gateHeight = 0.8;
        const gateGeometry = new THREE.BoxGeometry(gateWidth, gateHeight, 0.15);
        const gateMaterial = new THREE.MeshPhongMaterial({ color: 0x8D6E63 }); // Brown gate
        const gate = new THREE.Mesh(gateGeometry, gateMaterial);
        gate.position.set(0, gateHeight/2 + 0.15, plotSize/2 - 0.1); // Front center
        plotGroup.add(gate);
        
        // Add border/fence around the plot
        const borderHeight = 0.5;
        const borderGeometry = new THREE.BoxGeometry(plotSize + 0.2, borderHeight, 0.1);
        const borderMaterial = new THREE.MeshPhongMaterial({ color: 0x8D6E63 }); // Brown fence
        
        // Create fence around the plot
        const positions = [
            [0, borderHeight/2 + 0.15, plotSize/2], // Front
            [0, borderHeight/2 + 0.15, -plotSize/2], // Back
            [plotSize/2, borderHeight/2 + 0.15, 0], // Right
            [-plotSize/2, borderHeight/2 + 0.15, 0] // Left
        ];
        
        positions.forEach((pos, i) => {
            const border = new THREE.Mesh(borderGeometry, borderMaterial);
            border.position.set(pos[0], pos[1], pos[2]);
            if (i >= 2) {
                border.rotation.y = Math.PI / 2;
            }
            plotGroup.add(border);
        });
        
        // Add 3D elements based on status (positioned to avoid roads) - scaled for smaller plots
        if (data.status === 'Hot') {
            // Add a small building/structure for Hot plots (in bottom-right area, away from park)
            const buildingGeometry = new THREE.BoxGeometry(0.9, 1.4, 0.9);
            const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
            const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
            building.position.set(plotSize/3, 1.0, -plotSize/3); // Bottom-right area
            plotGroup.add(building);
            
            // Add a roof
            const roofGeometry = new THREE.ConeGeometry(0.8, 0.5, 4);
            const roofMaterial = new THREE.MeshPhongMaterial({ color: 0xD32F2F });
            const roof = new THREE.Mesh(roofGeometry, roofMaterial);
            roof.position.set(plotSize/3, 2.0, -plotSize/3);
            roof.rotation.y = Math.PI / 4;
            plotGroup.add(roof);
        } else if (data.status === 'Available') {
            // Add trees for Available plots (in areas not occupied by park/roads) - scaled down
            const treePositions = [
                [plotSize/3, -plotSize/3], // Bottom-right
                [-plotSize/4, -plotSize/3]  // Bottom-left
            ];
            
            treePositions.forEach((pos, i) => {
                // Tree trunk
                const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 8);
                const trunkMaterial = new THREE.MeshPhongMaterial({ color: 0x5D4037 });
                const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
                trunk.position.set(pos[0], 0.6, pos[1]);
                plotGroup.add(trunk);
                
                // Tree leaves
                const leavesGeometry = new THREE.ConeGeometry(0.4, 0.6, 8);
                const leavesMaterial = new THREE.MeshPhongMaterial({ color: 0x2E7D32 });
                const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
                leaves.position.set(pos[0], 1.1, pos[1]);
                plotGroup.add(leaves);
            });
        } else {
            // Add a "Sold" marker/sign for Sold plots - scaled down
            const signGeometry = new THREE.BoxGeometry(0.6, 0.5, 0.1);
            const signMaterial = new THREE.MeshPhongMaterial({ color: 0xE91E63 });
            const sign = new THREE.Mesh(signGeometry, signMaterial);
            sign.position.set(plotSize/3, 0.4, -plotSize/3); // Bottom-right area
            plotGroup.add(sign);
        }
        
        // Add a colored flag/pole to indicate status - scaled down
        const poleHeight = 1.5;
        const poleGeometry = new THREE.CylinderGeometry(0.06, 0.06, poleHeight, 8);
        const poleMaterial = new THREE.MeshPhongMaterial({ color: 0x424242 });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.set(plotSize/2 - 0.4, poleHeight/2 + 0.15, plotSize/2 - 0.4);
        plotGroup.add(pole);
        
        // Add flag on top of pole - scaled down
        const flagGeometry = new THREE.PlaneGeometry(0.6, 0.4);
        const flagMaterial = new THREE.MeshPhongMaterial({ 
            color: COLORS[data.status],
            side: THREE.DoubleSide
        });
        const flag = new THREE.Mesh(flagGeometry, flagMaterial);
        flag.position.set(plotSize/2 - 0.4, poleHeight + 0.15, plotSize/2 - 0.4);
        flag.rotation.y = -Math.PI / 4;
        plotGroup.add(flag);

        // Position the entire plot group - Less spacing to fit more plots
        plotGroup.position.set(
            xOffset + col * 5.5, // Reduced spacing to fit more plots
            0,
            zOffset + row * 5.5 // Reduced spacing to fit more plots
        );
        
        // Attach custom data to the group
        plotGroup.userData = data; 
        plotObjects.push(plotGroup);
        scene.add(plotGroup);
    });
}

createPlotGrid();

// 5. & 6. Raycasting and Click Handler
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const conversionPanel = document.getElementById('conversion-panel');
const plotDetailsDiv = document.getElementById('plot-micro-details');
let selectedPlot = null;

// Set default plot details on load
if (plotDetailsDiv && plotData.length > 0) {
    const defaultPlot = plotData.find(p => p.status === 'Hot') || plotData.find(p => p.status === 'Available') || plotData[0];
    plotDetailsDiv.innerHTML = `
        <p><strong>Location:</strong> ${defaultPlot.location}</p>
        <p><strong>Total Area:</strong> ${defaultPlot.area}</p>
        <p><strong>Est. Return:</strong> ${defaultPlot.return}</p>
    `;
}

// Handle form submission
const form = conversionPanel ? conversionPanel.querySelector('form') : null;
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! We will send you updates about this plot soon.');
        form.reset();
    });
}

function onPlotClick(event) {
    // Calculate mouse position in normalized device coordinates (-1 to +1)
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    // Check for intersections with plot objects (including children)
    const intersects = raycaster.intersectObjects(plotObjects, true);

    if (intersects.length > 0) {
        // Find the parent plot group
        let clickedPlot = intersects[0].object;
        while (clickedPlot && !clickedPlot.userData.location) {
            if (clickedPlot.parent) {
                clickedPlot = clickedPlot.parent;
            } else {
                break;
            }
        }
        
        if (!clickedPlot || !clickedPlot.userData || !clickedPlot.userData.location) return;
        
        if (selectedPlot) {
            // Reset color of previously selected plot base
            const prevBase = selectedPlot.children.find(child => child.type === 'Mesh' && child.geometry.type === 'BoxGeometry' && child.position.y < 1);
            if (prevBase) {
                if (selectedPlot.userData.status === 'Available') {
                    prevBase.material.color.set(new THREE.Color(0x66BB6A));
                } else if (selectedPlot.userData.status === 'Hot') {
                    prevBase.material.color.set(new THREE.Color(0xFFD54F));
                } else {
                    prevBase.material.color.set(new THREE.Color(0xF48FB1));
                }
            }
        }
        
        // Only proceed if the plot is Available or Hot
        if (clickedPlot.userData.status === 'Available' || clickedPlot.userData.status === 'Hot') {
            selectedPlot = clickedPlot;
            
            // Highlight by changing base color to brighter version
            const base = clickedPlot.children.find(child => child.type === 'Mesh' && child.geometry.type === 'BoxGeometry' && child.position.y < 1);
            if (base) {
                base.material.color.set(new THREE.Color(0x52C4B1)); // Brighter highlight green
            }

            // Update Conversion Panel HTML
            plotDetailsDiv.innerHTML = `
                <p><strong>Location:</strong> ${clickedPlot.userData.location}</p>
                <p><strong>Total Area:</strong> ${clickedPlot.userData.area}</p>
                <p><strong>Est. Return:</strong> ${clickedPlot.userData.return}</p>
                <p><strong>Status:</strong> <span style="color: ${clickedPlot.userData.status === 'Hot' ? '#FFC107' : '#4CAF50'}">${clickedPlot.userData.status}</span></p>
            `;
            
            // Panel is always visible now, no need to add/remove active class

        } else {
            // Plot is Sold - Show message
            plotDetailsDiv.innerHTML = `
                <p><strong>Location:</strong> ${clickedPlot.userData.location}</p>
                <p><strong>Total Area:</strong> ${clickedPlot.userData.area}</p>
                <p><strong>Status:</strong> <span style="color: #E91E63">Sold</span></p>
                <p style="color: #999; font-style: italic;">This plot is no longer available.</p>
            `;
        }

    } else {
        // Clicked outside a plot - Deselect
        if (selectedPlot) {
            const base = selectedPlot.children.find(child => child.type === 'Mesh' && child.geometry.type === 'BoxGeometry' && child.position.y < 1);
            if (base) {
                if (selectedPlot.userData.status === 'Available') {
                    base.material.color.set(new THREE.Color(0x66BB6A));
                } else if (selectedPlot.userData.status === 'Hot') {
                    base.material.color.set(new THREE.Color(0xFFD54F));
                } else {
                    base.material.color.set(new THREE.Color(0xF48FB1));
                }
            }
            selectedPlot = null;
        }
    }
}

canvas.addEventListener('click', onPlotClick, false);


// Animation loop
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
});

}); // End of DOMContentLoaded