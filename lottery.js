document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const numbersContainer = document.getElementById('numbers-container');

    generateBtn.addEventListener('click', generateNumbers);

    function generateNumbers() {
        // Disable button during animation
        generateBtn.disabled = true;
        const originalText = generateBtn.querySelector('span').textContent;
        generateBtn.querySelector('span').textContent = 'Generating...';

        // Clear existing numbers
        numbersContainer.innerHTML = '';

        // Generate 6 unique random numbers between 1 and 64
        const numbers = new Set();
        while (numbers.size < 6) {
            const num = Math.floor(Math.random() * 64) + 1;
            numbers.add(num);
        }

        // Convert to array and sort
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        // Display numbers with delay
        sortedNumbers.forEach((num, index) => {
            setTimeout(() => {
                const ball = document.createElement('div');
                ball.className = 'ball';
                ball.textContent = num;
                numbersContainer.appendChild(ball);

                // Play sound effect if desired (omitted for simplicity)

                // Re-enable button after last ball
                if (index === sortedNumbers.length - 1) {
                    setTimeout(() => {
                        generateBtn.disabled = false;
                        generateBtn.querySelector('span').textContent = originalText;
                    }, 300);
                }
            }, index * 150); // Faster stagger for snappier feel
        });
    }
});
