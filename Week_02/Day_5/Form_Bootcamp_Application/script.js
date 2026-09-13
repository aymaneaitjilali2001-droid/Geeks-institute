   const form = document.getElementById('applicationForm');
        const progressBar = document.getElementById('progressBar');
        const progressLabel = document.getElementById('progressLabel');
        const experienceInput = document.getElementById('experience');
        const experienceCards = document.querySelectorAll('.experience-card');
        const skillsWrap = document.getElementById('skillsWrap');
        const skillsInput = document.getElementById('skillsInput');
        const motivation = document.getElementById('motivation');
        const motivationCount = document.getElementById('motivationCount');
        const successView = document.getElementById('successView');
        const resetButton = document.getElementById('resetButton');

        let skills = [];

        
        experienceCards.forEach(card => {
            card.addEventListener('click', () => {
                experienceCards.forEach(c => {
                    c.classList.remove('border-[#17221f]', 'bg-[#faf9f5]');
                    c.classList.add('border-gray-200');
                });
                card.classList.remove('border-gray-200');
                card.classList.add('border-[#17221f]', 'bg-[#faf9f5]');
                experienceInput.value = card.dataset.value;
                updateProgress();
            });
        });

        
        function renderSkills() {
            skillsWrap.querySelectorAll('.skill-chip').forEach(chip => chip.remove());

            skills.forEach((skill, index) => {
                const chip = document.createElement('span');
                chip.className = 'skill-chip flex items-center gap-1 bg-[#eceae0] ' +
                    'rounded-full px-2 py-0.5 text-[7px] cursor-pointer';
                chip.title = 'Click to remove';
                chip.textContent = skill;

                chip.addEventListener('click', () => {
                    skills.splice(index, 1);
                    renderSkills();
                    updateProgress();
                });

                skillsWrap.insertBefore(chip, skillsInput);
            });
        }

        function addSkillFromInput() {
            const value = skillsInput.value.trim().replace(/,+$/, '');
            if (value && !skills.includes(value)) {
                skills.push(value);
                renderSkills();
                updateProgress();
            }
            skillsInput.value = '';
        }

        skillsInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                addSkillFromInput();
            } else if (e.key === 'Backspace' && skillsInput.value === '' && skills.length) {
                skills.pop();
                renderSkills();
                updateProgress();
            }
        });

        skillsWrap.addEventListener('click', (e) => {
            if (e.target === skillsWrap) skillsInput.focus();
        });

        
        motivation.addEventListener('input', () => {
            motivationCount.textContent = `${motivation.value.length} / 400`;
            updateProgress();
        });

        
        const requiredFields = ['fullName', 'email', 'phone', 'city', 'track'];

        function updateProgress() {
            let total = requiredFields.length + 3; 
            let filled = 0;

            requiredFields.forEach(id => {
                if (document.getElementById(id).value.trim()) filled++;
            });

            if (experienceInput.value) filled++;
            if (motivation.value.trim().length > 0) filled++;
            if (document.getElementById('confirmCheck').checked) filled++;

            const percent = Math.round((filled / total) * 100);
            progressBar.style.width = percent + '%';
            progressLabel.textContent = percent + '%';
        }

        form.querySelectorAll('.form-field').forEach(field => {
            field.addEventListener('input', updateProgress);
            field.addEventListener('change', updateProgress);
        });

        
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('fullName').value.trim() || 'there';
            const track = document.getElementById('track').value || 'Full-Stack';
            const firstName = name.split(' ')[0];

            document.getElementById('successName').textContent = `You're in, ${firstName}!`;
            document.getElementById('successTrack').innerHTML =
                `Thanks for applying to the <strong>${track}</strong> track. ` +
                `We'll review your answers and contact you within 3 business days.`;

            form.classList.add('hidden');
            successView.classList.remove('hidden');
            successView.classList.add('flex');
        });

        
        resetButton.addEventListener('click', () => {
            form.reset();
            skills = [];
            renderSkills();
            experienceCards.forEach(c => {
                c.classList.remove('border-[#17221f]', 'bg-[#faf9f5]');
                c.classList.add('border-gray-200');
            });
            experienceInput.value = '';
            motivationCount.textContent = '0 / 400';
            updateProgress();

            successView.classList.add('hidden');
            successView.classList.remove('flex');
            form.classList.remove('hidden');
        });