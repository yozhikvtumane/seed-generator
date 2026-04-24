    function generateSeeds() {
        const seeds = [];
        const fixedPart = "30544";
        
        for (let i = 1; i <= 4; i++) {
            // Generates a random number between 1 and 65536
            let dynamic = Math.floor(Math.random() * 65536) + 1;
            // Pads the number with leading zeros to ensure it is always 5 digits
            let dynamicPadded = dynamic.toString().padStart(5, '0');
            // seeds.push(`${i}${fixedPart}${dynamicPadded}`);
            seeds.push(`${i}${fixedPart}${dynamicPadded}-89`);
        }
        
        document.getElementById('seedOutput').innerText = seeds.join(';');
    }
