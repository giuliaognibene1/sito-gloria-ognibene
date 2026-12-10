/* Menu di navigazione mobile */
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Apri il menu');
      menuToggle.textContent = '☰';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Apri il menu');
      menuToggle.textContent = '☰';
    }
  });
}


/* Popup delle aree di intervento */
const specialtyDialog = document.querySelector('.specialty-dialog');

if (specialtyDialog) {
  const dialogTitle = specialtyDialog.querySelector('#specialty-dialog-title');
  const dialogContent = specialtyDialog.querySelector('.specialty-dialog-content');
  const closeDialogButton = specialtyDialog.querySelector('.dialog-close');
  const dialogCta = specialtyDialog.querySelector('.specialty-dialog-cta');

  const specialtyDetails = [
    {
      title: 'Dimagrimento e perdita di peso',
      paragraphs: [
        'Ritrovare il proprio equilibrio, senza soluzioni drastiche.',
        'Il percorso di dimagrimento parte dalla conoscenza delle abitudini, delle esigenze individuali e degli obiettivi da raggiungere.',
        'Attraverso un piano nutrizionale personalizzato, l’obiettivo è favorire una perdita di peso graduale e sostenibile, imparando a gestire l’alimentazione con maggiore consapevolezza e senza rinunce eccessive.'
      ]
    },
    {
      title: 'Ricomposizione corporea',
      paragraphs: [
        'Migliorare il rapporto tra massa grassa e massa magra.',
        'La ricomposizione corporea è un percorso orientato al miglioramento della composizione del corpo, non semplicemente del numero indicato dalla bilancia.',
        'L’alimentazione viene adattata agli obiettivi individuali e allo stile di vita, con attenzione all’equilibrio nutrizionale e al supporto dell’attività fisica.'
      ]
    },
    {
      title: 'Patologie gastrointestinali',
      paragraphs: [
        'Prendersi cura dell’intestino anche attraverso l’alimentazione.',
        'Gonfiore, irregolarità intestinale e disturbi digestivi possono influenzare la qualità della vita quotidiana.',
        'Un’alimentazione adeguata può rappresentare un supporto nella gestione nutrizionale di diverse condizioni gastrointestinali. Il percorso viene costruito considerando la situazione individuale, la storia clinica e le eventuali indicazioni del medico.'
      ]
    },
    {
      title: 'Nutrizione femminile nelle varie fasi della vita',
      paragraphs: [
        'Un’alimentazione che accompagna i cambiamenti del corpo.',
        'Il corpo femminile attraversa diverse fasi, caratterizzate da cambiamenti fisiologici e ormonali che possono influenzare anche le esigenze nutrizionali.',
        'Un percorso personalizzato permette di adattare l’alimentazione alle necessità individuali, promuovendo benessere ed equilibrio nelle diverse fasi della vita.'
      ]
    },
    {
      title: 'Nutrizione sportiva',
      paragraphs: [
        'Nutrire il corpo per sostenere l’attività fisica.',
        'L’alimentazione svolge un ruolo importante nel supportare l’allenamento, il recupero e il raggiungimento degli obiettivi sportivi.',
        'Il piano nutrizionale viene adattato alla disciplina praticata, alla frequenza degli allenamenti e alle esigenze individuali, con attenzione all’apporto energetico e ai nutrienti necessari.'
      ]
    },
    {
      title: 'Nutrizione clinica',
      paragraphs: [
        'L’alimentazione come supporto al benessere e alla salute.',
        'In presenza di particolari condizioni fisiologiche o patologiche, l’alimentazione può richiedere un’attenzione specifica.',
        'Il percorso nutrizionale viene costruito sulla base delle esigenze individuali e della storia clinica, nel rispetto delle indicazioni mediche e con l’obiettivo di supportare lo stato nutrizionale e il benessere generale.'
      ]
    }
  ];

  document.querySelectorAll('[data-specialty]').forEach((button) => {
    button.addEventListener('click', () => {
      const detail = specialtyDetails[Number(button.dataset.specialty)];
      if (!detail) return;

      dialogTitle.textContent = detail.title;
      dialogContent.replaceChildren();

      detail.paragraphs.forEach((paragraph, index) => {
        const element = document.createElement('p');
        element.textContent = paragraph;
        if (index === 0) element.classList.add('specialty-dialog-lead');
        dialogContent.appendChild(element);
      });

      specialtyDialog.showModal();
      closeDialogButton.focus();
    });
  });

  closeDialogButton.addEventListener('click', () => specialtyDialog.close());

  specialtyDialog.addEventListener('click', (event) => {
    if (event.target === specialtyDialog) specialtyDialog.close();
  });

  dialogCta.addEventListener('click', () => specialtyDialog.close());
}
