document.addEventListener('DOMContentLoaded', () => {
    const btnMaria = document.getElementById('btn-maria');
    const panel1 = document.getElementById('panel1');
    const panel2 = document.getElementById('panel2');
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const instruction = document.querySelector('.instruction-text');

    // Handle transition from Panel 1 to Panel 2
    btnMaria.addEventListener('click', () => {
        // Fade out panel 1
        panel1.classList.remove('active');
        panel1.classList.add('hidden');
        
        // Wait for fade out, then fade in panel 2
        setTimeout(() => {
            panel2.classList.remove('hidden');
            panel2.classList.add('active');
        }, 800);
    });

    // Handle envelope opening
    envelopeWrapper.addEventListener('click', () => {
        const isOpen = envelope.classList.contains('open');
        
        if (!isOpen) {
            envelope.classList.add('open');
            instruction.style.opacity = '0';
        } else {
            envelope.classList.remove('open');
            instruction.style.opacity = '1';
        }
    });
});
