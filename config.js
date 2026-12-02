// Almacén de votos (textdb.dev). Quien conozca esta URL puede leer y escribir: es de baja criticidad (ver README.md).
window.BACKEND = { url: "https://textdb.dev/api/data/bf2026-00451021fe8a97e34af0cb75c5876a91" };
// Puerta del panel (admin.html): hash PBKDF2-SHA256 de la contraseña. Barrera suave del lado del navegador.
window.ADMIN_AUTH = { salt: "d4be8086f09139d4670fd418", iter: 200000, hash: "85b8deeb5534bad6057e6b6e65f8dfa92be2deee353f26d309c74d2339312055" };
