import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App.jsx";

describe("Espace serveur", () => {
  it("affiche les commandes reçues", () => {
    render(<App />);
    expect(screen.getByText("Table 3")).toBeInTheDocument();
    expect(screen.getByText("Pizza Margherita")).toBeInTheDocument();
  });

  it("confirme une commande en attente", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole("button", { name: "Confirmer la commande" })[0]);
    expect(screen.getAllByRole("button", { name: "✓ Commande confirmée" })).toHaveLength(2);
  });

  it("permet de filtrer les commandes en attente", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "En attente" }));
    expect(screen.getByText("Table 3")).toBeInTheDocument();
    expect(screen.queryByText("Table 1")).not.toBeInTheDocument();
  });
});