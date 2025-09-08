let text = document.querySelector("#text");
let buttons = document.querySelectorAll("button");

let evaluated = false; // ye flag yaad rakhega ki last mein "=" press hua tha ya nahi

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.textContent.trim();

        if (value === "=") {
            try {
                text.textContent = eval(text.textContent); // answer calculate karo
                evaluated = true; // yaad rakho ki abhi answer aaya hai
            } catch {
                text.textContent = "Error";
                evaluated = true;
            }
        } else if (value === "C") {
            text.textContent = "";   // sab clear
            evaluated = false;
        } else if (value === "DEL") {
            text.textContent = text.textContent.slice(0, -1);  // last character delete
        } else {
            if (evaluated) {
                // Agar last mein "=" press hua tha, to naya number purane answer ko replace karega
                text.textContent = value;
                evaluated = false; // fir se normal mode
            } else {
                // Agar "=" nahi tha, to value append karo
                text.textContent += value;
            }
        }
    });
});

