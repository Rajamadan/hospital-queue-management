let queue = [];
let token = 1;

function addPatient() {
    const name = document.getElementById("name").value;
    const emergency = document.getElementById("emergency").checked;

    if (name === "") return alert("Enter patient name");

    const patient = { name, token, emergency };

    if (emergency) {
        queue.unshift(patient);
    } else {
        queue.push(patient);
    }

    token++;
    document.getElementById("name").value = "";
    document.getElementById("emergency").checked = false;

    updateUI();
}

function finishConsultation() {
    if (queue.length > 0) {
        queue.shift();
        updateUI();
    }
}

function updateUI() {
    document.getElementById("count").innerText = queue.length;

    document.getElementById("current").innerText =
        queue[0] ? queue[0].name + " (T" + queue[0].token + ")" : "None";

    document.getElementById("next").innerText =
        queue[1] ? queue[1].name + " (T" + queue[1].token + ")" : "None";

    const list = document.getElementById("queueList");
    list.innerHTML = "";

    queue.forEach(p => {
        const li = document.createElement("li");
        li.innerText = `T${p.token} - ${p.name} ${p.emergency ? "(EMG)" : ""}`;
        list.appendChild(li);
    });
}