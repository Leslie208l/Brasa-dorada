import labrasaImg from '../../imagenes/labrasa.png';
import costillasImg from '../../imagenes/costillas.png';
import SalmónImg from '../../imagenes/Salmón.jpg';
import polloImg from '../../imagenes/pollo.jpg'
import pastaImg from '../../imagenes/pasta.jpg';
import coctelImg from '../../imagenes/coctel.jpg';
import flan2Img from '../../imagenes/flan2.png';





export const menuCategories = [
  { id: 'entradas', label: 'Entradas' },
  { id: 'principales', label: 'Principales' },
  { id: 'postres', label: 'Postres' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const menuItems = {
  entradas: [
    { num: '01', name: 'Ceviche de camarón norteño', price: '$185', desc: 'Camarón fresco, limón amarillo, chile serrano, cilantro y aguacate cremoso' },
    { num: '02', name: 'Tostada de atún', price: '$210', desc: 'Atún sellado, mayonesa de chipotle, microgreens y ajonjolí negro', badge: 'Popular' },
    { num: '03', name: 'Sopa de elote', price: '$145', desc: 'Elote de temporada, crema ácida artesanal, chile de árbol y totopos' },
    { num: '04', name: 'Chorizo artesanal', price: '$165', desc: 'Chorizo de res duranguense, frijoles negros y tostadas de maíz azul' },
    { num: '05', name: 'Tabla de quesos', price: '$280', desc: 'Selección de quesos artesanales del norte, miel de abeja y nueces' },
    { num: '06', name: 'Guacamole de molcajete', price: '$155', desc: 'Aguacate Hass, jitomate asado, cebolla morada y chicharrón de cerdo' },
  ],
  principales: [
    { num: '01', name: 'Rib eye a Brasa Dorada', price: '$680', desc: 'Rib eye de 400g, mantequilla de hierbas, papas rústicas y ensalada de la casa', badge: 'Firma' },
    { num: '02', name: 'Birria de res estilo Brasa Dorada', price: '$320', desc: 'Res braseada 12 horas, consomé reducido, cebolla morada y tortillas de maíz' },
    { num: '03', name: 'Salmón con mole verde', price: '$390', desc: 'Salmón de aguas frías, mole verde de pepita, arroz negro y verduras rostizadas' },
    { num: '04', name: 'Pollo en adobo rojo', price: '$285', desc: 'Pollo de rancho, adobo de chiles secos, elotes y frijoles bayos' },
    { num: '05', name: 'Pasta de huitlacoche', price: '$260', desc: 'Pasta artesanal, salsa de huitlacoche, queso cotija y epazote fresco' },
    { num: '06', name: 'Costilla corta glaseada', price: '$520', desc: 'Short rib 48h, glaseado de piloncillo y chile, puré de camote y jus natural' },
  ],
  postres: [
    { num: '01', name: 'Flan de vainilla mexicana', price: '$115', desc: 'Flan artesanal con vainilla de Papantla, caramelo oscuro y crema chantilly', badge: 'Popular' },
    { num: '02', name: 'Churros con chocolate', price: '$95', desc: 'Churros crujientes, chocolate caliente de Oaxaca y cajeta de cabra' },
    { num: '03', name: 'Tarta de queso y cajeta', price: '$130', desc: 'Base de galleta artesanal, queso crema local, cajeta de nuez y frambuesas' },
    { num: '04', name: 'Helado de mango con chile', price: '$85', desc: 'Helado artesanal de mango manila, polvo de chile piquín y limón' },
  ],
  bebidas: [
    { num: '01', name: 'Agua fresca del día', price: '$55', desc: 'Preparada con fruta de temporada y poca azúcar. Pregunta al mesero' },
    { num: '02', name: 'Michelada artesanal', price: '$110', desc: 'Cerveza artesanal local, clamato casero, limón, chile y sal de gusano', badge: 'Firma' },
    { num: '03', name: 'Mezcal de la casa', price: '$140', desc: 'Mezcal artesanal de Durango, sal de gusano y naranja' },
    { num: '04', name: 'Vino de la carta', price: '$90+', desc: 'Selección de vinos de Baja California y Valle de Guadalupe por copa' },
    { num: '05', name: 'Café de olla', price: '$60', desc: 'Café de Chiapas, canela y piloncillo. Estilo tradicional mexicano' },
    { num: '06', name: 'Cóctel de temporada', price: '$145', desc: 'Pregunta a tu mesero por nuestra propuesta del momento con ingredientes frescos' },
  ],
};

export const galleryItems = [
  { image: costillasImg, alt: 'costillas', cls: 'gc1', large: true },
  { image: SalmónImg, alt: 'Salmón', cls: 'gc2' },
  { image: polloImg, alt: 'pollo', cls: 'gc3' },
  { image: pastaImg, alt: 'pasta', cls: 'gc4' },
  { image: coctelImg, alt: 'coctel', cls: 'gc5' },
  { image: flan2Img, alt: 'flan', cls: 'gc6' },
];

export const stats = [
  { num: '25+', label: 'Años de historia' },
  { num: '12', label: 'Productores locales' },
  { num: '4', label: 'Menús de temporada' },
  { num: '★ 4.9', label: 'Calificación promedio' },
];

export const contactInfo = [
  { icon: '🕐', title: 'Horarios', detail: 'Lun–Vie: 1:00 PM – 11:00 PM\nSáb–Dom: 12:00 PM – 12:00 AM' },
  { icon: '📍', title: 'Ubicación', detail: 'Av. Constitución 450, Centro\nDurango, Dgo. 34000' },
  { icon: '📞', title: 'Teléfono', detail: '+52 618 221 99 85' },
  { icon: '✉', title: 'Correo', detail: 'lesliesosa080305@gmail.com' },
];
