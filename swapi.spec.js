const request = require('supertest');

const BASE_URL = 'https://swapi.info/api';

describe('Testes da API Star Wars (SWAPI) com Jest e Supertest', () => {

  it('Exemplo Roteiro: Deve recuperar informações de Luke Skywalker (People 1)', async () => {
    const resposta = await request(BASE_URL).get('/people/1');
    
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Luke Skywalker');
    // Validação da quantidade correta de veículos (2 veículos)
    expect(resposta.body.vehicles).toHaveLength(2); 
  });

  it('Exemplo Roteiro: Deve retornar 404 ao buscar uma pessoa inexistente (People 9999)', async () => {
    const resposta = await request(BASE_URL).get('/people/9999');
    
    expect(resposta.status).toBe(404);
  });

  // --- RECURSO: PLANETS (Planetas) ---
  it('1. Deve recuperar os dados do planeta Tatooine (Planet 1)', async () => {
    const resposta = await request(BASE_URL).get('/planets/1');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Tatooine');
    expect(resposta.body.climate).toBe('arid');
  });

  it('2. Deve recuperar os dados do planeta Alderaan (Planet 2)', async () => {
    const resposta = await request(BASE_URL).get('/planets/2');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Alderaan');
    expect(resposta.body.population).toBe('2000000000');
  });

  // --- RECURSO: STARSHIPS (Naves) ---
  it('3. Deve recuperar os dados da nave Millennium Falcon (Starship 10)', async () => {
    const resposta = await request(BASE_URL).get('/starships/10');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Millennium Falcon');
    expect(resposta.body.manufacturer).toContain('Corellian Engineering Corporation');
  });

  it('4. Deve recuperar os dados da nave Death Star (Starship 9)', async () => {
    const resposta = await request(BASE_URL).get('/starships/9');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Death Star');
    expect(resposta.body.starship_class).toBe('deep space mobile battle station');
  });

  // --- RECURSO: FILMS (Filmes) ---
  it('5. Deve recuperar os dados do primeiro filme lançado (Film 1 - A New Hope)', async () => {
    const resposta = await request(BASE_URL).get('/films/1');
    expect(resposta.status).toBe(200);
    expect(resposta.body.title).toBe('A New Hope');
    expect(resposta.body.episode_id).toBe(4); // Episódio IV
  });

  it('6. Deve recuperar os dados do filme The Empire Strikes Back (Film 2)', async () => {
    const resposta = await request(BASE_URL).get('/films/2');
    expect(resposta.status).toBe(200);
    expect(resposta.body.title).toBe('The Empire Strikes Back');
    expect(resposta.body.director).toBe('Irvin Kershner');
  });

  // --- RECURSO: VEHICLES (Veículos) ---
  it('7. Deve recuperar os dados do veículo Sandcrawler (Vehicle 4)', async () => {
    const resposta = await request(BASE_URL).get('/vehicles/4');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe('Sandcrawler');
    expect(resposta.body.passengers).toBe('30');
  });

  // --- RECURSO: SPECIES (Espécies) ---
  it('8. Deve recuperar os dados da espécie Yoda\'s species (Species 6)', async () => {
    const resposta = await request(BASE_URL).get('/species/6');
    expect(resposta.status).toBe(200);
    expect(resposta.body.name).toBe("Yoda's species");
    expect(resposta.body.language).toBe('Galactic Basic common');
  });

  // --- ROTAS INEXISTENTES / ERROS ---
  it('9. Deve retornar erro 404 ao pesquisar por uma rota inválida como /heroes', async () => {
    const resposta = await request(BASE_URL).get('/heroes');
    expect(resposta.status).toBe(404);
  });

  it('10. Deve retornar erro 404 ao buscar por uma nave que não existe (Starship 9999)', async () => {
    const resposta = await request(BASE_URL).get('/starships/9999');
    expect(resposta.status).toBe(404);
  });

});