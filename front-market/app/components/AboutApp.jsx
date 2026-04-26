const abouts = [
  {
    num: "58",
    text: "Филиалов по всей стране",
  },
  {
    num: "100+",
    text: "Товаров в каталоге, здесь у меня пока мало",
  },
  {
    num: "4688",
    text: "Покупателей",
  },
  {
    num: "12",
    text: "Часов доставка по городам",
  },
];

export default function AboutApp() {
  return (
    <section className="about">
      <div className="container">
        <div className="about_title">О &quot;Гаджетариуме&quot; в цифрах</div>
        <div className="about_wrapper">
          {abouts.map((about, i) => (
            <div key={i} className="about_item">
              <div className="about_num">{about.num}</div>
              <div className="about_text">{about.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
