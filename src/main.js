import { Nav } from "./components/nav.js";
import { Footer } from "./components/footer.js";
import { Card } from "./components/card.js";
import "./style.css";
import users from "./users.json";

const app = document.getElementById("app");

app.innerHTML = `
  ${Nav()}
  <div id="cards-container"></div>
  ${Footer()}
`;

document.getElementById("cards-container").innerHTML = users
  .map((user) => Card(user))
  .join("");
