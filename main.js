document.addEventListener("DOMContentLoaded", () => {
  const textInput = document.getElementById("text-input");
  const buttonOption = document.querySelectorAll(".button-option");
  const advancedOption = document.querySelectorAll(".adv-option-button");
  const fontName = document.getElementById("fontName");
  const fontSize = document.getElementById("fontSize");
  const linkButton = document.getElementById("link");
  const foreColor = document.getElementById("foreColor");
  const backColor = document.getElementById("backColor");
  const alignButtons = document.querySelectorAll(".option-button-align");
  const spacingButtons = document.querySelectorAll(".spacing");
  const formatButtons = document.querySelectorAll(".format");
  const scriptButtons = document.querySelectorAll(".script");

  // Save/restore selection
  let savedRange = null;
  function saveSelection() {
    const sel = window.getSelection();
    if (sel.rangeCount > 0) savedRange = sel.getRangeAt(0).cloneRange();
  }
  function restoreSelection() {
    if (!savedRange) return;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(savedRange);
  }

  // Toolbar buttons must save selection on mousedown
  const toolbarButtons = document.querySelectorAll(
    ".button-option, .option-button-align, .adv-option-button, #link, #foreColor, #backColor"
  );
  toolbarButtons.forEach(el => el.addEventListener("mousedown", saveSelection));

  const fontList = [
    "Arial",
    "Verdana",
    "Times New Roman",
    "Garamond",
    "Georgia",
    "Courier New",
    "Cursive"
  ];

  if (fontName) {
    fontList.forEach(font => {
      const opt = document.createElement("option");
      opt.value = font;
      opt.textContent = font;
      fontName.appendChild(opt);
    });
  }

  if (fontSize) {
    for (let i = 1; i <= 7; i++) {
      const opt = document.createElement("option");
      opt.value = i;
      opt.textContent = i;
      fontSize.appendChild(opt);
    }
    fontSize.value = 3;
  }

  const modifyText = (command, value = null) => {
    restoreSelection();
    document.execCommand(command, false, value);
    textInput.focus();
  };

  // Highlighter for toolbar UI
  const highlighter = (elements, needsRemoval) => {
    if (!elements) return;
    elements.forEach(button => {
      button.addEventListener("click", () => {
        if (needsRemoval) {
          const alreadyActive = button.classList.contains("active");
          elements.forEach(b => b.classList.remove("active"));
          if (!alreadyActive) button.classList.add("active");
        } else {
          button.classList.toggle("active");
        }
      });
    });
  };
  highlighter(alignButtons, true);
  highlighter(spacingButtons, true);
  highlighter(formatButtons, false);
  highlighter(scriptButtons, true);

  // Map for buttons to execCommand
  const commandMap = {
    bold: "bold",
    italic: "italic",
    underline: "underline",
    strikethrough: "strikeThrough",
    superscript: "superscript",
    subscript: "subscript",
    orderlist: "insertOrderedList",
    unorderlist: "insertUnorderedList",
    undo: "undo",
    redo: "redo",
    indent: "indent",
    outdent: "outdent",
    link: "createLink",
    unlink: "unlink",
    alignleft: "justifyLeft",
    aligncenter: "justifyCenter",
    alignright: "justifyRight",
    fullalign: "justifyFull",
    fontName: "fontName",
    fontSize: "fontSize",
    formatBlock: "formatBlock",
    foreColor: "foreColor",
    backColor: "hiliteColor"
  };

  // Main toolbar buttons
  buttonOption.forEach(button => {
    button.addEventListener("click", () => {
      const cmd = button.dataset.command || button.id;
      const mapped = commandMap[cmd] || cmd;
      modifyText(mapped);
    });
  });

  // Alignment buttons
  alignButtons.forEach(button => {
    button.addEventListener("click", () => {
      const cmd = button.dataset.command || button.id;
      const mapped = commandMap[cmd] || cmd;
      modifyText(mapped);
    });
  });

  // Advanced options (selects and colors)
  advancedOption.forEach(el => {
    if (el.type === "color" || el.matches('input[type="color"]')) {
      el.addEventListener("input", () => {
        const cmd = el.dataset.command || el.id;
        const mapped = cmd === "backColor" ? "hiliteColor" : commandMap[cmd] || cmd;
        modifyText(mapped, el.value);
      });
    } else {
      el.addEventListener("change", () => {
        const cmd = el.dataset.command || el.id;
        const mapped = commandMap[cmd] || cmd;
        modifyText(mapped, el.value);
      });
    }
  });

  // Font name and size
  if (fontName) {
    fontName.addEventListener("change", () => {
      modifyText("fontName", fontName.value);
    });
  }
  if (fontSize) {
    fontSize.addEventListener("change", () => {
      modifyText("fontSize", fontSize.value);
    });
  }

  // Foreground color
  if (foreColor) {
    foreColor.addEventListener("input", () => modifyText("foreColor", foreColor.value));
  }

  // Background highlight
  if (backColor) {
    backColor.addEventListener("input", () => modifyText("hiliteColor", backColor.value));
  }

  // Link
  if (linkButton) {
    linkButton.addEventListener("click", () => {
      const url = prompt("Enter a URL");
      if (!url) return;
      const finalUrl = /^(https?:\/\/)/i.test(url) ? url : "http://" + url;
      modifyText("createLink", finalUrl);
    });
  }
});
