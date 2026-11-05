const FULL = { tall: 1100, wide: 1400, square: 1000 };
const SMALL = { tall: 560, wide: 800, square: 560 };

export function responsiveImg(item, sizes) {
  const props = { src: item.image };
  if (item.thumb) {
    props.srcSet = `${item.thumb} ${SMALL[item.size] ?? 560}w, ${item.image} ${FULL[item.size] ?? 1000}w`;
    props.sizes = sizes;
  }
  return props;
}
