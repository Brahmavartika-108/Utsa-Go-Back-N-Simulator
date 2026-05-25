/* ==========================================
   GO BACK N PROTOCOL SIMULATOR
========================================== */

/* ==========================================
   GLOBAL VARIABLES
========================================== */

let isRunning = false;
let isPaused = false;

let totalFramesSent = 0;
let totalAcknowledgements = 0;
let totalRetransmissions = 0;

let senderBase = 0;
let nextSequenceNumber = 0;

let editor;

/* ==========================================
   DOM ELEMENTS
========================================== */

const transmissionStatus =
    document.getElementById(
        "transmissionStatus"
    );

const framesSent =
    document.getElementById(
        "framesSent"
    );

const ackCount =
    document.getElementById(
        "ackCount"
    );

const retransmissions =
    document.getElementById(
        "retransmissions"
    );

const senderWindow =
    document.getElementById(
        "senderWindow"
    );

const receiverWindow =
    document.getElementById(
        "receiverWindow"
    );

const packetSignal =
    document.getElementById(
        "packetSignal"
    );

const ackSignal =
    document.getElementById(
        "ackSignal"
    );

const logTableBody =
    document.getElementById(
        "logTableBody"
    );

const consoleOutput =
    document.getElementById(
        "consoleOutput"
    );

const scriptOutput =
    document.getElementById(
        "scriptOutput"
    );

const windowSizeInput =
    document.getElementById(
        "windowSize"
    );

const frameInput =
    document.getElementById(
        "frameInput"
    );

const timeoutInput =
    document.getElementById(
        "timeoutInput"
    );

const lossInput =
    document.getElementById(
        "lossInput"
    );

/* ==========================================
   MONACO EDITOR
========================================== */

require.config({
    paths: {
        vs:
            "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs"
    }
});

require(
    ["vs/editor/editor.main"],
    function () {

        editor =
            monaco.editor.create(
                document.getElementById(
                    "editor"
                ),
                {
                    value:
`simulateConfig({
    windowSize: 4,
    totalFrames: 8,
    timeout: 3000,
    packetLoss: 20
});`,
                    language:
                        "javascript",
                    theme:
                        "vs",
                    minimap: {
                        enabled:
                            false
                    },
                    automaticLayout:
                        true
                }
            );
    }
);

/* ==========================================
   LOGGER
========================================== */

function logConsole(
    message,
    type = "success"
) {

    const line =
        document.createElement(
            "div"
        );

    line.classList.add(
        "console-line"
    );

    line.classList.add(
        type
    );

    line.innerText =
        `[${new Date()
            .toLocaleTimeString()}]
        ${message}`;

    consoleOutput.appendChild(
        line
    );

    consoleOutput.scrollTop =
        consoleOutput.scrollHeight;
}

/* ==========================================
   UPDATE STATUS
========================================== */

function updateStatus() {

    framesSent.textContent =
        totalFramesSent;

    ackCount.textContent =
        totalAcknowledgements;

    retransmissions.textContent =
        totalRetransmissions;
}

/* ==========================================
   FRAME WINDOW RENDER
========================================== */

function renderWindow() {

    senderWindow.innerHTML =
        "";

    receiverWindow.innerHTML =
        "";

    const windowSize =
        parseInt(
            windowSizeInput.value
        );

    for (
        let i = senderBase;
        i <
        senderBase +
        windowSize;
        i++
    ) {

        const frame =
            document.createElement(
                "div"
            );

        frame.className =
            "frame";

        frame.innerText = i;

        senderWindow.appendChild(
            frame
        );
    }

    for (
        let i = 0;
        i < senderBase;
        i++
    ) {

        const frame =
            document.createElement(
                "div"
            );

        frame.className =
            "frame";

        frame.innerText = i;

        receiverWindow.appendChild(
            frame
        );
    }
}

/* ==========================================
   ANIMATIONS
========================================== */

function animatePacket() {

    return new Promise(
        resolve => {

            packetSignal.style.transition =
                "none";

            packetSignal.style.left =
                "-60px";

            setTimeout(() => {

                packetSignal.style.transition =
                    "all 1.5s linear";

                packetSignal.style.left =
                    "100%";

            }, 100);

            setTimeout(
                resolve,
                1600
            );
        }
    );
}

function animateACK() {

    return new Promise(
        resolve => {

            ackSignal.style.transition =
                "none";

            ackSignal.style.right =
                "-60px";

            setTimeout(() => {

                ackSignal.style.transition =
                    "all 1.5s linear";

                ackSignal.style.right =
                    "100%";

            }, 100);

            setTimeout(
                resolve,
                1600
            );
        }
    );
}

/* ==========================================
   TABLE ENTRY
========================================== */

function addTableRow(
    frame,
    status,
    ack,
    retransmit
) {

    const row =
        document.createElement(
            "tr"
        );

    row.innerHTML =
`
<td>${frame}</td>
<td>${status}</td>
<td>${ack}</td>
<td>${retransmit}</td>
<td>${new Date()
.toLocaleTimeString()}</td>
`;

    logTableBody.appendChild(
        row
    );
}

/* ==========================================
   LOSS CHECK
========================================== */

function isPacketLost(
    probability
) {

    return (
        Math.random() * 100
        <
        probability
    );
}

/* ==========================================
   WAIT
========================================== */

function delay(ms) {

    return new Promise(
        resolve =>
            setTimeout(
                resolve,
                ms
            )
    );
}

/* ==========================================
   GO BACK N SIMULATION
========================================== */

async function startSimulation() {

    if (isRunning) {

        logConsole(
            "Simulation already running",
            "error"
        );

        return;
    }

    isRunning = true;
    isPaused = false;

    transmissionStatus.innerText =
        "Running";

    const totalFrames =
        parseInt(
            frameInput.value
        );

    const windowSize =
        parseInt(
            windowSizeInput.value
        );

    const timeout =
        parseInt(
            timeoutInput.value
        );

    const packetLoss =
        parseInt(
            lossInput.value
        );

    senderBase = 0;
    nextSequenceNumber = 0;

    renderWindow();

    while (
        senderBase <
        totalFrames &&
        isRunning
    ) {

        while (
            nextSequenceNumber <
            senderBase +
            windowSize
            &&
            nextSequenceNumber <
            totalFrames
        ) {

            while (
                isPaused
            ) {
                await delay(
                    300
                );
            }

            logConsole(
                `Sending Frame ${nextSequenceNumber}`
            );

            await animatePacket();

            totalFramesSent++;

            updateStatus();

            const lost =
                isPacketLost(
                    packetLoss
                );

            if (lost) {

                logConsole(
                    `Frame ${nextSequenceNumber} lost`,
                    "error"
                );

                addTableRow(
                    nextSequenceNumber,
                    "LOST",
                    "-",
                    "Yes"
                );

                totalRetransmissions++;

                updateStatus();

                logConsole(
                    `Timeout... Go Back N triggered`
                );

                await delay(
                    timeout
                );

                nextSequenceNumber =
                    senderBase;

                break;
            }

            await animateACK();

            totalAcknowledgements++;

            updateStatus();

            logConsole(
                `ACK ${nextSequenceNumber} received`
            );

            addTableRow(
                nextSequenceNumber,
                "Delivered",
                `ACK ${nextSequenceNumber}`,
                "No"
            );

            senderBase++;

            nextSequenceNumber++;

            renderWindow();
        }
    }

    transmissionStatus.innerText =
        "Completed";

    logConsole(
        "Simulation completed"
    );

    isRunning = false;
}

/* ==========================================
   PAUSE
========================================== */

function pauseSimulation() {

    if (!isRunning)
        return;

    isPaused =
        !isPaused;

    pauseBtn.innerText =
        isPaused
        ? "Resume"
        : "Pause";

    transmissionStatus.innerText =
        isPaused
        ? "Paused"
        : "Running";
}

/* ==========================================
   RESET
========================================== */

function resetSimulation() {

    isRunning = false;
    isPaused = false;

    senderBase = 0;
    nextSequenceNumber = 0;

    totalFramesSent = 0;
    totalAcknowledgements = 0;
    totalRetransmissions = 0;

    updateStatus();

    transmissionStatus.innerText =
        "Idle";

    senderWindow.innerHTML =
        "";

    receiverWindow.innerHTML =
        "";

    logTableBody.innerHTML =
        "";

    consoleOutput.innerHTML =
        "";

    pauseBtn.innerText =
        "Pause";

    logConsole(
        "Simulation reset"
    );
}

/* ==========================================
   CUSTOM SCRIPT
========================================== */

function simulateConfig(
    config
) {

    if (
        config.windowSize
    ) {

        windowSizeInput.value =
            config.windowSize;
    }

    if (
        config.totalFrames
    ) {

        frameInput.value =
            config.totalFrames;
    }

    if (
        config.timeout
    ) {

        timeoutInput.value =
            config.timeout;
    }

    if (
        config.packetLoss
    ) {

        lossInput.value =
            config.packetLoss;
    }

    scriptOutput.innerHTML +=
`
<div>
Config Loaded Successfully
</div>
`;
}

/* ==========================================
   RUN CODE
========================================== */

function executeCode() {

    try {

        scriptOutput.innerHTML =
            "";

        const code =
            editor.getValue();

        const fn =
            new Function(
                "simulateConfig",
                code
            );

        fn(
            simulateConfig
        );

        logConsole(
            "Script executed"
        );

    } catch (error) {

        scriptOutput.innerHTML +=
`
<div>
${error.message}
</div>
`;

        logConsole(
            "Script failed",
            "error"
        );
    }
}

/* ==========================================
   BUTTONS
========================================== */

document
.getElementById(
    "startBtn"
)
.addEventListener(
    "click",
    startSimulation
);

document
.getElementById(
    "pauseBtn"
)
.addEventListener(
    "click",
    pauseSimulation
);

document
.getElementById(
    "resetBtn"
)
.addEventListener(
    "click",
    resetSimulation
);

document
.getElementById(
    "runCodeBtn"
)
.addEventListener(
    "click",
    executeCode
);

/* ==========================================
   INIT
========================================== */

window.addEventListener(
    "load",
    () => {

        renderWindow();

        updateStatus();

        logConsole(
            "Go Back N Simulator Ready"
        );
    }
);