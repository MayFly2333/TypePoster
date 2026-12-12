const previewText = document.getElementById("preview-text");
const textInput = document.getElementById("text-input");
const fontFamily = document.getElementById("font-family");
const fontSize = document.getElementById("font-size");
const fontSizeValue = document.getElementById("font-size-value");

// --------------------------------
// Text
function updateText() {
    previewText.textContent = textInput.value;
    previewText.setAttribute("data-text", textInput.value);

    // create individual character elements for Prisma
    if (previewText.className === "fx-spectrum") {
        previewText.textContent = "";
        previewText.setAttribute("aria-label", textInput.value);

        const characters = Array.from(textInput.value);

        for (let i = 0; i < characters.length; i++) {
            if (characters[i] === "\n") {
                const lineBreak = document.createElement("br");
                previewText.appendChild(lineBreak);
            } else {
                const letter = document.createElement("b");
                letter.textContent = characters[i];
                letter.style.setProperty("--i", i);
                letter.setAttribute("aria-hidden", "true");
                previewText.appendChild(letter);
            }
        }
    } else {
        previewText.removeAttribute("aria-label");
    }
}

textInput.addEventListener("input", updateText);

// --------------------------------
// text font family
fontFamily.addEventListener("change", function () {
    previewText.style.fontFamily = fontFamily.value;
});

// --------------------------------
// text font size
fontSize.addEventListener("input", function () {
    previewText.style.fontSize = fontSize.value + "px";
    fontSizeValue.textContent = fontSize.value + "px";
});

// --------------------------------
// text color
const textColor = document.getElementById("text-color");
const textColorHex = document.getElementById("text-color-hex");

textColor.addEventListener("input", function () {
    textColorHex.value = textColor.value;
    updateGradient();
});

// update color from hex input
textColorHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(textColorHex.value)) {
        textColor.value = textColorHex.value;
        updateGradient();
    }
});

// --------------------------------
// Background color
const backgroundColor = document.getElementById("background-color");
const backgroundColorHex = document.getElementById("background-color-hex");

backgroundColor.addEventListener("input", function () {
    previewFrame.style.backgroundColor = backgroundColor.value;
    backgroundColorHex.value = backgroundColor.value;
});

// update color from hex input
backgroundColorHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(backgroundColorHex.value)) {
        previewFrame.style.backgroundColor = backgroundColorHex.value;
        backgroundColor.value = backgroundColorHex.value;
    }
});

// --------------------------------
// text shadow
const shadowEnabled = document.getElementById("shadow-enabled");
const shadowControls = document.getElementById("shadow-controls");
const shadowX = document.getElementById("shadow-x");
const shadowY = document.getElementById("shadow-y");
const shadowBlur = document.getElementById("shadow-blur");
const shadowColor = document.getElementById("shadow-color");
const shadowColorHex = document.getElementById("shadow-color-hex");

// update shadow
// https://developer.mozilla.org/en-US/docs/Web/CSS/text-shadow
function updateShadow() {
    if (shadowEnabled.checked) {
        previewText.style.textShadow = shadowX.value + "px " + shadowY.value + "px " + shadowBlur.value + "px " + shadowColor.value;
    } 
    else {
        previewText.style.textShadow = "none";
    }
}

// show or hide shadow 
shadowEnabled.addEventListener("change", function () {
    if (shadowEnabled.checked) {
        shadowControls.style.display = "block";
    } 
    else {
        shadowControls.style.display = "none";
    }
    updateShadow();
});

shadowX.addEventListener("input", function () {
    document.getElementById("shadow-x-value").textContent = shadowX.value + "px";
    updateShadow();
});

shadowY.addEventListener("input", function () {
    document.getElementById("shadow-y-value").textContent = shadowY.value + "px";
    updateShadow();
});

shadowBlur.addEventListener("input", function () {
    document.getElementById("shadow-blur-value").textContent = shadowBlur.value + "px";
    updateShadow();
});

// shadow color
shadowColor.addEventListener("input", function () {
    shadowColorHex.value = shadowColor.value;
    updateShadow();
});

shadowColorHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(shadowColorHex.value)) {
        shadowColor.value = shadowColorHex.value;
        updateShadow();
    }
});



// --------------------------------
// text outline
const outlineEnabled = document.getElementById("outline-enabled");
const outlineControls = document.getElementById("outline-controls");
const outlineWidth = document.getElementById("outline-width");
const outlineColor = document.getElementById("outline-color");
const outlineColorHex = document.getElementById("outline-color-hex");

// update outline - https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-text-stroke
function updateOutline() {
    if (outlineEnabled.checked) {
        previewText.style.webkitTextStroke = outlineWidth.value + "px " + outlineColor.value;
    } else {
        previewText.style.webkitTextStroke = "0px";
    }
}

// show or hide outline controls
outlineEnabled.addEventListener("change", function () {
    if (outlineEnabled.checked) {
        outlineControls.style.display = "block";
    } else {
        outlineControls.style.display = "none";
    }
    updateOutline();
});

outlineWidth.addEventListener("input", function () {
    document.getElementById("outline-width-value").textContent = outlineWidth.value + "px";
    updateOutline();
});

// outline color
outlineColor.addEventListener("input", function () {
    outlineColorHex.value = outlineColor.value;
    updateOutline();
});

outlineColorHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(outlineColorHex.value)) {
        outlineColor.value = outlineColorHex.value;
        updateOutline();
    }
});



// --------------------------------
// Gradient
const gradientEnabled = document.getElementById("gradient-enabled");
const gradientControls = document.getElementById("gradient-controls");
const gradientStart = document.getElementById("gradient-start");
const gradientStartHex = document.getElementById("gradient-start-hex");
const gradientEnd = document.getElementById("gradient-end");
const gradientEndHex = document.getElementById("gradient-end-hex");
const gradientDirection = document.getElementById("gradient-direction");

// https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip
function updateGradient() {
    if (gradientEnabled.checked) {
        previewText.style.backgroundImage = "linear-gradient(" + gradientDirection.value + ", " + gradientStart.value + ", " + gradientEnd.value + ")";
        previewText.style.backgroundClip = "text";
        previewText.style.color = "transparent";
    } else {
        previewText.style.backgroundImage = "none";
        previewText.style.backgroundClip = "border-box";
        previewText.style.color = textColor.value;
    }
}

gradientEnabled.addEventListener("change", function () {
    if (gradientEnabled.checked) {
        gradientControls.style.display = "block";
    } else {
        gradientControls.style.display = "none";
    }
    updateGradient();
});

// start color
gradientStart.addEventListener("input", function () {
    gradientStartHex.value = gradientStart.value;
    updateGradient();
});

gradientStartHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(gradientStartHex.value)) {
        gradientStart.value = gradientStartHex.value;
        updateGradient();
    }
});

// end color
gradientEnd.addEventListener("input", function () {
    gradientEndHex.value = gradientEnd.value;
    updateGradient();
});

gradientEndHex.addEventListener("input", function () {
    if (/^#[0-9a-fA-F]{6}$/.test(gradientEndHex.value)) {
        gradientEnd.value = gradientEndHex.value;
        updateGradient();
    }
});

gradientDirection.addEventListener("change", function () {
    updateGradient();
});


// --------------------------------
// Line height and letter spacing
const lineHeight = document.getElementById("line-height");
const lineHeightValue = document.getElementById("line-height-value");
const letterSpacing = document.getElementById("letter-spacing");
const letterSpacingValue = document.getElementById("letter-spacing-value");

lineHeight.addEventListener("input", function () {
    previewText.style.lineHeight = lineHeight.value;
    lineHeightValue.textContent = lineHeight.value;
});

letterSpacing.addEventListener("input", function () {
    previewText.style.letterSpacing = letterSpacing.value + "px";
    letterSpacingValue.textContent = letterSpacing.value + "px";
});












// --------------------------------
// font style added: bold and italic
const fontBold = document.getElementById("font-bold");
const fontItalic = document.getElementById("font-italic");

fontBold.addEventListener("change", function () {
    if (fontBold.checked) {
        previewText.style.fontWeight = "bold";
    } else {
        previewText.style.fontWeight = "normal";
    }
});

fontItalic.addEventListener("change", function () {
    if (fontItalic.checked) {
        previewText.style.fontStyle = "italic";
    } else {
        previewText.style.fontStyle = "normal";
    }
});




// --------------------------------
// Canvas size
const canvasSize = document.getElementById("canvas-size");
const previewFrame = document.querySelector(".preview-frame");

canvasSize.addEventListener("change", function () {
    previewFrame.style.aspectRatio = canvasSize.value;
});



// --------------------------------
// Text effects
const effectCustom = document.getElementById("effect-custom");
const effectNeon = document.getElementById("effect-neon");
const effectLiquid = document.getElementById("effect-liquid");
const effectEmber = document.getElementById("effect-ember");
const effectGlitch = document.getElementById("effect-glitch");
const effectSpotlight = document.getElementById("effect-spotlight");
const effectGlass = document.getElementById("effect-glass");
const effectSpectrum = document.getElementById("effect-spectrum");

// update selected effect
// https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute
function selectEffect(selectedEffect) {
    const effectCards = document.querySelectorAll(".effect-card");

    for (let i = 0; i < effectCards.length; i++) {
        effectCards[i].setAttribute("aria-pressed", "false");
    }

    selectedEffect.setAttribute("aria-pressed", "true");
}

// custom effect
effectCustom.addEventListener("click", function () {
    selectEffect(effectCustom);
    previewText.className = "";
    updateText();

    updateShadow();
    updateOutline();
    updateGradient();

    previewFrame.style.backgroundColor = backgroundColor.value;
});

// Neon-Haus effect
effectNeon.addEventListener("click", function () {
    selectEffect(effectNeon);
    previewText.className = "fx-neon";
    updateText();

    previewText.style.color = "#ffffff";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "none";
    previewText.style.backgroundClip = "border-box";

    previewFrame.style.backgroundColor = "#13111c";
    backgroundColor.value = "#13111c";
    backgroundColorHex.value = backgroundColor.value;
});

// Aqua-Fill effect
effectLiquid.addEventListener("click", function () {
    selectEffect(effectLiquid);
    previewText.className = "fx-liquid";
    updateText();

    previewText.style.color = "transparent";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "";
    previewText.style.backgroundClip = "";

    previewFrame.style.backgroundColor = "#101e2b";
    backgroundColor.value = "#101e2b";
    backgroundColorHex.value = backgroundColor.value;
});

// Emberglow effect
effectEmber.addEventListener("click", function () {
    selectEffect(effectEmber);
    previewText.className = "fx-ember";
    updateText();

    previewText.style.color = "#ffd9a0";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "none";
    previewText.style.backgroundClip = "border-box";

    previewFrame.style.backgroundColor = "#21130f";
    backgroundColor.value = "#21130f";
    backgroundColorHex.value = backgroundColor.value;
});

// Glitchcore effect
effectGlitch.addEventListener("click", function () {
    selectEffect(effectGlitch);
    previewText.className = "fx-glitch";
    updateText();

    previewText.style.color = "#ffffff";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "none";
    previewText.style.backgroundClip = "border-box";

    previewFrame.style.backgroundColor = "#171717";
    backgroundColor.value = "#171717";
    backgroundColorHex.value = backgroundColor.value;
});

// Limelight effect
effectSpotlight.addEventListener("click", function () {
    selectEffect(effectSpotlight);
    previewText.className = "fx-spotlight";
    updateText();

    previewText.style.color = "transparent";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "";
    previewText.style.backgroundClip = "";

    previewFrame.style.backgroundColor = "#151515";
    backgroundColor.value = "#151515";
    backgroundColorHex.value = backgroundColor.value;
});

// Glass-Type effect
effectGlass.addEventListener("click", function () {
    selectEffect(effectGlass);
    previewText.className = "fx-glass";
    updateText();

    previewText.style.color = "color-mix(in srgb, #ffffff 58%, transparent)";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "none";
    previewText.style.backgroundClip = "border-box";

    previewFrame.style.backgroundColor = "#182535";
    backgroundColor.value = "#182535";
    backgroundColorHex.value = backgroundColor.value;
});

// Prisma effect
effectSpectrum.addEventListener("click", function () {
    selectEffect(effectSpectrum);
    previewText.className = "fx-spectrum";
    updateText();

    previewText.style.color = "#ffffff";
    previewText.style.textShadow = "";
    previewText.style.webkitTextStroke = "";
    previewText.style.backgroundImage = "none";
    previewText.style.backgroundClip = "border-box";

    previewFrame.style.backgroundColor = "#171322";
    backgroundColor.value = "#171322";
    backgroundColorHex.value = backgroundColor.value;
});









// --------------------------------
// Reset
const resetButton = document.getElementById("reset-button");

resetButton.addEventListener("click", function () {
    // reset text effect
    previewText.className = "";
    selectEffect(effectCustom);
    updateText();

    // canvas size
    canvasSize.value = "4 / 3";
    previewFrame.style.aspectRatio = canvasSize.value;

    // reset font family
    fontFamily.value = "Arial";
    previewText.style.fontFamily = fontFamily.value;

    // reset font style
    fontBold.checked = false;
    fontItalic.checked = false;
    previewText.style.fontWeight = "normal";
    previewText.style.fontStyle = "normal";

    // font size
    fontSize.value = 64;
    fontSizeValue.textContent = "64px";
    previewText.style.fontSize = "64px";

    // spacing
    lineHeight.value = 1.2;
    lineHeightValue.textContent = "1.2";
    previewText.style.lineHeight = "1.2";

    letterSpacing.value = 0;
    letterSpacingValue.textContent = "0px";
    previewText.style.letterSpacing = "0px";

    // text color
    textColor.value = "#000000";
    textColorHex.value = textColor.value;
    previewText.style.color = textColor.value;

    // background color
    backgroundColor.value = "#ffffff";
    backgroundColorHex.value = backgroundColor.value;
    previewFrame.style.backgroundColor = backgroundColor.value;

    // shadow
    shadowEnabled.checked = false;
    shadowControls.style.display = "none";

    shadowX.value = 4;
    shadowY.value = 4;
    shadowBlur.value = 4;
    shadowColor.value = "#999999";
    shadowColorHex.value = shadowColor.value;

    document.getElementById("shadow-x-value").textContent = "4px";
    document.getElementById("shadow-y-value").textContent = "4px";
    document.getElementById("shadow-blur-value").textContent = "4px";

    updateShadow();

    // outline
    outlineEnabled.checked = false;
    outlineControls.style.display = "none";

    outlineWidth.value = 1;
    outlineColor.value = "#000000";
    outlineColorHex.value = outlineColor.value;

    document.getElementById("outline-width-value").textContent = "1px";

    updateOutline();

    // gradient
    gradientEnabled.checked = false;
    gradientControls.style.display = "none";

    gradientStart.value = "#000000";
    gradientEnd.value = "#999999";
    gradientStartHex.value = gradientStart.value;
    gradientEndHex.value = gradientEnd.value;
    gradientDirection.value = "to right";

    updateGradient();
});

// --------------------------------
// Copy CSS
const copyCSS = document.getElementById("copy-css");
const copyStatus = document.getElementById("copy-status");

// get preset CSS
// citation: https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/cssRules
function getEffectCSS() {
    const effectClass = previewText.className;
    const styleSheet = document.getElementById("main-style").sheet;
    const rules = styleSheet.cssRules;
    let css = "";

    for (let i = 0; i < rules.length; i++) {
        if (rules[i].selectorText === "." + effectClass) {
            css += rules[i].cssText + "\n\n";
        }

        if (rules[i].name === effectClass) {
            css += rules[i].cssText + "\n\n";
        }
    }

    return css;
}

// generate CSS from current styles
// https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle
function generateCSS() {
    const textStyle = window.getComputedStyle(previewText);
    const frameStyle = window.getComputedStyle(previewFrame);
    const effectClass = previewText.className;
    let css = "";

    // markup
    css += "/* Markup: <div class=\"poster\"><div class=\"poster-text " + effectClass + "\">Your Text</div></div> */\n\n";

    // poster background and layout
    css += ".poster {\n";
    css += "    background-color: " + frameStyle.backgroundColor + ";\n";
    css += "    aspect-ratio: " + frameStyle.aspectRatio + ";\n";
    css += "    width: 100%;\n";
    css += "    display: flex;\n";
    css += "    justify-content: center;\n";
    css += "    align-items: center;\n";
    css += "    padding: 2rem;\n";
    css += "    box-sizing: border-box;\n";
    css += "    overflow: hidden;\n";
    css += "}\n\n";

    // preset effect
    if (effectClass !== "") {
        css += "/* Text effect adapted from Colorion, MIT\n";
        css += "https://text-effects.colorion.co/text-effect-generator/ */\n";
        css += getEffectCSS();
    }

    // text styles
    css += ".poster-text {\n";
    css += "    font-family: " + textStyle.fontFamily + ";\n";
    css += "    font-size: " + fontSize.value + "px;\n";
    css += "    font-weight: " + textStyle.fontWeight + ";\n";
    css += "    font-style: " + textStyle.fontStyle + ";\n";
    css += "    line-height: " + lineHeight.value + ";\n";
    css += "    letter-spacing: " + letterSpacing.value + "px;\n";
    css += "    color: " + textStyle.color + ";\n";
    css += "    text-align: center;\n";
    css += "    white-space: pre-wrap;\n";
    css += "    overflow-wrap: anywhere;\n";
    css += "    margin: 0;\n";

    // custom effects
    if (effectClass === "") {
        css += "    text-shadow: " + textStyle.textShadow + ";\n";
    }

    css += "    -webkit-text-stroke: " + textStyle.webkitTextStroke + ";\n";
    css += "    background-image: " + textStyle.backgroundImage + ";\n";
    css += "    background-clip: " + textStyle.backgroundClip + ";\n";

    css += "}\n\n";

    // accessibility
    css += "@media (prefers-reduced-motion: reduce) {\n";
    css += "    .poster-text {\n";
    css += "        animation: none;\n";
    css += "        transition: none;\n";
    css += "    }\n";
    css += "}\n";

    return css;
}

// copy CSS to clipboard
// https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText
copyCSS.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(generatedCSS.textContent);
        copyStatus.textContent = "CSS copied!";
    } catch (error) {
        copyStatus.textContent = "Unable to copy CSS.";
        console.log(error);
    }
});



// --------------------------------
// Live CSS preview
const generatedCSS = document.getElementById("generated-css");

function updateCSSOutput() {
    try {
        generatedCSS.textContent = generateCSS();
    } catch (error) {
        generatedCSS.textContent = "Unable to generate CSS.";
        console.log(error);
    }
}

document.querySelector("main").addEventListener("input", updateCSSOutput);
document.querySelector("main").addEventListener("change", updateCSSOutput);
document.querySelector("main").addEventListener("click", updateCSSOutput);

window.addEventListener("load", updateCSSOutput);