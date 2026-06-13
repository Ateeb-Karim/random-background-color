import React from "react";

export default function randomColor() {
    let hexCode = "0123456789ABCDEF";
    let random = "#";
    for (let i = 0; i < 6; i++) {
        random += hexCode[Math.floor(Math.random() * hexCode.length)];
    }
    return random;
}