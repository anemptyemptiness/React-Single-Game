import { config } from "../config/config.js";

export const apiStartGame = async (req) => {
    const resp = await fetch(config.VITE_SERVER_URL + "/game/start", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(req)
    });

    if (!resp.ok) throw new Error(`start game: ${resp.status}`);

    return resp.json();
}

export const apiFinishGame = async (req) => {
    const resp = await fetch(config.VITE_SERVER_URL + "/game/finish", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(req)
    });

    if (!resp.ok) throw new Error(`finish game: ${resp.status}`);

    return resp.json();
}

export const apiCheckComputerChoice = async (req) => {
    const resp = await fetch(config.VITE_SERVER_URL + "/game/check-computer-choice", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(req)
    })

    if (!resp.ok) throw new Error(`check computer choice: ${resp.status}`);

    return resp.json();
}
