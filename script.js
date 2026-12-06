
console.log("CASEFILE system is online.");
let casefileHistory = [];

// ======================================
// DASHBOARD NAVIGATION
// ======================================

function openInvestigations() {
    document.getElementById("investigation-area").scrollIntoView({ behavior: "smooth" });
}

function openEvidenceLab() {
    document.getElementById("evidence").scrollIntoView({ behavior: "smooth" });
}

function openIntelligence() {
    document.getElementById("intelligence").scrollIntoView({ behavior: "smooth" });
}

function openReports() {
    document.getElementById("reports").scrollIntoView({ behavior: "smooth" });
}


// ======================================
// COMMON CASE HIGHLIGHT FUNCTION
// ======================================

function highlightCase(sectionId, selectedCard) {
    document.querySelectorAll("#" + sectionId + " .case-card").forEach(card => {
        card.classList.remove("selected-case");
    });

    selectedCard.classList.add("selected-case");
}


// ======================================
// INVESTIGATIONS
// ======================================

function showCase(id, title, category, description, evidence, card) {
    highlightCase("investigation-area", card);

    document.getElementById("case-title").textContent = title;
    document.getElementById("case-id").textContent = "Case ID: " + id;
    document.getElementById("case-category").textContent = "Category: " + category;
    document.getElementById("case-status").textContent = "Status: Under Investigation";
    document.getElementById("case-description").textContent = description;
    document.getElementById("evidence-list").innerHTML = evidence;

    const panel = document.getElementById("case-details");
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function openCase001(card) {
    showCase(
        "CF-001",
        "SUSPICIOUS EMAIL",
        "Phishing Awareness",
        "A fictional employee receives an email claiming to be from the university IT department.",
        "<p>Evidence 01: Sender address does not match the claimed organisation.</p><p>Evidence 02: Email requests urgent account verification.</p><p>Evidence 03: Message contains an unfamiliar link.</p>",
        card
    );
}

function openCase002(card) {
    showCase(
        "CF-002",
        "UNKNOWN LOGIN ALERT",
        "Account Security",
        "A fictional user receives an alert about an unfamiliar sign-in attempt.",
        "<p>Evidence 01: Login alert received at 02:14 AM.</p><p>Evidence 02: Device listed as an unrecognised device.</p><p>Evidence 03: User does not recognise the sign-in activity.</p>",
        card
    );
}


// ======================================
// EVIDENCE LAB
// ======================================

function showEvidence(id, title, content, card) {
    highlightCase("evidence", card);

    document.getElementById("evidence-title").textContent = title;
    document.getElementById("evidence-content").innerHTML = content;

    const panel = document.getElementById("evidence-details");
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function showEvidence001(card) {
    showEvidence(
        "CF-001",
        "CASE 001 — EVIDENCE REVIEW",
        "<p>Evidence 01: Sender address does not match the claimed organisation.</p><p>Evidence 02: Message requests urgent account verification.</p><p>Evidence 03: An unfamiliar link is included.</p>",
        card
    );
}

function showEvidence002(card) {
    showEvidence(
        "CF-002",
        "CASE 002 — EVIDENCE REVIEW",
        "<p>Evidence 01: Login alert received at 02:14 AM.</p><p>Evidence 02: Device listed as unrecognised.</p><p>Evidence 03: Fictional user does not recognise the activity.</p>",
        card
    );
}


// ======================================
// INTELLIGENCE CENTRE
// ======================================

function showIntelligence(title, content, card) {
    highlightCase("intelligence", card);

    document.getElementById("intelligence-title").textContent = title;
    document.getElementById("intelligence-content").innerHTML = content;

    const panel = document.getElementById("intelligence-details");
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function showIntelligence001(card) {
    showIntelligence(
        "CASE 001 — INTELLIGENCE ANALYSIS",
        "<p>Observation: The email contains indicators commonly associated with phishing.</p><p>Assessment: The sender identity and urgent request require verification.</p><p>Analyst note: Verify through official channels.</p>",
        card
    );
}

function showIntelligence002(card) {
    showIntelligence(
        "CASE 002 — INTELLIGENCE ANALYSIS",
        "<p>Observation: The notification describes a sign-in from an unfamiliar device.</p><p>Assessment: The activity has not been recognised by the fictional user.</p><p>Analyst note: Review account security.</p>",
        card
    );
}


// ======================================
// REPORTS
// ======================================

function showReport(title, content, card) {
    highlightCase("reports", card);

    document.getElementById("report-title").textContent = title;
    document.getElementById("report-content").innerHTML = content;

    const panel = document.getElementById("report-details");
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth" });
}

function showReport001(card) {
    showReport(
        "REPORT 001 — SUSPICIOUS EMAIL",
        "<p>Case ID: CF-001</p><p>Category: Phishing Awareness</p><p>Finding: The fictional email contains multiple suspicious indicators.</p><p>Conclusion: Treat the email with caution and verify through official channels.</p>",
        card
    );
}

function showReport002(card) {
    showReport(
        "REPORT 002 — UNKNOWN LOGIN ALERT",
        "<p>Case ID: CF-002</p><p>Category: Account Security</p><p>Finding: The fictional login alert describes an unrecognised device.</p><p>Conclusion: Verify the activity and review account security.</p>",
        card
    );
}


// ======================================
// CASEFILE AI — CHAT INITIALIZATION
// ======================================

function initializeCasefileChat() {
    const section = document.getElementById("casefile-ai");
    const input = document.getElementById("ai-question");
    const responseBox = document.getElementById("ai-response");

    if (!section || !input || !responseBox) return;

    // Prevent duplicate initialization
    if (section.dataset.initialized === "true") return;

    section.dataset.initialized = "true";

    // CHAT HEADER
    const header = document.createElement("div");
    header.className = "chat-header";

    const heading = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = "CASEFILE AI";

    const subtitle = document.createElement("span");
    subtitle.textContent = "CYBER INTELLIGENCE ASSISTANT";

    heading.append(title, subtitle);

    const clearButton = document.createElement("button");
    clearButton.textContent = "CLEAR CHAT";
    clearButton.type = "button";
    clearButton.className = "clear-chat";

    header.append(heading, clearButton);
    section.insertBefore(header, input);

    // SUGGESTED QUESTIONS
    const suggestions = document.createElement("div");
    suggestions.className = "chat-suggestions";

    const prompts = [
        "What is phishing?",
        "Analyse CF-001",
        "Analyse CF-002",
        "Explain the evidence"
    ];

    prompts.forEach(prompt => {
        const button = document.createElement("button");

        button.textContent = prompt;
        button.type = "button";
        button.className = "suggestion-button";

        button.addEventListener("click", () => {
            input.value = prompt;
            askCasefileAI();
        });

        suggestions.appendChild(button);
    });

    section.insertBefore(suggestions, input);

    // CHAT MESSAGE AREA
    responseBox.className = "chat-messages";

    // Place chat history ABOVE suggestions and input
    section.insertBefore(responseBox, suggestions);

    function addMessage(role, message) {
        const bubble = document.createElement("div");
        bubble.className = "chat-message " + role;

        const label = document.createElement("span");
        label.className = "message-label";
        label.textContent = role === "user" ? "YOU" : "CASEFILE AI";

        const content = document.createElement("p");
        content.textContent = message;

        bubble.append(label, content);

        responseBox.appendChild(bubble);
        responseBox.scrollTop = responseBox.scrollHeight;

        return bubble;
    }

    // WELCOME MESSAGE
    addMessage(
        "assistant",
        "Welcome to CASEFILE AI. Ask me a cybersecurity question or select a suggested prompt."
    );

    // CLEAR CHAT
    clearButton.addEventListener("click", () => {
        casefileHistory = [];

        responseBox.replaceChildren();

        addMessage(
            "assistant",
            "Chat cleared. What would you like to investigate?"
        );
    });

    // SEND MESSAGE USING ENTER
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            askCasefileAI();
        }
    });

    // MAKE MESSAGE FUNCTION AVAILABLE
    section.addMessage = addMessage;
}


// ======================================
// SEND QUESTION TO GEMINI
// ======================================


// LOCAL DEMO ANSWERS
function getDemoAnswer(question) {
    const q = question.toLowerCase();

    // CF-001 demo: only for explicit case references
    if (
        q.includes("cf-001") ||
        q.includes("case 001") ||
        q.includes("case 1") ||
        q.includes("first case")
    ) {
        return `DEMO MODE — CASEFILE LOCAL ANALYSIS

CASE CF-001: SUSPICIOUS EMAIL

CONFIRMED EVIDENCE:
1. The sender address does not match the claimed organisation.
2. The email requests urgent account verification.
3. The message contains an unfamiliar link.

SECURITY INDICATORS:
These observations are consistent with common phishing techniques, including sender impersonation, urgency and suspicious links.

ASSESSMENT:
The email should be treated as suspicious and verified through an official channel. The available evidence does not prove that anyone clicked the link or disclosed credentials.

UNKNOWN INFORMATION:
The actual sender identity, link destination and whether the recipient interacted with the email are unknown.

NEXT STEPS:
Do not use the unfamiliar link. Verify the message through the organisation's official contact channel.`;
    }

    // CF-002 demo: only for explicit case references
    if (
        q.includes("cf-002") ||
        q.includes("case 002") ||
        q.includes("case 2") ||
        q.includes("second case")
    ) {
        return `DEMO MODE — CASEFILE LOCAL ANALYSIS

CASE CF-002: UNKNOWN LOGIN ALERT

CONFIRMED EVIDENCE:
1. A login alert was received at 02:14 AM.
2. The device was listed as unrecognised.
3. The user does not recognise the sign-in activity.

SECURITY INDICATORS:
An unfamiliar device and unrecognised sign-in activity warrant further review.

ASSESSMENT:
The activity may represent an account security concern. The evidence does not establish whether the login succeeded or whether access was unauthorised.

UNKNOWN INFORMATION:
The source IP address, device identity, login outcome and any account changes are unknown.

NEXT STEPS:
Review the account's official security activity and verify the alert.`;
    }

    // Evidence demo
    if (q.includes("explain the evidence")) {
        return `DEMO MODE — EVIDENCE EXPLANATION

Evidence means information that has actually been supplied or observed.

An indicator is an observation that may suggest a security concern.

An assessment is a reasoned interpretation of the available evidence.

An unknown is information that has not yet been verified.

CASEFILE keeps these separate so that possible risks are not presented as proven incidents.`;
    }

    // No matching local demo
    return null;
}


// ======================================
// ASK CASEFILE AI
// ======================================

async function askCasefileAI() {
    const input = document.getElementById("ai-question");
    const responseBox = document.getElementById("ai-response");
    const section = document.getElementById("casefile-ai");

    const question = input.value.trim();

    if (!question) return;

    if (!section.addMessage) {
        initializeCasefileChat();
    }

    const addMessage = section.addMessage;

    // DISPLAY USER MESSAGE
    addMessage("user", question);

    input.value = "";

    // DISPLAY THINKING INDICATOR
    const loading = document.createElement("div");

    loading.className = "chat-message assistant typing";
    loading.textContent = "CASEFILE AI is analysing your question...";

    responseBox.appendChild(loading);
    responseBox.scrollTop = responseBox.scrollHeight;

    // DISABLE SEND BUTTON
    const sendButton = document.getElementById("ai-send-button");

    if (sendButton) {
        sendButton.disabled = true;
    }

    try {
        // SEND QUESTION TO EXISTING BACKEND
        const response = await fetch("http://localhost:3000/api/ask", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question,
                history: casefileHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // REMOVE THINKING INDICATOR
        loading.remove();

        // SAVE USER QUESTION AND AI RESPONSE
        casefileHistory.push(
            { role: "user", text: question },
            { role: "model", text: data.answer || "" }
        );

        // DISPLAY GEMINI RESPONSE SAFELY
        addMessage(
            "assistant",
            data.answer || "No response was received."
        );

    } catch (error) {

        loading.remove();

        // CHECK WHETHER A LOCAL DEMO ANSWER EXISTS
        const demoAnswer = getDemoAnswer(question);

        if (demoAnswer) {
            addMessage("assistant", demoAnswer);
        } else {
            addMessage(
                "assistant",
                "LIVE AI UNAVAILABLE. No local demo answer is available for this question. Please try a CF-001 or CF-002 demo prompt."
            );
        }

    } finally {

        // ENABLE SEND BUTTON AGAIN
        if (sendButton) {
            sendButton.disabled = false;
        }

        input.focus();
    }
}


// ======================================
// INITIALIZE CHAT AFTER PAGE LOAD
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    initializeCasefileChat
);

// ======================================
// DOCUMENT INTELLIGENCE — FRONTEND
// ======================================

// LOAD UPLOADED TEXT FILE
const documentFileInput = document.getElementById("document-file");

if (documentFileInput) {
    documentFileInput.addEventListener("change", async () => {
        const file = documentFileInput.files[0];
        if (!file) return;

        if (!file.name.toLowerCase().endsWith(".txt")) {
            document.getElementById("document-status").textContent =
                "PLEASE SELECT A .TXT FILE.";
            documentFileInput.value = "";
            return;
        }

        if (file.size > 12000) {
            document.getElementById("document-status").textContent =
                "FILE TOO LARGE. MAXIMUM SIZE IS 12 KB.";
            documentFileInput.value = "";
            return;
        }

        try {
            document.getElementById("document-text").value = await file.text();
            document.getElementById("document-status").textContent =
                "DOCUMENT LOADED: " + file.name;
        } catch (error) {
            document.getElementById("document-status").textContent =
                "UNABLE TO READ DOCUMENT.";
        }
    });
}


// ANALYSE DOCUMENT
async function analyseDocument() {
    const textInput = document.getElementById("document-text");
    const status = document.getElementById("document-status");
    const results = document.getElementById("document-results");
    const output = document.getElementById("document-analysis-output");
    const button = document.getElementById("analyse-document-button");

    const documentText = textInput.value.trim();

    if (!documentText) {
        status.textContent = "PLEASE UPLOAD OR PASTE DOCUMENT TEXT.";
        return;
    }

    if (documentText.length > 12000) {
        status.textContent = "DOCUMENT TOO LARGE. MAXIMUM 12,000 CHARACTERS.";
        return;
    }

    button.disabled = true;
    status.textContent = "ANALYSING DOCUMENT...";
    results.hidden = true;

    try {
        const response = await fetch("/api/analyse-document", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ documentText })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Document analysis failed.");
        }

        output.textContent = data.answer || "No analysis was returned.";
        results.hidden = false;

        if (data.mode === "live") {
            status.textContent = "LIVE GEMINI ANALYSIS COMPLETE.";
        } else {
            status.textContent = "DEMO MODE — LOCAL ANALYSIS COMPLETE.";
        }

    } catch (error) {
        console.error("Document analysis error:", error);
        status.textContent = "ANALYSIS UNAVAILABLE: " + error.message;

    } finally {
        button.disabled = false;
    }
}

// ======================================
// AI INVESTIGATION REPORT GENERATOR
// ======================================

async function generateInvestigationReport() {

    const caseSelect = document.getElementById("report-case-select");
    const status = document.getElementById("report-generation-status");
    const results = document.getElementById("generated-report-results");
    const output = document.getElementById("generated-report-output");
    const title = document.getElementById("generated-report-title");
    const button = document.getElementById("generate-report-button");

    const caseId = caseSelect.value;

    // CHECK CASE SELECTION
    if (!caseId) {
        status.textContent = "PLEASE SELECT A CASE.";
        return;
    }

    // START GENERATION
    button.disabled = true;
    status.textContent = "GENERATING INVESTIGATION REPORT...";
    results.hidden = true;

    try {

        const response = await fetch("/api/generate-report", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                caseId: caseId
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Report generation failed.");
        }

        // DISPLAY GENERATED REPORT
        output.textContent = data.answer || "No report was returned.";

        title.textContent = "GENERATED REPORT — " + caseId;

        results.hidden = false;

        // SHOW WHETHER LIVE AI OR DEMO WAS USED
        if (data.mode === "live") {
            status.textContent = "LIVE GEMINI REPORT GENERATED.";
        } else {
            status.textContent = "DEMO MODE — LOCAL REPORT GENERATED.";
        }

        results.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Report generation error:", error);

        status.textContent = "REPORT GENERATION FAILED: " + error.message;

    } finally {

        button.disabled = false;

    }
}