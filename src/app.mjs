// src/app.mjs

export const handler = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "¡UUID generado con ES6!",
    }),
  };
};
