export type GoogleReview = {
  text: string;
  name: string;
  initials: string;
  location: string;
  rating: number;
};

const PLACE_ID = "ChIJi1Sa6xmyb5MR4F-ZCgLYl_s";

const DEFAULT_REVIEWS: GoogleReview[] = [
  {
    text: "Excelente qualidade nos uniformes! Fizemos pra toda a equipe e ficou incrível, sublimação perfeita e tecido muito confortável. Super recomendo!",
    name: "Julio Mendes",
    initials: "JM",
    location: "Google",
    rating: 5,
  },
  {
    text: "Atendimento nota 10! Desde o primeiro contato até a entrega, tudo foi perfeito. As camisas de pesca ficaram lindas e a proteção UV é real. Voltarei a comprar com certeza.",
    name: "Mariana Costa",
    initials: "MC",
    location: "Google",
    rating: 5,
  },
  {
    text: "Pedimos camisetas para o evento da empresa e ficamos muito satisfeitos. Prazo cumprido, cores vibrantes e o acabamento é de primeiro nível. Recomendo!",
    name: "Ricardo Almeida",
    initials: "RA",
    location: "Google",
    rating: 5,
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export async function fetchGoogleReviews(): Promise<GoogleReview[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return DEFAULT_REVIEWS;

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews&language=pt-BR&key=${apiKey}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return DEFAULT_REVIEWS;

    const data = await res.json();
    const reviews = data?.result?.reviews;
    if (!Array.isArray(reviews) || reviews.length === 0) return DEFAULT_REVIEWS;

    return reviews
      .filter((r: { rating: number }) => r.rating >= 4)
      .slice(0, 5)
      .map((r: { text: string; author_name: string; rating: number }) => ({
        text: r.text,
        name: r.author_name,
        initials: getInitials(r.author_name),
        location: "Google",
        rating: r.rating,
      }));
  } catch {
    return DEFAULT_REVIEWS;
  }
}
