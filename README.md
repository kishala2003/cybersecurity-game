# Cyber Defender — Operation Aegis

An original, lightweight, offline cybersecurity SOC simulation. Play as an analyst, inspect suspicious records, choose defensive responses, and protect a fictional company.

## Play on Windows (no installation)

1. Extract the entire ZIP file to a folder (do not run from inside the archive).
2. Open the extracted CyberDefender folder.
3. Double-click index.html OR PLAY_WINDOWS.bat. Open with Chrome or Edge.
4. Choose Start training (untimed) or Timed challenge.

No Unity, dedicated GPU, server, database installation, npm packages, internet or Python required. Designed for a 13th-generation Core i3 / 8 GB RAM / Intel UHD laptop. Actual performance varies; the project has not been benchmarked on that hardware. It uses simple DOM/CSS rendering and small data files rather than 3D graphics.

## Features

- Six playable incidents: phishing, identity compromise, network defence, ransomware response, data exposure and SOC crisis.
- Evidence flagging, simulated asset alerts, response selection and after-action feedback.
- 100% starting integrity, XP, ranks, hints, and local leaderboard.
- Training mode and adaptive timed challenge (60 or 90 seconds based on previous performance).
- Optional synthesized sound effects; pause; responsive UI; no network calls.
- Full game source, editable mission data and automated engine tests.

## Editing in VS Code

Open the project folder in VS Code. Edit files and refresh index.html in your browser. You can use Live Server if already installed, but it is optional. To test the engine with Node.js installed, open the terminal in this folder and run:

    node tests/engine.test.js
    node tests/game-flow.test.js

## Project structure

    CyberDefender/
      index.html
      PLAY_WINDOWS.bat
      README.md
      .gitignore
      src/
        style.css      visual design
        missions.js    incident scenarios, evidence and responses
        engine.js      pure scoring and adaptive rules
        game.js        UI, navigation, timing, local records
      tests/
        engine.test.js

## Scoring

Flagging a correct indicator earns 20 XP. A false flag subtracts 15 evidence points, never below zero. A correct containment decision earns 100 XP. Hint use subtracts 15 XP. Incorrect responses or timeouts cost 25 integrity; even correct responses can cost up to 12 integrity for incomplete or inaccurate evidence. Timeouts award no XP. Six perfect missions yield 960 XP. Local records are saved after finishing or losing a run; clearing browser storage removes records. Active runs are not saved across refreshes. Timed challenge pauses when the tab is hidden or when navigating away.

Ranks: Junior analyst (0–319 XP), SOC analyst (320–599), Incident specialist (600–849), Elite responder (850+).

## GitHub

Create an empty GitHub repository named CyberDefender. In the VS Code terminal:

    git init
    git add .
    git commit -m "Initial Cyber Defender game"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/CyberDefender.git
    git push -u origin main

Replace YOUR-USERNAME with your actual GitHub username. To publish updates, commit and push again. For GitHub Pages, choose the main branch and root folder under repository Settings > Pages.

## Scope and safety

This is an educational, rule-based simulation, not a real security product. All organizations, events and logs are fictional; domains are examples and documentation-range IPs are used. The project never connects to external hosts, performs scanning, executes malicious code or requests credentials. No ML model, remote backend, authentication service or online leaderboard is included; the adaptive timer uses deterministic rules. No third-party asset files or dependencies.
