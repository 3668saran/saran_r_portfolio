
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
    --bg: #080b16;
    --card: #111729;
    --text: #f5f7ff;
    --muted: #a1a9bd;
    --accent: #8b5cf6;
    --blue: #38bdf8;
    --border: rgba(255,255,255,0.1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
}

a {
    color: inherit;
    text-decoration: none;
}

button {
    font: inherit;
}

/* BACKGROUND */

.background-glow {
    position: fixed;
    width: 450px;
    height: 450px;
    background: var(--accent);
    filter: blur(180px);
    opacity: 0.18;
    top: 5%;
    left: -150px;
    pointer-events: none;
    z-index: -1;
}

/* NAVBAR */

.navbar {
    width: 100%;
    padding: 22px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    background: rgba(8,11,22,0.8);
    backdrop-filter: blur(15px);
    border-bottom: 1px solid var(--border);
}

.logo {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 25px;
    font-weight: 700;
    color: white;
}

.logo span {
    color: var(--accent);
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 30px;
    list-style: none;
}

.nav-links a {
    color: var(--muted);
    font-size: 14px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: var(--blue);
}

.nav-button {
    padding: 11px 22px;
    border-radius: 30px;
    background: linear-gradient(120deg, var(--accent), #6366f1);
    color: white;
    font-size: 13px;
    font-weight: 600;
}

/* COMMON BUTTONS */

.primary-button,
.secondary-button {
    display: inline-block;
    padding:
