document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();

    document.getElementById("logoutButton").addEventListener("click", logout);
});

async function loadDashboard() {
    const message = document.getElementById("dashboardMessage");

    try {
        message.textContent = "Loading your dashboard...";

        const response = await fetch("/api/quiz/dashboard", {
            method: "GET",
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "account.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load dashboard data.");
        }

        const data = await response.json();

        showProfile(data.user);
        showStats(data.stats);
        showCategoryPerformance(data.categoryPerformance);
        showWeeklyProgress(data.weeklyProgress);
        showRecentAttempts(data.recentAttempts);

        message.textContent = "";

    } catch (error) {
        console.error("Dashboard error:", error);
        message.textContent = "Unable to load dashboard. Please try again.";
    }
}

function showProfile(user) {
    document.getElementById("userName").textContent = user.name;
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileEmail").textContent = user.email;

    document.getElementById("profileAvatar").textContent =
        user.name.charAt(0).toUpperCase();
}

function showStats(stats) {
    document.getElementById("totalAttempts").textContent =
        stats.totalAttempts;

    document.getElementById("averagePercentage").textContent =
        `${stats.averagePercentage}%`;

    document.getElementById("totalCorrect").textContent =
        stats.totalCorrect;

    document.getElementById("totalQuestions").textContent =
        stats.totalQuestions;

    const bestScore = stats.bestScore;

    document.getElementById("bestScore").textContent =
        bestScore ? `${bestScore.score}/${bestScore.total}` : "--";
}

function showCategoryPerformance(categories) {
    const container = document.getElementById("categoryPerformance");

    container.replaceChildren();

    if (!categories.length) {
        container.textContent = "No category attempts yet.";
        return;
    }

    categories.forEach(item => {
        const card = document.createElement("div");
        card.className = "category-card";

        const title = document.createElement("h3");
        title.textContent = item.category;

        const attempts = document.createElement("p");
        attempts.textContent = `Attempts: ${item.attempts}`;

        const average = document.createElement("p");
        average.textContent = `Average: ${item.averagePercentage}%`;

        const best = document.createElement("p");
        best.textContent = `Best: ${item.bestPercentage}%`;

        const track = document.createElement("div");
        track.className = "progress-track";

        const fill = document.createElement("div");
        fill.className = "progress-fill";
        fill.style.width = `${item.averagePercentage}%`;

        track.appendChild(fill);

        card.append(title, attempts, average, best, track);
        container.appendChild(card);
    });
}

function showWeeklyProgress(weeklyData) {
    const container = document.getElementById("weeklyProgress");

    container.replaceChildren();

    weeklyData.forEach(day => {
        const wrapper = document.createElement("div");
        wrapper.className = "weekly-day";

        const bar = document.createElement("div");
        bar.className = "weekly-bar";
        bar.style.height = `${Math.max(day.averagePercentage, 3)}%`;
        bar.title = `${day.averagePercentage}% average`;

        const label = document.createElement("span");
        label.textContent = new Date(day.date + "T00:00:00")
            .toLocaleDateString("en-IN", { weekday: "short" });

        const count = document.createElement("small");
        count.textContent = `${day.attempts} attempts`;

        wrapper.append(bar, label, count);
        container.appendChild(wrapper);
    });
}

function showRecentAttempts(attempts) {
    const tbody = document.getElementById("recentAttempts");

    tbody.replaceChildren();

    if (!attempts.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No quiz attempts found.";

        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    attempts.forEach(attempt => {
        const row = document.createElement("tr");

        const values = [
            attempt.category,
            `${attempt.score}/${attempt.total}`,
            `${attempt.percentage}%`,
            new Date(attempt.createdAt).toLocaleDateString("en-IN")
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

async function logout() {
    try {
        await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "same-origin"
        });
    } catch (error) {
        console.error("Logout error:", error);
    }

    window.location.href = "account.html";
}