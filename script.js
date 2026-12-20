
function checkWebsite() {

    const url = document.getElementById("website").value.trim();
    const result = document.getElementById("result");

    if (url === "") {
        result.innerHTML = "⚠️ Please enter a website URL.";
        return;
    }

    let website;

    try {
        website = new URL(
            url.includes("://") ? url : "https://" + url
        );
    } catch (error) {
        result.innerHTML = "❌ Please enter a valid website URL.";
        return;
    }

    if (!["http:", "https:"].includes(website.protocol)) {
        result.innerHTML = "❌ Only HTTP and HTTPS URLs are allowed.";
        return;
    }

    const domain = website.hostname.toLowerCase();
    const warnings = [];

    if (website.protocol !== "https:") {
        warnings.push("Website does not use HTTPS.");
    }

    if (domain.includes("@")) {
        warnings.push("Suspicious URL format detected.");
    }

    const suspiciousWords = [
        "login-verify",
        "free-gift",
        "claim-prize",
        "account-update",
        "secure-login"
    ];

    if (suspiciousWords.some(word => domain.includes(word))) {
        warnings.push("Suspicious words found in domain.");
    }

    if (domain.split(".").length > 4) {
        warnings.push("Unusually complex domain structure.");
    }

    if (warnings.length === 0) {
        result.innerHTML = `
            <h3 style="color:#22c55e;">🟢 No Basic Warning Detected</h3>
            <p>Domain: ${domain}</p>
            <p>No obvious suspicious patterns were found.</p>
            <p><b>Note:</b> This does not confirm that the website is safe.</p>
        `;
    } else {
        result.innerHTML = `
            <h3 style="color:#ef4444;">⚠️ Suspicious Indicators Found</h3>
            <p>Domain: ${domain}</p>
            <ul>
                ${warnings.map(w => `<li>${w}</li>`).join("")}
            </ul>
            <p>Do not enter personal or banking details until verified.</p>
        `;
    }
}
