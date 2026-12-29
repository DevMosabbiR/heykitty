/* Kitty Animation Love — animated birthday surprise page */
TL.registerTemplate({
  id: "kitty-animation-love",
  name: "Kitty Animation Love 💝",
  category: "birthday",
  emoji: "💝",
  gradient: ["#ff8fb8", "#a855f7"],
  accent: "#ec4899",
  badges: ["new"],
  photoCount: 0,
  music: false,
  lock: false,
  countdown: false,
  experience: "animationlove",
  tagline: "Floating hearts, a gift box, a candle to blow — pure animated magic.",
  fields: [
    { key: "recipientName", label: "Their name", type: "text", def: "Beautiful" },
    { key: "title", label: "Birthday heading", type: "text", def: "Happy Birthday My Love" },
    { key: "letterBody", label: "Final message", type: "textarea",
      def: "May your year be as soft, bright and beautiful as your smile." },
    { key: "fromName", label: "Your name (sign-off)", type: "text", def: "Someone who loves you" }
  ],
  customRender: function (el) {
    el.innerHTML = '<iframe src="animation-love.html" title="Kitty Animation Love" ' +
      'style="width:100%;height:min(640px,82dvh);border:0;border-radius:24px;display:block"></iframe>';
  }
});
