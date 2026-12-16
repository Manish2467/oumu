// Photos chosen in the Canva design (Pexels). Size/compression params keep downloads small.
const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const heroImage = px(38393808, 2200);
export const tradeImage = px(14801547, 1400);
export const galleryImages = {
  factory: px(17937671, 900), // Worker in factory (Pexels)
  inspect: px(36122949, 900), // Warehouse workers inspecting materials (Pexels)
  pack: px(39351270, 900), // Workers packaging goods in a factory (Pexels)
  port: px(24702864, 900),
  sea: px(37828492, 900),
  road: px(9754798, 900),
};

// Business-travel journey (Pexels).
export const travelStepImages = {
  enquire: px(3760604, 900), // Man on a phone call at a laptop
  paperwork: px(8441817, 900), // Hand signing documents
  fly: px(731217, 900), // Airplane wing above clouds
  fair: px(35138560, 900), // Trade show hall with attendees
  meet: px(8428059, 900), // Businessmen shaking hands
};
