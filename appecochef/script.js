const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const snap = document.getElementById('snap');
const output = document.getElementById('receta-box');
const API_KEY = 'AQ.Ab8RN6I0ZOvFVmAaT6iejQbBLuZMTNt2iUe3DG8Y_Fj68VtzzA'; 

// Previsualizar imagen subida
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
        preview.src = event.target.result;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
});

snap.addEventListener('click', async () => {
    const base64Image = preview.src.split(',')[1];
    if (!base64Image) { alert("Por favor, sube una foto primero"); return; }

    output.innerHTML = "✨ <em>Analizando ingrediente con IA...</em>";
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: "Actúa como un chef ecológico. Identifica el alimento en la imagen. Si es un residuo (cáscara, tallo), da una receta creativa. Si es alimento, da un consejo de conservación. Obligatorio: añade un aviso de higiene al inicio." },
                        { inline_data: { mime_type: "image/jpeg", data: base64Image } }
                    ]
                }]
            })
        });
        const data = await response.json();
        // Diseño más llamativo para el resultado
        output.innerHTML = `<div style="background:#e8f5e9; padding:15px; border-radius:10px; border-left: 5px solid #4CAF50;">
                            ${data.candidates[0].content.parts[0].text}</div>`;
    } catch (err) {
        output.innerText = "Error: Verifica tu conexión y tu API Key.";
    }
});