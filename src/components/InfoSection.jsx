import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Box, IconButton, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import DynamicInput from '../components/DynamicInput';

const IconsType = (title) => {
    if (title === 'Informations Générales' || title === 'المعلومات العامة') 
    return (
    <>
        <span className="mdi mdi-account-tie" style={{ paddingRight: '5px' }}></span>
        {title}
    </>
    );

    if (title === 'Professionnel')
    return (
    <>
        <span className="mdi mdi-briefcase-outline" style={{ paddingRight: '5px' }}></span>
        {title}
    </>
    );

    if (title === 'Cotisation || Banque')
    return (
    <>
        <span className="mdi mdi-bank-outline" style={{ paddingRight: '5px' }}></span>
        {title}
    </>
    );
};

const InfoSection = ({ title, fields, language, setLanguage, onFieldChange }) => {
const isGeneralInfo = title === 'Informations Générales' || title === 'المعلومات العامة';
const hasPagination = isGeneralInfo || title === "Professionnel";

const [page, setPage] = useState(0);
const [fieldsPerPage, setFieldsPerPage] = useState(fields.length);

const theme = useTheme();
const isXs = useMediaQuery(theme.breakpoints.only('xs'));  // pour detecter le mode xs , so we can add pagination depands on weidth 


// weidth depends on size 
const cardHeights = {
    xs: 280,
    sm: 290,
    md: 200,
    lg: 310,
};

const fieldRowHeight = 50;

  // use effect to calcul the size 
useEffect(() => {
    if (isXs && hasPagination) {
        setFieldsPerPage(Math.floor(cardHeights.xs / fieldRowHeight));
    } else if (hasPagination) {
        setFieldsPerPage(Math.ceil(fields.length / 2));
    } else {
      // pour la partie de bank 
        setFieldsPerPage(fields.length);
    }

    // retourn a l'etat initial
    setPage(0);
}, [isXs, fields.length, hasPagination]);

// calcule les pages pour faire la division
    const totalPages = Math.ceil(fields.length / fieldsPerPage);

    const paginatedFields = hasPagination
    ? fields.slice(page * fieldsPerPage, (page + 1) * fieldsPerPage)
    : fields;

return (
    <Card
        sx={{
            borderRadius: 4,
            boxShadow: 5,
            p: 1,
            height: isXs ? cardHeights.xs 
            : { sm: cardHeights.sm, md: cardHeights.md, lg: cardHeights.lg }, 
            overflow: 'hidden', 
        }}
    >
    <CardContent
        sx={{
            fontSize: '11px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: 'auto',
        }}
    >

{/* title avec les icons */}

    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
            {IconsType(title)}
        </Typography>

        {hasPagination && (
            // ce box pour afficher les icons de paginantion , avec la logique de pagination
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                size="small"
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                disabled={page === 0}
                >
                <span className="mdi mdi-chevron-left" style={{ fontSize: '18px' }}></span>
                </IconButton>

                <IconButton
                size="small"
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
                disabled={page >= totalPages - 1}
                >
                <span className="mdi mdi-chevron-right" style={{ fontSize: '18px' }}></span>
                </IconButton>
            </Box>
        )}

{/* la langue ARABE pour info generale */}
        {isGeneralInfo && (
            <Box  sx={{display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography
                variant="body1"
                onClick={() => setLanguage('ar')}
                sx={{
                    cursor: 'pointer',
                    color: language === 'ar' ? '#000' : '#666',
                    marginRight: 1,
                }}
                >
                عربية
                </Typography>

            <span className="mdi mdi-swap-horizontal" style={{ padding: '0 5px' }}></span>

                <Typography
                variant="body1"
                onClick={() => setLanguage('fr')}
                sx={{
                    cursor: 'pointer',
                    color: language === 'fr' ? '#000' : '#666',
                    marginRight: 1,
                }}
                >
                Français
                </Typography>
            </Box>
        )}
    </Box>

{/* inputs*/}
    <Grid container spacing={2} sx={{ flexGrow: 1 }}>
        {paginatedFields.map((field, index) => (
            <Grid   item xs={12}  sm={6}   md={4}  lg={4} key={index}  >
                <DynamicInput
                    label={field.label}
                    value={field.value}
                    onChange={(value) => onFieldChange(index, value)}
                    language={language}
                    type={field.type}
                    options={field.options || []}
                />
            </Grid>
        ))}
    </Grid>



</CardContent>
</Card>


);
};

export default InfoSection;

