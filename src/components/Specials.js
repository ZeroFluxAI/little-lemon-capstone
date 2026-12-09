import greekSalad from "../images/greek-salad.svg";
import bruschetta from "../images/bruschetta.svg";
import lemonDessert from "../images/lemon-dessert.svg";

const specials = [
  {
    name: "Greek Salad",
    price: "$12.99",
    description:
      "Crisp lettuce, peppers, olives, and Chicago-style feta cheese garnished with crunchy garlic croutons.",
    image: greekSalad,
  },
  {
    name: "Bruschetta",
    price: "$7.99",
    description:
      "Grilled bread smeared with garlic and seasoned with salt, olive oil, and fresh basil.",
    image: bruschetta,
  },
  {
    name: "Lemon Dessert",
    price: "$6.50",
    description:
      "Straight from grandma's recipe book, every last ingredient is sourced locally for bright citrus flavor.",
    image: lemonDessert,
  },
];

function Specials() {
  return (
    <section id="specials" className="specials-section" aria-labelledby="specials-heading">
      <div className="container">
        <div className="specials-header">
          <h2 id="specials-heading" className="section-title">
            This Week&apos;s Specials
          </h2>
        </div>

        <div className="specials-grid">
          {specials.map((dish) => (
            <article key={dish.name} className="dish-card">
              <img src={dish.image} alt={dish.name} />
              <div className="dish-body">
                <div className="dish-top">
                  <h3 className="dish-title">{dish.name}</h3>
                  <span className="dish-price">{dish.price}</span>
                </div>
                <p>{dish.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;
