const loveText = document.getElementById('loveText');
const message = `I know I’ve said it before, but I’ll never get tired of reminding you how much you mean to me. 
You're my peace, my comfort, and my calm place in a loud world. Even on the days we don’t talk much, or when we both need space, my love for you stays constant.

I believe in us — in what we’re building slowly, with patience and love. No matter how busy life gets or how distant things may feel sometimes, I’ll always choose you.

You’re my person.`;

let index = 0;
function typeWriter() {
  if (index < message.length) {
    loveText.textContent += message.charAt(index);
    index++;
    setTimeout(typeWriter, 50);
  }
}

typeWriter();