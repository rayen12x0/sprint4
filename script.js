document.addEventListener('DOMContentLoaded', () => {

    const themeToggle = document.getElementById('theme-toggle');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const sidebarNav = document.querySelector('.sidebar-nav');
    const contentSections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const quizForm = document.getElementById('nutrition-quiz');

    // --- 1. THEME SWITCHER ---
    const setInitialTheme = () => {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark' || (savedTheme === null && prefersDark)) {
            document.documentElement.style.setProperty('--bg-main', 'var(--bg-main-dark)');
            document.documentElement.style.setProperty('--bg-sidebar', 'var(--bg-sidebar-dark)');
            document.documentElement.style.setProperty('--bg-content', 'var(--bg-content-dark)');
            document.documentElement.style.setProperty('--text-primary', 'var(--text-primary-dark)');
            document.documentElement.style.setProperty('--text-secondary', 'var(--text-secondary-dark)');
            document.documentElement.style.setProperty('--text-accent', 'var(--text-accent-dark)');
            document.documentElement.style.setProperty('--border-color', 'var(--border-dark)');
            document.documentElement.style.setProperty('--shadow', 'var(--shadow-dark)');
            themeToggle.checked = true;
        } else {
            document.documentElement.style.setProperty('--bg-main', 'var(--bg-main-light)');
            document.documentElement.style.setProperty('--bg-sidebar', 'var(--bg-sidebar-light)');
            document.documentElement.style.setProperty('--bg-content', 'var(--bg-content-light)');
            document.documentElement.style.setProperty('--text-primary', 'var(--text-primary-light)');
            document.documentElement.style.setProperty('--text-secondary', 'var(--text-secondary-light)');
            document.documentElement.style.setProperty('--text-accent', 'var(--text-accent-light)');
            document.documentElement.style.setProperty('--border-color', 'var(--border-light)');
            document.documentElement.style.setProperty('--shadow', 'var(--shadow-light)');
            themeToggle.checked = false;
        }
    };

    const toggleTheme = () => {
        if (themeToggle.checked) {
            // Switch to Dark Mode
            localStorage.setItem('theme', 'dark');
            document.documentElement.style.setProperty('--bg-main', 'var(--bg-main-dark)');
            document.documentElement.style.setProperty('--bg-sidebar', 'var(--bg-sidebar-dark)');
            document.documentElement.style.setProperty('--bg-content', 'var(--bg-content-dark)');
            document.documentElement.style.setProperty('--text-primary', 'var(--text-primary-dark)');
            document.documentElement.style.setProperty('--text-secondary', 'var(--text-secondary-dark)');
            document.documentElement.style.setProperty('--text-accent', 'var(--text-accent-dark)');
            document.documentElement.style.setProperty('--border-color', 'var(--border-dark)');
            document.documentElement.style.setProperty('--shadow', 'var(--shadow-dark)');
        } else {
            // Switch to Light Mode
            localStorage.setItem('theme', 'light');
            document.documentElement.style.setProperty('--bg-main', 'var(--bg-main-light)');
            document.documentElement.style.setProperty('--bg-sidebar', 'var(--bg-sidebar-light)');
            document.documentElement.style.setProperty('--bg-content', 'var(--bg-content-light)');
            document.documentElement.style.setProperty('--text-primary', 'var(--text-primary-light)');
            document.documentElement.style.setProperty('--text-secondary', 'var(--text-secondary-light)');
            document.documentElement.style.setProperty('--text-accent', 'var(--text-accent-light)');
            document.documentElement.style.setProperty('--border-color', 'var(--border-light)');
            document.documentElement.style.setProperty('--shadow', 'var(--shadow-light)');
        }
    };

    setInitialTheme();
    themeToggle.addEventListener('change', toggleTheme);


    // --- 2. SCROLL-TO-TOP BUTTON ---
    const handleScroll = () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    window.addEventListener('scroll', handleScroll);
    scrollToTopBtn.addEventListener('click', scrollToTop);


    // --- 3. INTERSECTION OBSERVER for animations and active nav link ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    contentSections.forEach(section => {
        sectionObserver.observe(section);
    });

    const navObserverOptions = {
        root: null,
        rootMargin: '-40% 0px -60% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    document.querySelectorAll('section[id]').forEach(section => {
        navObserver.observe(section);
    });


    // --- 4. QUIZ FUNCTIONALITY ---
    const quizAnswers = {
        q1: 'c',
        q2: 'b',
        q3: 'b'
    };

    const handleQuizSubmit = (e) => {
        e.preventDefault();
        const resultsContainer = document.getElementById('quiz-results');
        let score = 0;
        const totalQuestions = Object.keys(quizAnswers).length;
        let resultsHTML = '<h4>Your Results:</h4>';

        for (const [question, correctAnswer] of Object.entries(quizAnswers)) {
            const userAnswer = quizForm.elements[question].value;
            if (userAnswer === correctAnswer) {
                score++;
                resultsHTML += `<p><strong>Question ${question.slice(1)}:</strong> Correct!</p>`;
            } else {
                resultsHTML += `<p><strong>Question ${question.slice(1)}:</strong> Incorrect. The correct answer was '${correctAnswer}'.</p>`;
            }
        }

        resultsHTML += `<p><strong>Your final score is ${score} out of ${totalQuestions}.</strong></p>`;
        resultsContainer.innerHTML = resultsHTML;
    };

    quizForm.addEventListener('submit', handleQuizSubmit);

    // --- 5. CHART.JS FUNCTIONALITY ---
    const studentCount = document.getElementById('studentCount');
    let charts = {};
    const chartCanvases = {
        topics: 'chartTopics', activity: 'chartActivity', confidence: 'chartConfidence',
        labels: 'chartLabels', meals: 'chartMeals', nutrients: 'chartNutrients'
    };

    function renderChart(canvasId, chartConfig) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) { return; }
        if (charts[canvasId]) charts[canvasId].destroy();
        const ctx = canvas.getContext('2d');
        charts[canvasId] = new Chart(ctx, chartConfig);
    }

    function buildAllCharts(data) {
        const chartColors = {
            blue: 'rgba(77, 150, 255, 0.8)',
            green: 'rgba(47, 133, 90, 0.8)',
            purple: 'rgba(107, 70, 193, 0.8)',
            multi: ['#2b6cb0', '#6b46c1', '#2f855a', '#f6e05e', '#c53030', '#4299e1']
        };

        Chart.defaults.color = document.documentElement.style.getPropertyValue('--text-secondary');
        Chart.defaults.font.family = "'Source Sans Pro', sans-serif";

        const topicData = Object.entries(data.Q13_TopicsOfInterest).sort((a, b) => a[1] - b[1]);
        renderChart(chartCanvases.topics, { type: 'bar', data: { labels: topicData.map(item => item[0]), datasets: [{ data: topicData.map(item => item[1]), backgroundColor: chartColors.blue }] }, options: { indexAxis: 'y', responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
        
        renderChart(chartCanvases.activity, { type: 'bar', data: { labels: Object.keys(data.Q3_ActivityLevel), datasets: [{ data: Object.values(data.Q3_ActivityLevel), backgroundColor: chartColors.green }] }, options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
        
        renderChart(chartCanvases.confidence, { type: 'doughnut', data: { labels: Object.keys(data.Q8_Confidence), datasets: [{ data: Object.values(data.Q8_Confidence), backgroundColor: chartColors.multi }] }, options: { responsive: true, plugins: { legend: { position: 'top', labels: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
        
        renderChart(chartCanvases.labels, { type: 'pie', data: { labels: Object.keys(data.Q7_CheckLabels), datasets: [{ data: Object.values(data.Q7_CheckLabels), backgroundColor: chartColors.multi.slice(0,5) }] }, options: { responsive: true, plugins: { legend: { position: 'top', labels: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
        
        renderChart(chartCanvases.meals, { type: 'bar', data: { labels: Object.keys(data.Q4), datasets: [{ data: Object.values(data.Q4), backgroundColor: chartColors.purple }] }, options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
        
        const nutrientData = Object.entries(data.Q9_NutrientsLacking).sort((a,b) => b[1] - a[1]);
        renderChart(chartCanvases.nutrients, { type: 'doughnut', data: { labels: nutrientData.map(item => item[0]), datasets: [{ data: nutrientData.map(item => item[1]), backgroundColor: chartColors.multi }] }, options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: document.documentElement.style.getPropertyValue('--text-primary') } } } } });
    }
    
    const initialJsonData = `
    {"Q2_LivingSituation":{"Dormitory":15,"Shared apartment":22,"Alone":5,"With family":8,"Other":0},"Q3_ActivityLevel":{"Sedentary":8,"Lightly active":18,"Moderately active":19,"Very active":4,"Athlete":1},"Q4":{"1 meal":4,"2 meals":18,"3 meals":26,"4 or more meals":2},"Q5":{"None":5,"1-2 servings":25,"3-4 servings":16,"5+ servings":4},"Q6_Consumption":{"Fast food (per week)":{"0 times":8,"1-2 times":29,"3-4 times":11,"5+ times":2},"Sugary drinks (per week)":{"0 times":12,"1-2 times":25,"3-4 times":10,"5+ times":3},"Processed snacks (per week)":{"0 times":5,"1-2 times":18,"3-4 times":22,"5+ times":5}},"Q7_CheckLabels":{"Always":2,"Often":8,"Sometimes":24,"Rarely":11,"Never":5},"Q8_Confidence":{"Not confident":10,"Somewhat confident":28,"Good understanding":11,"Excellent understanding":1},"Q9_NutrientsLacking":{"Protein":18,"Fiber":25,"Vitamins":38,"Minerals":32,"Healthy fats":15},"Q13_TopicsOfInterest":{"Eating for focus":35,"Budget-friendly meal prep":42,"Nutrition for fitness":22,"Weight management":18,"Stress and emotional eating":29,"Quick dorm cooking skills":31},"Q15_PersonalizedAdvice":{"Energy":41,"Focus":36,"Weight":19,"Skin":15,"Mood":28,"Budget":44,"Time":39}}
    `;
    const data = JSON.parse(initialJsonData.trim());
    if (studentCount) {
        studentCount.textContent = Object.values(data.Q4).reduce((a, b) => a + b, 0);
    }
    buildAllCharts(data);

});
