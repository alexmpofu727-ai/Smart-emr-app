// =======================
// TRIAGE LOGIC (Reusable)
// =======================

function getTriage(symptoms) {

    symptoms = symptoms.toLowerCase();

    let urgency = "LOW";
    let recommendation = "Routine consultation";

    if (symptoms.includes("chest pain") || symptoms.includes("shortness of breath")) {
        urgency = "HIGH";
        recommendation = "Immediate medical review";
    }
    else if (symptoms.includes("fever") || symptoms.includes("vomiting")) {
        urgency = "MEDIUM";
        recommendation = "Doctor consultation recommended";
    }

    return { urgency, recommendation };
}



// =======================
// ANALYZE (ON SCREEN)
// =======================

function analyzeSymptoms() {

    let symptoms = document.getElementById("symptoms").value;

    let triage = getTriage(symptoms);

    let output = `
    <h3>Analysis Result</h3>
    <p><b>Symptoms detected:</b> ${symptoms}</p>
    <p><b>Urgency Level:</b> ${triage.urgency}</p>
    <p><b>Recommended Action:</b> ${triage.recommendation}</p>
    `;

    document.getElementById("result").innerHTML = output;
}



// =======================
// PDF GENERATION FUNCTION
// =======================

async function generatePDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let name = document.getElementById("fullname").value;
    let age = document.getElementById("age").value;
    let dob = document.getElementById("dob").value;
    let disease = document.getElementById("disease").value;
    let symptoms = document.getElementById("symptoms").value;

    let triage = getTriage(symptoms);

    let today = new Date().toLocaleDateString();
    let consultationID = "EMR-" + Math.floor(Math.random() * 100000);

    let img = new Image();
    img.src = "images/logo.png";

    img.onload = function() {

        doc.addImage(img, "PNG", 60, 10, 90, 30);

        doc.setFontSize(18);
        doc.text("Electronic Medical Record", 45, 55);

        doc.setFontSize(12);

        doc.text("Consultation ID: " + consultationID, 20, 70);
        doc.text("Date: " + today, 20, 80);

        doc.text("Patient Name: " + name, 20, 95);
        doc.text("Age: " + age, 20, 105);
        doc.text("Date of Birth: " + dob, 20, 115);
        doc.text("Chronic Diseases: " + disease, 20, 125);

        doc.text("Symptoms:", 20, 145);
        doc.text(symptoms, 20, 155);

        doc.text("Clinical Assessment:", 20, 175);
        doc.text("Urgency Level: " + triage.urgency, 20, 185);
        doc.text("Recommendation: " + triage.recommendation, 20, 195);

        doc.text("Doctor Signature: ___________________________", 20, 215);

        doc.save("EMR_Record.pdf");
    };
}
// =======================
// VOICE INPUT FUNCTION
// =======================

function startVoiceInput() {

    if (!('webkitSpeechRecognition' in window)) {
        alert("Speech recognition not supported in this browser. Please use Google Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onstart = function() {
        console.log("Voice recognition started...");
    };

    recognition.onresult = function(event) {
        let transcript = event.results[0][0].transcript;
        document.getElementById("symptoms").value = transcript;
    };

    recognition.onerror = function(event) {
        console.error("Speech recognition error:", event.error);
    };

    recognition.onend = function() {
        console.log("Voice recognition ended.");
    };
}