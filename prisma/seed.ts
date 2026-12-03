import { prisma } from '../src/config/banco';

const jogos = [
    { titulo: 'The Legend of Zelda: Tears of the Kingdom', plataforma: 'Nintendo Switch', preco: 349.9, dataLancamento: new Date('2023-05-12'), estoque: 12 },
    { titulo: 'Elden Ring', plataforma: 'PlayStation 5', preco: 249.9, dataLancamento: new Date('2022-02-25'), estoque: 8 },
    { titulo: 'Elden Ring', plataforma: 'PC', preco: 229.9, dataLancamento: new Date('2022-02-25'), estoque: 5 },
    { titulo: 'God of War Ragnarök', plataforma: 'PlayStation 5', preco: 299.9, dataLancamento: new Date('2022-11-09'), estoque: 7 },
    { titulo: 'Hades', plataforma: 'PC', preco: 73.99, dataLancamento: new Date('2020-09-17'), estoque: 20 },
    { titulo: 'Hollow Knight', plataforma: 'Nintendo Switch', preco: 46.99, dataLancamento: new Date('2018-06-12'), estoque: 15 },
    { titulo: 'Forza Horizon 5', plataforma: 'Xbox Series X', preco: 249, dataLancamento: new Date('2021-11-09'), estoque: 6 },
    { titulo: 'Stardew Valley', plataforma: 'PC', preco: 24.99, dataLancamento: new Date('2016-02-26'), estoque: 30 },
    { titulo: "Baldur's Gate 3", plataforma: 'PC', preco: 199.99, dataLancamento: new Date('2023-08-03'), estoque: 9 },
    { titulo: 'Super Mario Odyssey', plataforma: 'Nintendo Switch', preco: 299, dataLancamento: new Date('2017-10-27'), estoque: 4 },
    { titulo: 'Cyberpunk 2077', plataforma: 'Xbox Series X', preco: 199.9, dataLancamento: new Date('2020-12-10'), estoque: 3 },
    { titulo: 'Celeste', plataforma: 'PC', preco: 59.99, dataLancamento: new Date('2018-01-25'), estoque: 0 },
];
async function semear(): Promise<void> {
    await prisma.jogo.deleteMany();                              // começa do zero
    await prisma.jogo.createMany({ data: jogos });
    console.log(`${jogos.length} jogos cadastrados.`);
}
semear()
    .catch((erro) => {
        console.error(erro);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
