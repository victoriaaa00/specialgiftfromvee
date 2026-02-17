const text = `Happy Birthday Josh ❤

I honestly don’t even know where to start. Today’s your day, and I just want you to know how much you mean to me. You’re not just someone I love  you’re someone I truly care about, someone I want to see happy, and someone whose presence brings me so much peace and warmth, even in the smallest moments.

This birthday isn’t just about cake or gifts, it’s about celebrating you  your mind, your heart, and how far you’ve come. I’m really proud of you, even if I don’t say it enough. I know life hasn’t been the easiest lately, but I hope today reminds you that you’re deeply loved  by me especially.

I’m grateful I get to love you, even on the days where we don’t always get things right. And on days like this, I wish I could be there physically  just to hug you, see that little smile of yours, and remind you in person how amazing you are.

So, happy birthday baby. I really hope this year brings you more peace, clarity, and the kind of joy that stays. You deserve all the beautiful things this life can give.`;

let i = 0;
const speed = 35;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typingText").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}

window.addEventListener("DOMContentLoaded", typeWriter);