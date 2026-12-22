'use strict';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function fitTextSize(text, width, maxSize) {
  const characters = Math.max(1, text.length);
  return Math.max(1, Math.min(maxSize, Math.floor((width - 48) / (characters * 1.1))));
}

function createProceduralLayout(width, height, duration) {
  const firstSize = width * 0.22;
  const secondSize = width * 0.17;
  const firstMaxX = width - firstSize;
  const secondMaxX = width - secondSize;

  return [
    {
      x: `mod(t*190\\,${firstMaxX})`,
      y: `max(0\\,min(${height - firstSize}\\,${height * 0.24}+sin(t*1.7)*${height * 0.025}))`,
      w: firstSize,
      h: firstSize,
      at(time) {
        return {
          x: (time * 190) % firstMaxX,
          y: clamp(height * 0.24 + Math.sin(time * 1.7) * height * 0.025, 0, height - firstSize),
          w: firstSize,
          h: firstSize
        };
      }
    },
    {
      x: `${secondMaxX}-mod(t*245\\,${secondMaxX})`,
      y: `max(0\\,min(${height - secondSize}\\,${height * 0.48}+cos(t*1.3)*${height * 0.04}))`,
      w: secondSize,
      h: secondSize,
      at(time) {
        return {
          x: secondMaxX - ((time * 245) % secondMaxX),
          y: clamp(height * 0.48 + Math.cos(time * 1.3) * height * 0.04, 0, height - secondSize),
          w: secondSize,
          h: secondSize
        };
      }
    },
    {
      x: String(width / 2 - 45),
      y: `max(0\\,min(${height - 90}\\,${height * 0.7}-abs(sin(t*2.4))*${height * 0.12}))`,
      w: 90,
      h: 90,
      at(time) {
        return {
          x: width / 2 - 45,
          y: clamp(height * 0.7 - Math.abs(Math.sin(time * 2.4)) * height * 0.12, 0, height - 90),
          w: 90,
          h: 90
        };
      }
    },
    {
      x: '0',
      y: String(height * 0.91),
      w: String(width),
      h: 5,
      at() {
        return { x: 0, y: height * 0.91, w: width, h: 5 };
      }
    },
    {
      x: '0',
      y: String(height * 0.91),
      w: `max(1\\,min(${width}\\,${width}*t/${duration}))`,
      h: 5,
      at(time) {
        return {
          x: 0,
          y: height * 0.91,
          w: clamp(width * time / duration, 1, width),
          h: 5
        };
      }
    }
  ];
}

function createDrawboxFilters(width, height, duration, palette) {
  return createProceduralLayout(width, height, duration).map((box, index) => {
    const color = [palette.a, palette.b, palette.c, 'white@0.18', palette.a][index];
    return `drawbox=x='${box.x}':y='${box.y}':w='${box.w}':h='${box.h}':color=${color}:t=fill`;
  });
}

module.exports = { createProceduralLayout, createDrawboxFilters, fitTextSize };
