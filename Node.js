const DB_URL = "https://universal-portal-108b7-default-rtdb.europe-west1.firebasedatabase.app";

async function updateMarketItem(key, data) {
  if (!data || !data.price || !data.title) {
    throw new Error("Маълумот тўлиқ эмас, ёзиш бекор қилинди");
  }

  const res = await fetch(`${DB_URL}/market_prices/${key}.json`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error(`Firebase хатоси: ${res.status}`);
  }

  return await res.json();
}

// Намуна: маълум бир маҳсулот нархи ва санасини янгилаш
updateMarketItem("bugdoy_rasmiy", {
  price: "3 371 543 сўм / тонна",
  updated: "2026-12-09"
})
  .then((result) => console.log("Янгиланди:", result))
  .catch((err) => console.error("Хато:", err.message));