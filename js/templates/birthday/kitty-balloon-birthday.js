/* Kitty Balloon Birthday — balloons, letter envelope, cake wish */
TL.registerTemplate({
  id: "kitty-balloon-birthday",
  name: "Kitty Balloon Birthday 🎈",
  category: "birthday",
  emoji: "🎈",
  gradient: ["#f9a8d4", "#ec4899"],
  accent: "#ec4899",
  badges: ["new"],
  free: true,
  photoCount: 0,
  music: false,
  lock: false,
  countdown: false,
  experience: "balloonbirthday",
  tagline: "Pop the balloons, open the heart letter, make a birthday wish.",
  fields: [
    { key: "recipientName", label: "Their name", type: "text", def: "Cutie" },
    { key: "title", label: "Birthday heading", type: "text", def: "Happy Birthday!" },
    { key: "letterBody", label: "Letter message", type: "textarea",
      def: "From the day you came into my life, ordinary days started feeling special." },
    { key: "fromName", label: "Your name (sign-off)", type: "text", def: "Someone who cares" }
  ],
  customRender: function (el, v) {
    var q = new URLSearchParams({ name: v.recipientName || "", title: v.title || "",
      letter: v.letterBody || "", from: v.fromName || "" });
    el.innerHTML = '<iframe src="balloon-birthday.html?' + q.toString() + '" title="Kitty Balloon Birthday" ' +
      'style="width:100%;height:min(640px,82dvh);border:0;border-radius:24px;display:block"></iframe>';
  }
});
