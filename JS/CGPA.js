function calculateCGPA() {
    let totalCreditPoints = 0;
    let totalCreditHours = 0;
    const subjects = [
        { gp: 'gp1', ch: 'ch1' },
        { gp: 'gp2', ch: 'ch2' },
        { gp: 'gp3', ch: 'ch3' },
        { gp: 'gp4', ch: 'ch4' },
        { gp: 'gp5', ch: 'ch5' },
        { gp: 'gp6', ch: 'ch6' }
    ];

    subjects.forEach(subject => {
        const gradePoints = document.getElementById(subject.gp).value;
        const creditHours = document.getElementById(subject.ch).value;

        totalCreditPoints += (gradePoints * creditHours) || 0; 
        totalCreditHours += Number(creditHours) || 0;        
    });

    let cgpa = totalCreditPoints / totalCreditHours;
    document.getElementById('cgpa-output').innerText = totalCreditHours > 0 ? `${cgpa.toFixed(2)}` : 'Invalid input';
}
