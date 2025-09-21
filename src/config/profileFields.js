export const getGeneralInfoFields = (user, language = 'fr') => {
  if (language === 'ar') {
    return [
      { label: 'Nom', value: `${user.civil.nomAr}`, type: 'text' },
      { label: 'Prénom', value: `${user.civil.prenomAr}`, type: 'text' },
      { label: 'Adresse', value: `${user.civil.addressAr}`, type: 'text' },
      {
        label: 'Sexe',
        value: user.civil.sexe,
        type: 'autocomplete',
        options: ['Homme', 'Femme', 'Autre'],
      },

      { label: 'code postal ', value: user.civil.birthCom, type: 'number' },
      { label: 'NIN', value: user.civil.nin, type: 'number' },

      // {
      //   label: 'Situation familiale',
      //   value: user.civil.situationF,
      //   type: 'autocomplete',
      //   options: ['Celibataire', 'Marié ', 'Divorcé', 'Veuf'],
      // },

      { label: 'Date de naissance', value: user.civil.birthday, type: 'date' },
      { label: 'Numéro acte de naissance', value: user.civil.birthActnum, type: 'number' },
      { label: 'Commune de naissance', value: user.civil.birthComName, type: 'text' },
      { label: 'Prénom de père ', value: user.civil.fatherAr, type: 'text' },
      { label: 'Nom et Prénom de la mère ', value: user.civil.motherAr, type: 'text' },
      {
        label: 'Situation familiale',
        value: user.civil.situationF,
        type: 'autocomplete',
        options: ['Celibataire', 'Marié ', 'Divorcé', 'Veuf'],
      },
      { label: 'date de mariage ', value: user.civil.dateMariage, type: 'date' },
      { label: 'Nom et Prénom du conjoit', value: user.civil.conjoint, type: 'text' },

      { label: 'Date de CIN ', value: user.civil.cinDate, type: 'date' },
      { label: '(CIN)', value: user.civil.cin, type: 'number' },
      { label: 'CIN commune ', value: user.civil.cinComName, type: 'text' },
      { label: 'Code commune', value: user.civil.cinCom, type: 'number' },
      { label: 'Wilaya du CIN ', value: user.civil.cinWillName, type: 'text' },
      { label: 'Code du wilaya', value: user.civil.cinWillCode, type: 'number' },
    ];
  }

  return [
    { label: 'Nom', value: `${user.civil.nom}`, type: 'text' },
    { label: 'Prénom', value: `${user.civil.prenom}`, type: 'text' },
    { label: 'Adresse', value: `${user.civil.address} ${user.civil.wilayaCode}`, type: 'text' },
    {
      label: 'Sexe',
      value: user.civil.sexe,
      type: 'autocomplete',
      options: ['Homme', 'Femme'],
    },

    { label: 'NIN', value: user.civil.nin, type: 'number' },
    { label: 'Code postal', value: user.civil.birthCom, type: 'number' },
    { label: 'Date de naissance', value: user.civil.birthday, type: 'date' },
    { label: 'Numéro acte de naissance', value: user.civil.birthActnum, type: 'number' },
    { label: 'Commune de naissance', value: user.civil.birthComName, type: 'text' },
    { label: 'Prénom du père', value: user.civil.father, type: 'text' },
    { label: 'Nom et prénom de la mère', value: user.civil.mother, type: 'text' },
    {
      label: 'Situation familiale',
      value: user.civil.situationF,
      type: 'autocomplete',
      options: ['Celibataire', 'Marié ', 'Divorcé', 'Veuf'],
    },
    { label: 'Date de mariage', value: user.civil.dateMariage, type: 'date' },
    { label: 'Nom et prénom du conjoint', value: user.civil.conjoint },

    { label: 'Date de CIN ', value: user.civil.cinDate, type: 'date' },
    { label: '(CIN)', value: user.civil.cin, type: 'number' },
    { label: 'CIN commune ', value: user.civil.cinComName, type: 'text' },
    { label: 'Code commune', value: user.civil.cinCom, type: 'number' },
    { label: 'Wilaya du CIN ', value: user.civil.cinWillName, type: 'text' },
    { label: 'Code du wilaya', value: user.civil.cinWillCode, type: 'number' },
  ];
};

export const getProfessionalInfoFields = (user) => [
  { label: "Nom de l'entreprise", value: user.professionel.companyName, type: 'text' },
  { label: 'Recruté', value: user.professionel.recruted, type: 'date' },
  {
    label: 'Département',
    value: user.professionel.depart,
    type: 'autocomplete',
    options: ['deprt1', 'dept2', 'deprt3', 'deprt4'],
  }, //select
  { label: 'Email', value: user.professionel.email },
  { label: 'Téléphone1', value: `${user.professionel.tel1}` },
  { label: 'Téléphone2', value: `${user.professionel.tel2}` },

  { label: 'Poste', value: user.professionel.postName, type: 'text' },
  {
    label: 'Contrat',
    value: user.professionel.contract,
    type: 'autocomplete',
    options: ['Contrat CDD', 'Contrat CDI', 'stage'],
  }, // select cdd cdi ...
  { label: 'Numéro de contrat', value: user.professionel.contractNumber, type: 'number' },
  {
    label: 'Dates debut de contrat',
    value: `${user.professionel.contractStart}`,
    type: 'date',
  },
  { label: 'Dates fin du contrat ', value: `${user.professionel.contractEnd}`, type: 'date' },

  { label: 'Salaire', value: `${user.professionel.salary} `, type: 'number' },
  { label: 'Panier', value: `${user.professionel.panier} `, type: 'number' },
  { label: 'Prime Transport', value: `${user.professionel.primeTransport} `, type: 'number' },
];

export const getCotisationBankFields = (user) => [
  { label: 'NSS', value: user.cotisation.nss, type: 'number' },
  { label: 'Date de Cot', value: user.cotisation.dateCotisation, type: 'date' },
  { label: 'Code Banque', value: user.banque.bank, type: 'number' },
  { label: 'Nom de la banque', value: user.banque.bankName, type: 'text' },
  { label: 'Num du compte', value: user.banque.bankAccount, type: 'text' },
];
