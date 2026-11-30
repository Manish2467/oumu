// Photos chosen in the Canva design (Pexels). Size/compression params keep downloads small.
const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const heroImage = px(38393808, 2200);
export const tradeImage = px(14801547, 1400);
export const galleryImages = {
  sea: px(37828492, 900),
  port: px(24702864, 900),
  road: px(9754798, 900),
};
