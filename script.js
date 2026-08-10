// LIGHTBOX
function openLightbox(imageSrc) {
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImg');
    img.src = imageSrc;
    modal.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightboxModal').classList.remove('active');
}

// CV MODAL LOGIC
function openCVModal() {
    const cvModal = document.getElementById('cvModal');
    cvModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderSkills();
}

function closeCVModal() {
    const cvModal = document.getElementById('cvModal');
    cvModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// DIRECT DIRECT PDF DOWNLOAD FUNCTION USING HTML2PDF
function downloadDirectPDF() {
    openCVModal();
    renderSkills();

    const element = document.getElementById('resume');
    const opt = {
        margin:       [5, 5, 5, 5],
        filename:     'Niamat_Ullah_Agha_CV.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Generate and save PDF
    html2pdf().set(opt).from(element).save();
}

// RENDER SKILLS PROGRESS BARS
const skills = [
    { name: 'ChatGPT', pct: 95 },
    { name: 'OpenAI API', pct: 92 },
    { name: 'Claude AI', pct: 88 },
    { name: 'Gemini AI', pct: 85 },
    { name: 'Python', pct: 90 },
    { name: 'HTML / CSS', pct: 85 },
    { name: 'JavaScript', pct: 82 },
    { name: 'Node.js', pct: 78 },
    { name: 'REST APIs', pct: 88 },
    { name: 'Automation', pct: 94 },
    { name: 'n8n', pct: 90 },
    { name: 'Make.com', pct: 86 },
    { name: 'Zapier', pct: 80 },
    { name: 'Prompt Engineering', pct: 96 },
    { name: 'AI Agents', pct: 91 },
    { name: 'ML Basics', pct: 74 },
    { name: 'Git / GitHub', pct: 85 },
    { name: 'SEO', pct: 70 },
    { name: 'Responsive Design', pct: 78 },
];

let skillsRendered = false;
function renderSkills() {
    if (skillsRendered) return;
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    let html = '';
    skills.forEach(s => {
        html += `
        <div class="skill-item">
            <div class="skill-label">
                <span>${s.name}</span>
                <span>${s.pct}%</span>
            </div>
            <div class="progress-track">
                <div class="progress-fill" style="width: ${s.pct}%;"></div>
            </div>
        </div>
        `;
    });
    container.innerHTML = html;
    skillsRendered = true;
}
