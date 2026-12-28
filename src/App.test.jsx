import { afterEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within
} from "@testing-library/react";

import "@testing-library/jest-dom/vitest";
import App from "./App.jsx";

// Nettoyer la page après chaque test
afterEach(() => {
  cleanup();
});

describe("Espace serveur", () => {

  it("affiche les commandes reçues", () => {
    render(<App />);

    expect(screen.getByText("Pizza Margherita")).toBeInTheDocument();
    expect(screen.getByText("Burger maison")).toBeInTheDocument();
  });

  it("confirme une commande en attente", () => {
    render(<App />);

    const cartes = document.querySelectorAll(".order-card");
    const carte = cartes[0];

    fireEvent.click(
      within(carte).getByRole("button", {
        name: "Confirmer la commande"
      })
    );

    expect(
      within(carte).getByRole("button", {
        name: "✓ Commande confirmée"
      })
    ).toBeDisabled();
  });

  it("filtre les commandes en attente", () => {
    render(<App />);

    const filtre = document.querySelectorAll(".filters .filter")[1];

    fireEvent.click(filtre);

    const cartes = document.querySelectorAll(".order-card");

    expect(cartes).toHaveLength(2);
    expect(screen.queryByText("Table 1")).not.toBeInTheDocument();
  });

});