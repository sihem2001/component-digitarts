import React, { useState, useEffect } from 'react';
import users from '../data/users.json';
import { Grid, Typography, Box} from '@mui/material';
import InfoSection from './InfoSection';


import { 
getGeneralInfoFields, 
getProfessionalInfoFields, 
getCotisationBankFields 
} from '../config/profileFields';

function Profile({ user }) {
    const [language, setLanguage] = useState('fr');


    if (!user) {
    return (
        <Typography variant="h6" sx={{ textAlign: 'center', mt: 4 }}>
        Aucun utilisateur sélectionné
        </Typography>
    );
}


const [generalInfoFields, setGeneralInfoFields] = useState(
    getGeneralInfoFields(user, language)
);
const [professionalInfoFields, setProfessionalInfoFields] = useState(
    getProfessionalInfoFields(user)
); 

const [ cotisationBankFields, setCotisationBankFields] = useState(
    getCotisationBankFields(user)
);
//

// la fonction pour faire les updates
const handleGeneralFieldChange = (index, newValue) => {
    const updatedFields = [...generalInfoFields];
    updatedFields[index].value = newValue;
    setGeneralInfoFields(updatedFields);
};

const handleProfessionalFieldChange = (index, newValue) => {
    const updatedFields = [...professionalInfoFields];
    updatedFields[index].value = newValue;
    setProfessionalInfoFields(updatedFields);
};

const handleCotisationFieldChange = (index, newValue) => {
    const updatedFields = [...cotisationBankFields];
    updatedFields[index].value = newValue;
    setCotisationBankFields(updatedFields);
};
// mettre a jour dans la langue arabe :   
    useEffect(() => {
    setGeneralInfoFields(getGeneralInfoFields(user, language)); }, [language]);


return (
    <div>
        <Typography variant="h4" sx={{ mb: 1, textAlign: 'center', color: 'primary.main' , fontWeight: 700, paddingBottom:'30px',letterSpacing: '1px', textShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        Profil de {user.civil.nom} {user.civil.prenom}
        </Typography>

    <Grid container spacing={2}  >

    <Grid item xs={8} md={9} lg={5}>
    <InfoSection
            title={language === 'fr' ? "Informations Générales" : "المعلومات العامة"} 
            fields={generalInfoFields}  
            language={language}
            setLanguage={setLanguage}
        // to updates values in database , or the origin file 
            onFieldChange={handleGeneralFieldChange}
    />
    </Grid>

    <Grid  item xs={8} md={9} lg={4}>
    <InfoSection
            title="Professionnel"
            fields={professionalInfoFields}
        // to updates values in database , or the origin file 
            onFieldChange={handleProfessionalFieldChange}
    />
    </Grid>

    <Grid item xs={8} md={9} lg={3}>
    <InfoSection
            title="Cotisation || Banque"
            fields={cotisationBankFields}
            
        // to updates values in database , or the origin file  maxWidth={100}
            onFieldChange={handleCotisationFieldChange}
    />
    </Grid>

    </Grid>
    </div>
    );
}

export default Profile;
