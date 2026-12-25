document.addEventListener('DOMContentLoaded', function() {

    // ---------- Sidebar Toggle ----------
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.sidebar-toggle');
    
    // Check if mobile
    function isMobileView() {
        return window.innerWidth <= 768;
    }
    
    toggleBtn.addEventListener('click', (e) => {
        // On mobile, don't collapse - let mobile handler manage it
        if (isMobileView()) {
            return; 
        }
        // On desktop, toggle collapsed
        sidebar.classList.toggle('collapsed');
    });

    //--------------sidebar drop down menu ------
    const sidebarDropdowns = document.querySelectorAll('.sidebar li.has-dropdown');
    sidebarDropdowns.forEach(item => {
        const header = item.querySelector('.item-header');
        const dropdown = item.querySelector('.dropdown');

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            if (isOpen) {
                item.classList.remove('open');
                dropdown.style.maxHeight = null;
            } else {
                item.classList.add('open');
                dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
            }
        });
    });

    window.addEventListener('resize', () => {
        document.querySelectorAll('.sidebar li.has-dropdown.open .dropdown').forEach(dropdown => {
            dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
        });
    });

    // ---------- Language Dropdown ----------
    document.querySelector('.language-dropdown').onclick = function () {
        const menu = document.querySelector('.lang-menu');
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    };

    // Change flag when selecting a language
    document.querySelectorAll('.lang-menu li').forEach(li => {
        li.onclick = (e) => {
            e.stopPropagation();
            const flag = li.getAttribute("data-flag");
            document.querySelector('.language-dropdown .flag-icon').src =
                `https://flagsapi.com/${flag}/flat/24.png`;
            document.querySelector('.lang-menu').style.display = "";  //api change language 
        };
    });

    // ---------- Profile Dropdown ----------
    document.querySelector('.profile-area').onclick = function () {
        const profileMenu = document.querySelector('.profile-menu');
        profileMenu.style.display = profileMenu.style.display === "block" ? "none" : "block";
    };

    // ---------- Fullscreen Button ----------
    const fullscreenBtn = document.getElementById("fullscreenBtn");
    fullscreenBtn.onclick = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    // ---------- Business Performance Chart ----------
    const trendCtx = document.getElementById('trendChart');

    const trendChart = new Chart(trendCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                  label: 'Website Traffic',
                  data: [30, 100, 60, 80, 40, 60, 30, 70, 110, 90, 50, 70],
                  type: 'bar',
                  order: 1,
                   barThickness: 20,
                   borderRadius:5,
                  backgroundColor: function(context) {
                   const chart = context.chart;
                   const {ctx, chartArea} = chart;

                    if (!chartArea) return null; 

                     const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);

                    
                     gradient.addColorStop(0, 'rgba(33, 150, 243, 0.2)');  // bottom — transparent blue
                     gradient.addColorStop(1, 'rgba(33, 150, 243, 0.9)');  // top — light blue

                     return gradient;
                    }

                },
                {
                    label: 'Active Users',
                    data: [25, 22, 35, 28, 20, 32, 18, 25, 35, 28, 20, 25],
                    backgroundColor: '#7dd87d',
                    type: 'bar',
                    barThickness: 20,
                    borderRadius:5,
                    order: 2
                },
                {
                    label: 'Revenue Growth',
                    data: [25, 20, 25, 20, 25, 20, 25, 20, 30, 25, 20, 25],
                    borderColor: '#ffc93c',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    type: 'line',
                    tension: 0.4,
                    pointRadius: 0,
                    order: 3,
                    borderDash:[6,6]
                },
                {
                    label: 'Conversion Rate',
                    data: [34, 65, 46, 68, 42, 44, 78, 52, 63, 67, 68, 67],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderWidth: 1,
                    type: 'line',
                    tension: 0.3,
                    fill: true,
                    pointRadius: 0,
                    order: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    beginAtZero: true,
                    max: 125,
                    ticks: { stepSize: 25 }
                }
            }
        }
    });

}); 

//Customer Engamement Overview
document.addEventListener('DOMContentLoaded', function() {
  const engagementCtx = document.getElementById('engagementChart');
  const engagementChart = new Chart(engagementCtx, {
    type: 'bubble',
    data: {
      datasets: [
        {
          label: 'Website Visitors',
          data: [
            {x: 120, y: 45, r: 15},
            {x: 200, y: 35, r: 20},
            {x: 350, y: 50, r: 25},
            {x: 450, y: 40, r: 18},
            {x: 600, y: 55, r: 22},
            {x: 720, y: 48, r: 20}
          ],
          backgroundColor: 'rgba(33, 150, 243, 0.6)',
          borderColor: '#2196F3',
          borderWidth: 2
        },
        {
          label: 'App Users',
          data: [
            {x: 150, y: 25, r: 12},
            {x: 280, y: 30, r: 15},
            {x: 400, y: 20, r: 10},
            {x: 520, y: 28, r: 14},
            {x: 650, y: 32, r: 16}
          ],
          backgroundColor: 'rgba(76, 175, 80, 0.6)',
          borderColor: '#4CAF50',
          borderWidth: 2
        },
        {
          label: 'Social Media',
          data: [
            {x: 50, y: 15, r: 8},
            {x: 180, y: 12, r: 6},
            {x: 300, y: 18, r: 9},
            {x: 480, y: 10, r: 7},
            {x: 600, y: 14, r: 8},
            {x: 700, y: 16, r: 9}
          ],
          backgroundColor: 'rgba(255, 183, 3, 0.6)',
          borderColor: '#FFB703',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { usePointStyle: true, padding: 12, font: { size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': X=' + context.raw.x + ', Y=' + context.raw.y;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 742,
          grid: { color: 'rgba(0,0,0,0.05)', drawBorder: false },
          ticks: { font: { size: 10 } }
        },
        y: {
          beginAtZero: true,
          max: 70,
          grid: { color: 'rgba(0,0,0,0.05)', drawBorder: false },
          ticks: { font: { size: 10 } }
        }
      }
    }
  });
  
});


  // -----------------------------
  // Goal Achievement Metrics
  // -----------------------------
  
   function drawConcentricProgressRings(canvasId, goals) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const lineWidth = 12;

    const radii = [80, 60, 40]; // outer to inner

    // Tooltip setup
    let tooltip = document.createElement('div');
    tooltip.style.position = 'absolute';
    tooltip.style.padding = '6px 10px';
    tooltip.style.borderRadius = '6px';
    tooltip.style.color = '#fff';
    tooltip.style.fontSize = '13px';
    tooltip.style.fontWeight = '500';
    tooltip.style.display = 'none';
    tooltip.style.pointerEvents = 'none';
    tooltip.style.boxShadow = '0 2px 6px rgba(0,0,0,0.2)';
    document.body.appendChild(tooltip);

    canvas.addEventListener('mousemove', function(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left - centerX;
        const y = e.clientY - rect.top - centerY;
        const distance = Math.sqrt(x*x + y*y);

        let hovered = null;
        radii.forEach((r, i) => {
            if(distance >= r - lineWidth && distance <= r + lineWidth) {
                hovered = i;
            }
        });

        if(hovered !== null) {
            const goal = goals[hovered];
            tooltip.innerHTML = `<strong>${goal.name}</strong>: ${goal.percentage}%`;
            tooltip.style.background = goal.color;
            tooltip.style.left = e.pageX + 12 + 'px';
            tooltip.style.top = e.pageY - 20 + 'px';
            tooltip.style.display = 'block';
        } else {
            tooltip.style.display = 'none';
        }
    });

    canvas.addEventListener('mouseleave', function() {
        tooltip.style.display = 'none';
    });

    // Animation
    let start = null;
    const duration = 1200; // ms

    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw each ring
        goals.forEach((goal, index) => {
            const radius = radii[index];

            // Background circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
            ctx.strokeStyle = '#e9ecef';
            ctx.lineWidth = lineWidth;
            ctx.stroke();

            // Progress circle
            const endAngle = -Math.PI / 2 + (2 * Math.PI * goal.percentage / 100) * progress;
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, -Math.PI / 2, endAngle);
            ctx.strokeStyle = goal.color;
            ctx.lineWidth = lineWidth;
            ctx.lineCap = 'round';
            ctx.stroke();
        });

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

// Initialize canvas
const canvas = document.getElementById('concentricCanvas');
canvas.width = 200;
canvas.height = 200;

// Goal data
const goals = [
    { name: 'Sales Target', percentage: 82, color: '#FF69B4' },
    { name: 'Marketing Reach', percentage: 66, color: '#17a2b8' },
    { name: 'Product Launch', percentage: 74, color: '#007bff' }
];

// Draw with animation
drawConcentricProgressRings('concentricCanvas', goals);



  // ------------------------------------
  // US Map - Regional Sales Distribution
  // ------------------------------------
 // 
const mapContainer = document.getElementById('usMap');
const width = mapContainer.offsetWidth || 400;
const height = 300;

const svg = d3.select('#usMap')
  .append('svg')
  .attr('width', width)
  .attr('height', height)
  .attr('viewBox', `0 0 ${width} ${height}`);

const projection = d3.geoAlbersUsa()
  .scale(1000)
  .translate([width / 2, height / 2]);

const path = d3.geoPath().projection(projection);

// Data
const stateData = {
  'New York': { value: 890, color: '#007bff' },
  'Texas': { value: 320, color: '#f0a500' },
  'California': { value: 650, color: '#28a745' },
  'Florida': { value: 470, color: '#17a2b8' }
};

// Load map
d3.json('https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json')
  .then(us => {
    const states = topojson.feature(us, us.objects.states);

    svg.append('g')
      .selectAll('path')
      .data(states.features)
      .enter()
      .append('path')
      .attr('d', path)
      .attr('fill', d => {
        const s = stateData[d.properties.name];
        return s ? s.color : '#3b82f6';
      })
      .on('mouseover', function (event, d) {
        d3.select(this).style('opacity', 0.7);

        const s = stateData[d.properties.name];
        if (!s) return;

        const tooltip = d3.select('body')
          .append('div')
          .attr('class', 'map-tooltip')
          .html(`${d.properties.name}: ${s.value}`);

        tooltip.style('left', (event.pageX + 10) + 'px')
          .style('top', (event.pageY - 20) + 'px');
      })
      .on('mouseleave', function () {
        d3.select(this).style('opacity', 1);
        d3.selectAll('.map-tooltip').remove();
      })
      .on('click', function (event, d) {
        const s = stateData[d.properties.name];
        if (s) alert(`${d.properties.name}: ${s.value} sales`);
      });
  });

// Zoom buttons (placeholder)
document.getElementById('zoomIn').onclick = () => alert('Zoom In');
document.getElementById('zoomOut').onclick = () => alert('Zoom Out');

//Page Analytics Overview

// DATA
const analyticsData = [
  { path: "/dashboard", ref: "Direct", views: 3980, time: "02m:12s", bounce: "19.5%", conv: "4.3%" },
  { path: "/pricing", ref: "Google", views: 1742, time: "01m:49s", bounce: "22.1%", conv: "6.7%" },
  { path: "/features", ref: "LinkedIn", views: 2310, time: "02m:05s", bounce: "17.8%", conv: "5.4%" },
  { path: "/blog/how-to-boost-sales", ref: "Twitter", views: 1128, time: "03m:14s", bounce: "14.9%", conv: "2.2%" },
  { path: "/docs/get-started", ref: "Reddit", views: 2540, time: "04m:01s", bounce: "11.2%", conv: "7.9%" }
];

const tbody = document.getElementById("analyticsBody");

function loadAnalytics() {
  tbody.innerHTML = "";
  analyticsData.forEach(row => {
    tbody.innerHTML += `
      <tr>
        <td>/ ${row.path}</td>
        <td>${row.ref}</td>
        <td><i class="fa-solid fa-eye icon-eye"></i> ${row.views}</td>
        <td><i class="fa-solid fa-clock icon-clock"></i> ${row.time}</td>
        <td>${row.bounce}</td>
        <td>${row.conv}</td>
        <td>
          <div class="action-btns">
            <div class="action-btn"><i class="fa-solid fa-eye"></i></div>
            <div class="action-btn"><i class="fa-solid fa-trash"></i></div>
          </div>
        </td>
      </tr>
    `;
  });
}

loadAnalytics();

// Entries Dropdown
document.querySelector(".entries-box").addEventListener("click", () => {
  document.querySelector(".entries-dropdown").style.display =
    document.querySelector(".entries-dropdown").style.display === "block"
      ? "none"
      : "block";
});

document.querySelectorAll(".entries-dropdown li").forEach(li => {
  li.addEventListener("click", () => {
    document.getElementById("entriesValue").innerText = li.dataset.val;
    document.querySelector(".entries-dropdown").style.display = "none";
  });
});



//------------animation on result ratio--------
//=============================================
function animateFormattedNumber(element, finalText, duration = 1200) {
  if (!element) return;

  const raw = String(finalText).trim();

  // detect flags
  const hasPercent = raw.includes('%');
  const hasDollar = raw.includes('$');
  const unitMatch = raw.match(/([kKmM])/); // k or m
  const unit = unitMatch ? unitMatch[1].toLowerCase() : null;

  // extract numeric string (e.g. "687.30" from "687.30k")
  const numericStr = raw.replace(/[^0-9.]/g, '') || '0';
  const numericVal = parseFloat(numericStr);

  // determine multiplier to get base numeric target
  let multiplier = 1;
  if (unit === 'k') multiplier = 1000;
  if (unit === 'm') multiplier = 1_000_000;

  const targetBase = numericVal * multiplier; 
  let startTime = null;

  // formatting during animation
  function formatCurrent(currentBase) {
    if (hasPercent) return currentBase.toFixed(2) + '%';

    if (hasDollar && unit === 'm')
      return '$' + (currentBase / 1_000_000).toFixed(2) + 'M';

    if (hasDollar && unit === 'k')
      return '$' + (currentBase / 1000).toFixed(2) + 'k';

    if (unit === 'k')
      return (currentBase / 1000).toFixed(2) + 'k';

    if (unit === 'm')
      return (currentBase / 1_000_000).toFixed(2) + 'M';

    if (hasDollar)
      return '$' + (currentBase.toLocaleString());

    // normal number
    return currentBase % 1 === 0
      ? currentBase.toLocaleString()
      : currentBase.toFixed(2);
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const currentBase = targetBase * progress;

    element.textContent = formatCurrent(currentBase);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = finalText; // exact final formatting
    }
  }

  requestAnimationFrame(step);
}

// === Usage for the 4 cards ===
document.addEventListener("DOMContentLoaded", () => {
  animateFormattedNumber(
    document.querySelector(".card:nth-child(1) .number"),
    "687.30k"
  );

  animateFormattedNumber(
    document.querySelector(".card:nth-child(2) .number"),
    "$2.50M"
  );

  animateFormattedNumber(
    document.querySelector(".card:nth-child(3) .number"),
    "54.60k"
  );

  animateFormattedNumber(
    document.querySelector(".card:nth-child(4) .number"),
    "4.87%"
  );
});

// ============================================
// MOBILE SIDEBAR TOGGLE - ADDED AT END
// ============================================

(function() {
    'use strict';
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileSidebar);
    } else {
        initMobileSidebar();
    }
    
    function initMobileSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const sidebarToggle = document.querySelector('.sidebar-toggle');
        const sidebarClose = document.querySelector('.sidebar-close');
        const sidebarBackdrop = document.querySelector('.sidebar-backdrop');
        
        if (!sidebar || !sidebarToggle) return;
        
        // Check if mobile view
        function isMobile() {
            return window.innerWidth <= 768;
        }
        
        // Ensure sidebar is hidden on mobile on page load
        if (isMobile()) {
            sidebar.classList.remove('mobile-open');
            if (sidebarBackdrop) {
                sidebarBackdrop.classList.remove('active');
            }
        }
        
        // Open sidebar on mobile
        function openSidebarMobile() {
            if (isMobile()) {
                sidebar.classList.add('mobile-open');
                if (sidebarBackdrop) {
                    sidebarBackdrop.classList.add('active');
                }
                document.body.style.overflow = 'hidden';
            }
        }
        
        // Close sidebar on mobile
        function closeSidebarMobile() {
            sidebar.classList.remove('mobile-open');
            if (sidebarBackdrop) {
                sidebarBackdrop.classList.remove('active');
            }
            document.body.style.overflow = '';
        }
        
        // Handle sidebar toggle for mobile
        sidebarToggle.addEventListener('click', function(e) {
            if (isMobile()) {
                e.preventDefault();
                e.stopPropagation();
                // Toggle sidebar open/close
                if (sidebar.classList.contains('mobile-open')) {
                    closeSidebarMobile();
                } else {
                    openSidebarMobile();
                }
            }
            // On desktop, original handler will work (collapse/expand)
        });
        
        // Close button inside sidebar
        if (sidebarClose) {
            sidebarClose.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeSidebarMobile();
            });
        }
        
        // Close sidebar when backdrop is clicked
        if (sidebarBackdrop) {
            sidebarBackdrop.addEventListener('click', function() {
                closeSidebarMobile();
            });
        }
        
        // Close sidebar on window resize if switching to desktop
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (!isMobile()) {
                    closeSidebarMobile();
                }
            }, 100);
        });
    }
})();