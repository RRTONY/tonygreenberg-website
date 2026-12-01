import "server-only";

// The example placeholders the Manus app's Data Entry page (client/src/pages/DataEntry.tsx, route
// "/add") showed. Some name real holdings, so they stay on the server and reach the form as props.

export const addPlaceholders = {
  artTitle: "e.g., CryptoPunk #7804",
  artArtist: "e.g., Larva Labs",
  artLocation: "e.g., The Monastery, Puerto Rico",
};

export type AddPlaceholders = typeof addPlaceholders;
