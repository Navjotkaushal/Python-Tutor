async function runPython(codeId, outputId) {
    const code = document.getElementById(codeId).value;
    const outputElement = document.getElementById(outputId);
    outputElement.innerHTML = "";

    function outf(text) {
        outputElement.innerHTML += text;
    }

    function builtinRead(x) {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined) {
            throw "File not found: '" + x + "'";
        }
        return Sk.builtinFiles["files"][x];
    }

    function createInputBox(promptText) {
        return new Promise((resolve) => {
            outf(promptText);


            const inputField = document.createElement("input");
            inputField.type = "text";
            inputField.style.background = "#1e1e2f";
            inputField.style.color = "#f8f8f2";
            inputField.style.border = "1px solid #555";
            inputField.style.margin = "4px";
            inputField.style.fontFamily = "monospace";
            inputField.style.display = "block";

            outputElement.appendChild(inputField);
            inputField.focus();

            inputField.addEventListener("keydown", (event) => {
                if (event.key === "Enter") {
                    const val = inputField.value;
                    outputElement.removeChild(inputField);
                    outf(val + "\n"); // echo back input
                    resolve(val);
                }
            });
    });
}

Sk.configure({
        output: outf,
        read: builtinRead,
        inputfun: createInputBox,
        inputfunTakesPrompt: true
    });

    try {
        await Sk.misceval.asyncToPromise(() =>
            Sk.importMainWithBody("<stdin>", false, code, true)
        );
    } catch (err) {
        outf("\nError: " + err.toString());
    }
}

document.querySelectorAll(".auto-expand").forEach((textarea) => {
  textarea.addEventListener("input", function() {
    this.style.height = "auto";           // reset height
    this.style.height = this.scrollHeight + "px"; // set to scroll height
  });

  // Optional: trigger resize initially if pre-filled
  textarea.style.height = textarea.scrollHeight + "px";
});

document.addEventListener("DOMContentLoaded", () => {
      const facts = [
        "Python was created by Guido van Rossum in 1991.",
        "Python is named after Monty Python, not the snake!",
        "Instagram, Spotify, and YouTube use Python heavily.",
        "Python is one of the most beginner-friendly languages.",
        "Machine learning frameworks like TensorFlow & PyTorch run on Python.",
        "Python's design philosophy emphasizes code readability.",
        "Python supports multiple programming paradigms: procedural, object-oriented, and functional.",
        "The Zen of Python (PEP 20) is a collection of guiding principles for writing Python code.",
        "Python has a large and active community, contributing to a vast ecosystem of libraries and frameworks.",
        "Python is used in diverse fields like web development, data science, artificial intelligence, scientific computing, and automation.",
        "Python's standard library is often referred to as 'batteries included' because of its wide range of modules and packages.",,
        "Python 2 was officially discontinued in 2020, with Python 3 being the present and future of the language.",
        "Python's indentation-based syntax enforces clean and readable code structure.",
        "Python can be embedded within C/C++ programs to give scripting capabilities.",,
        "Python's package manager, pip, makes it easy to install and manage third-party libraries.",
        "Python is cross-platform and runs on Windows, macOS, Linux, and more."

      ];
      let i = 0;
      const factBox = document.getElementById("fact-text");
      setInterval(() => {
        factBox.textContent = facts[i];
        i = (i + 1) % facts.length;
      }, 4000);
    });

    
