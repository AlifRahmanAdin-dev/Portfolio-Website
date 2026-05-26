function createTypingEffect(selector, text, speed, delay) {

  let index = 0;

  function type() {

    if (index < text.length) {

      document.querySelector(selector).innerHTML += text.charAt(index);

      index++;

      setTimeout(type, speed);

    } else {

      setTimeout(() => {

        document.querySelector(selector).innerHTML = "";

        index = 0;

        type();

      }, delay);

    }
  }

  type();
}

// Typing kedua
createTypingEffect(
  ".typing2",
  "ABOUT ME",
  100,
  1500
);

function scrollToCenter(buttonId, sectionId) {

  document.getElementById(buttonId).addEventListener("click", function (e) {

    e.preventDefault();

    const section = document.getElementById(sectionId);

    const sectionPosition =
      section.offsetTop -
      (window.innerHeight / 2) +
      (section.offsetHeight / 2);

    window.scrollTo({
      top: sectionPosition,
      behavior: "smooth"
    });

  });

}

// Profile
scrollToCenter("profile-link", "profile");