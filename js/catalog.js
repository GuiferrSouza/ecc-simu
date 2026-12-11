// SITE CATALOG: subjects and simulators are registered here.
//
// To add a new simulator:
//   1. create the folder  simulators/simulator-name/  (index.html + its own js files)
//   2. add an item to the "simulators" list of the matching subject
//
// To add a new subject, copy one { id, acronym, ... } block below.
// (The text values are shown on the page, so they stay in Portuguese.)

const CATALOG = [
  {
    id: 'ecc',
    acronym: 'ECC',
    name: 'Estrutura na Construção Civil',
    description: 'Como vãos, cargas e seções influenciam o comportamento das estruturas.',
    simulators: [
      {
        number: '01',
        title: 'Influência do vão e da carga',
        summary: 'Viga biapoiada com carga central: veja como vão, carga e altura da seção alteram a flecha.',
        url: 'simulators/simply-supported-beam/index.html'
      }
    ]
  }
];
