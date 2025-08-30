const americanOnly = require("./american-only.js");
const americanToBritishSpelling = require("./american-to-british-spelling.js");
const americanToBritishTitles = require("./american-to-british-titles.js");
const britishOnly = require("./british-only.js");

class Translator {
  americanToBritish(text) {
    const americanOnlyEntries = Object.entries(americanOnly);
    const americanToBritishSpellingEntries = Object.entries(
      americanToBritishSpelling,
    );
    const americanTitles = Object.keys(americanToBritishTitles);
    let newText = text;
    for (let i = 0; i < americanOnlyEntries.length; i++) {
      let regex = new RegExp(`\\b${americanOnlyEntries[i][0]}\\b`, "gi");
      newText = newText.replaceAll(
        regex,
        `<span class="highlight">${americanOnlyEntries[i][1]}</span>`,
      );
    }
    for (let i = 0; i < americanToBritishSpellingEntries.length; i++) {
      let regex = new RegExp(
        `\\b${americanToBritishSpellingEntries[i][0]}\\b`,
        "gi",
      );
      newText = newText.replaceAll(
        regex,
        `<span class="highlight">${americanToBritishSpellingEntries[i][1]}</span>`,
      );
    }
    for (let i = 0; i < americanTitles.length; i++) {
      let escaped = americanTitles[i].replaceAll(
        /[-[\]{}()*+?.,\\^$|#\s]/gi,
        "\\$&",
      );
      let regex = new RegExp(escaped, "gi");
      newText = newText.replaceAll(regex, (title) => {
        let newTitle = title.split("");
        newTitle.pop();
        newTitle = newTitle.join("");
        return `<span class="highlight">${newTitle}</span>`;
      });
    }
    newText = newText.replaceAll(
      /\b([01]?[0-9]|2[0-3]):[0-5][0-9]\b/g,
      (time) => {
        let newTime = time.split(":");
        newTime = newTime.join(".");
        return `<span class="highlight">${newTime}</span>`;
      },
    );
    if (newText === text) {
      return false;
    }
    return newText;
  }
  britishToAmerican(text) {
    const britishOnlyEntries = Object.entries(britishOnly).sort(
      ([a, b], [c, d]) => {
        return c.length - a.length;
      },
    );
    const americanToBritishSpellingEntries = Object.entries(
      americanToBritishSpelling,
    );
    const britishTitles = Object.entries(americanToBritishTitles).sort(
      ([a, b], [c, d]) => {
        return c.length - a.length;
      },
    );
    let newText = text;
    for (let i = 0; i < britishOnlyEntries.length; i++) {
      let regex = new RegExp(`\\b${britishOnlyEntries[i][0]}\\b`, "gi");
      newText = newText.replaceAll(
        regex,
        `<span class="highlight">${britishOnlyEntries[i][1]}</span>`,
      );
    }
    for (let i = 0; i < americanToBritishSpellingEntries.length; i++) {
      let regex = new RegExp(
        `\\b${americanToBritishSpellingEntries[i][1]}\\b`,
        "gi",
      );
      newText = newText.replaceAll(
        regex,
        `<span class="highlight">${americanToBritishSpellingEntries[i][0]}</span>`,
      );
    }
    for (let i = 0; i < britishTitles.length; i++) {
      let regex = new RegExp(`\\b${britishTitles[i][1]}\\b`, "gi");
      newText = newText.replaceAll(regex, (title) => {
        let newTitle = title + ".";
        return `<span class="highlight">${newTitle}</span>`;
      });
    }
    newText = newText.replaceAll(
      /\b([01]?[0-9]|2[0-3])\.[0-5][0-9]\b/g,
      (time) => {
        let newTime = time.split(".");
        newTime = newTime.join(":");
        return `<span class="highlight">${newTime}</span>`;
      },
    );
    if (newText === text) {
      return false;
    }
    return newText;
  }
}

module.exports = Translator;

// let test = new Translator();
// console.log(test.britishToAmerican("I had a bicky then went to the chippy."));

