// Builds the home page from CATALOG (catalog.js)

function simulatorCard(simulator) {
  return `
    <li>
      <a class="card" href="${simulator.url}">
        <span class="number">SIMULADOR ${simulator.number}</span>
        <h3>${simulator.title}</h3>
        <p>${simulator.summary}</p>
        <span class="open-link">Abrir simulador →</span>
      </a>
    </li>`;
}

function subjectSection(subject) {
  return `
    <section class="subject" aria-labelledby="subject-${subject.id}">
      <div class="subject-title">
        <span class="acronym">${subject.acronym}</span>
        <h2 id="subject-${subject.id}">${subject.name}</h2>
      </div>
      <p class="subject-description">${subject.description}</p>
      <ul class="cards">${subject.simulators.map(simulatorCard).join('')}</ul>
    </section>`;
}

$('catalog').innerHTML = CATALOG.map(subjectSection).join('');
