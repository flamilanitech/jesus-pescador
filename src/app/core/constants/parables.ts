import { environment } from "@env/environment.development";

export interface Parable {
  title: string;
  reference: string;
  api: string;
  image?: string;
  sourceImg?: string;
}

export const PARABLES: Parable[] = [
  { title: 'O mordomo infiel (ou administrador desonesto)', reference: 'Lucas 16:1-9', api: 'https://bible-api.com/Lucas%2016%3A1-9?translation=almeida', image: 'assets/imagens/parables/parabola-mordomo.jpg', sourceImg: 'https://www.bibliaon.com/parabola_do_mordomo_infiel/' },
  { title: 'O amigo importuno', reference: 'Lucas 11:5-8', api: 'https://bible-api.com/Lucas%2011%3A5-8?translation=almeida' },
  { title: 'As bodas ou o Banquete de casamento', reference: 'Mateus 22:1-14', api: 'https://bible-api.com/Mateus%2022%3A1-14?translation=almeida' },
  { title: 'O bom samaritano', reference: 'Lucas 10:29-37', api: 'https://bible-api.com/Lucas%2010%3A29-37?translation=almeida' },
  { title: 'A casa vazia', reference: 'Mateus 12:43-45', api: 'https://bible-api.com/Mateus%2012%3A43-45?translation=almeida' },
  { title: 'Coisas novas e velhas', reference: 'Mateus 13:51-52', api: 'https://bible-api.com/Mateus%2013%3A51-52?translation=almeida' },
  { title: 'O construtor de uma torre', reference: 'Lucas 14:28-30', api: 'https://bible-api.com/Lucas%2014%3A28-30?translation=almeida' },
  { title: 'O credor incompassivo', reference: 'Mateus 18:23-35', api: 'https://bible-api.com/Mateus%2018%3A23-35?translation=almeida' },
  { title: 'O dever dos servos', reference: 'Lucas 17:7-10', api: 'https://bible-api.com/Lucas%2017%3A7-10?translation=almeida' },
  { title: 'As dez virgens', reference: 'Mateus 25:1-13', api: 'https://bible-api.com/Mateus%2025%3A1-13?translation=almeida' },
  { title: 'Os dois alicerces', reference: 'Mateus 7:24-27', api: 'https://bible-api.com/Mateus%207%3A24-27?translation=almeida' },
  { title: 'Os dois devedores', reference: 'Lucas 7:40-43', api: 'https://bible-api.com/Lucas%207%3A40-43?translation=almeida' },
  { title: 'Os dois filhos', reference: 'Mateus 21:28-32', api: 'https://bible-api.com/Mateus%2021%3A28-32?translation=almeida' },
  { title: 'A dracma perdida', reference: 'Lucas 15:8-10', api: 'https://bible-api.com/Lucas%2015%3A8-10?translation=almeida' },
  { title: 'O fariseu e o publicano', reference: 'Lucas 18:9-14', api: 'https://bible-api.com/Lucas%2018%3A9-14?translation=almeida' },
  { title: 'O fermento', reference: 'Mateus 13:33', api: 'https://bible-api.com/Mateus%2013%3A33?translation=almeida' },
  { title: 'A figueira', reference: 'Mateus 24:32-33', api: 'https://bible-api.com/Mateus%2024%3A32-33?translation=almeida' },
  { title: 'A figueira estéril', reference: 'Lucas 13:6-9', api: 'https://bible-api.com/Lucas%2013%3A6-9?translation=almeida' },
  { title: 'A porta estreita', reference: 'Lucas 13:22-30', api: 'https://bible-api.com/Lucas%2013%3A22-30?translation=almeida' },
  { title: 'O filho pródigo', reference: 'Lucas 15:11-32', api: 'https://bible-api.com/Lucas%2015%3A11-32?translation=almeida' },
  { title: 'A grande ceia', reference: 'Lucas 14:15-24', api: 'https://bible-api.com/Lucas%2014%3A15-24?translation=almeida' },
  { title: 'Jejum e casamento', reference: 'Lucas 5:33-35', api: 'https://bible-api.com/Lucas%205%3A33-35?translation=almeida' },
  { title: 'O joio e o Trigo', reference: 'Mateus 13:24-30,36-43', api: 'https://bible-api.com/Mateus%2013%3A24-30%2C36-43?translation=almeida' },
  { title: 'O juiz iníquo', reference: 'Lucas 18:1-8', api: 'https://bible-api.com/Lucas%2018%3A1-8?translation=almeida' },
  { title: 'Os lavradores maus', reference: 'Mateus 21:33-46', api: 'https://bible-api.com/Mateus%2021%3A33-46?translation=almeida' },
  { title: 'Os meninos na praça', reference: 'Mateus 11:16-19', api: 'https://bible-api.com/Mateus%2011%3A16-19?translation=almeida' },
  { title: 'A ovelha perdida', reference: 'Lucas 15:3-7', api: 'https://bible-api.com/Lucas%2015%3A3-7?translation=almeida' },
  { title: 'O pai vigilante', reference: 'Mateus 24:42-44', api: 'https://bible-api.com/Mateus%2024%3A42-44?translation=almeida' },
  { title: 'A pedra rejeitada', reference: 'Mateus 21:42-44', api: 'https://bible-api.com/Mateus%2021%3A42-44?translation=almeida' },
  { title: 'A pérola de grande valor', reference: 'Mateus 13:45-46', api: 'https://bible-api.com/Mateus%2013%3A45-46?translation=almeida' },
  { title: 'Os primeiros lugares', reference: 'Lucas 14:7-11', api: 'https://bible-api.com/Lucas%2014%3A7-11?translation=almeida' },
  { title: 'A rede', reference: 'Mateus 13:47-50', api: 'https://bible-api.com/Mateus%2013%3A47-50?translation=almeida' },
  { title: 'O rei que vai para a guerra', reference: 'Lucas 14:31-32', api: 'https://bible-api.com/Lucas%2014%3A31-32?translation=almeida' },
  { title: 'O remendo com pano novo', reference: 'Lucas 5:36', api: 'https://bible-api.com/Lucas%205%3A36?translation=almeida' },
  { title: 'O rico e Lázaro', reference: 'Lucas 16:19-31', api: 'https://bible-api.com/Lucas%2016%3A19-31?translation=almeida' },
  { title: 'O rico avarento', reference: 'Lucas 12:16-21', api: 'https://bible-api.com/Lucas%2012%3A16-21?translation=almeida' },
  { title: 'O servo fiel e prudente', reference: 'Lucas 12:42-48', api: 'https://bible-api.com/Lucas%2012%3A42-48?translation=almeida' },
  { title: 'O semeador', reference: 'Mateus 13:3-9;18-23', api: 'https://bible-api.com/Mateus%2013%3A3-9%3B18-23?translation=almeida' },
  { title: 'A semente', reference: 'Marcos 4:26-29', api: 'https://bible-api.com/Marcos%204%3A26-29?translation=almeida' },
  { title: 'A semente de mostarda', reference: 'Mateus 13:31-32', api: 'https://bible-api.com/Mateus%2013%3A31-32?translation=almeida' },
  { title: 'O servo fiel', reference: 'Mateus 24:45-51', api: 'https://bible-api.com/Mateus%2024%3A45-51?translation=almeida' },
  { title: 'Os servos vigilantes', reference: 'Marcos 13:33-37', api: 'https://bible-api.com/Marcos%2013%3A33-37?translation=almeida' },
  { title: 'Os talentos', reference: 'Mateus 25:14-30', api: 'https://bible-api.com/Mateus%2025%3A14-30?translation=almeida' },
  { title: 'O tesouro escondido', reference: 'Mateus 13:44', api: 'https://bible-api.com/Mateus%2013%3A44?translation=almeida' },
  { title: 'Os trabalhadores da vinha', reference: 'Mateus 20:1-16', api: 'https://bible-api.com/Mateus%2020%3A1-16?translation=almeida' },
  { title: 'O vinho e os odres', reference: 'Lucas 5:37', api: 'https://bible-api.com/Lucas%205%3A37?translation=almeida' },
  { title: 'O grão de mostarda', reference: 'Lucas 13:18-19', api: 'https://bible-api.com/Lucas%2013%3A18-19?translation=almeida' },
  { title: 'O jovem rico', reference: 'Marcos 10:17-31', api: 'https://bible-api.com/Marcos%2010%3A17-31?translation=almeida' },
  { title: 'Vinhateiros maus', reference: 'Mateus 21:33-46', api: 'https://bible-api.com/Mateus%2021%3A33-46?translation=almeida' },
  { title: 'O servo vigilante', reference: 'Lucas 12:35-40', api: 'https://bible-api.com/Lucas%2012%3A35-40?translation=almeida' },
  { title: 'A videira e os ramos', reference: 'João 15:1-12', api: 'https://bible-api.com/Jo%C3%A3o%2015%3A1-12?translation=almeida' }
];
