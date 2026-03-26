document.addEventListener('DOMContentLoaded', () => {
    const headings = document.querySelectorAll('.selectable-heading');
    console.log("Current selections in localStorage:");
    console.log("frogName:", localStorage.getItem("frogName"));
    console.log("frogImage:", localStorage.getItem("frogImage"));
    console.log("environmentName:", localStorage.getItem("environmentName"));
    console.log("environmentImage:", localStorage.getItem("environmentImage"));
    console.log("clothingName:", localStorage.getItem("clothingName"));
    console.log("clothingImage:", localStorage.getItem("clothingImage"));

    headings.forEach(h3 => {
        h3.addEventListener('click', () => {
            const category = h3.dataset.category;
            const name = h3.textContent;

            const img = h3.previousElementSibling;
            const image = img ? img.dataset.id : null;

            if (!category || !image) {
                console.error('Missing data-category or data-id');
                return;
            }

            document.querySelectorAll(`.selectable-heading[data-category="${category}"]`)
                .forEach(el => el.classList.remove('selected'));

            h3.classList.add('selected');

            localStorage.setItem(`${category}Name`, name);
            localStorage.setItem(`${category}Image`, image);

            console.log(`Saved selection: ${category} = ${name}, ${image}`);
        });
    });

    const nextButton = document.getElementById('nextButton');
    if (!nextButton) return;

    nextButton.addEventListener('click', () => {
        const page = window.location.pathname.split('/').pop();

        const steps = {
            'index.html': {
                requiredKeys: ['frogName', 'frogImage'],
                nextPage: 'pages/environment.html',
                alert: 'Please select a frog.'
            },
            'environment.html': {
                requiredKeys: ['environmentName', 'environmentImage'],
                nextPage: 'studio.html',
                alert: 'Please select an environment.'
            },
            'studio.html': {
                requiredKeys: ['clothingName', 'clothingImage'],
                nextPage: 'result.html',
                alert: 'Please select an outfit.'
            }
        };

        const step = steps[page];

        if (!step) {
            alert('Unknown page.');
            return;
        }

        const allSelected = step.requiredKeys.every(key => {
            const val = localStorage.getItem(key);
            return val !== null && val !== '';
        });

        if (!allSelected) {
            alert(step.alert);
        } else {
            window.location.href = step.nextPage;
        }
    });
});
