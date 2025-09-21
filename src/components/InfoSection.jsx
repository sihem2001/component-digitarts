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
const theme = useTheme();
const isXs = useMediaQuery(theme.breakpoints.only('xs'));
const [fieldsPerPage, setFieldsPerPage] = useState(fields.length);

// hauteurs de carte ajustees
const cardHeights = {
    xs: 450, // Réduit pour éviter le debordement
    sm: 400,
    md: 300,
    lg: 310,
};

// hauteur réservée pour le header (titre + pagination + langue)
const headerHeight = 80;

// hauteur approximative d'un champ (avec spacing)
const fieldRowHeight = 65; // Augmenter pour tenir compte du spacing

useEffect(() => {
    if (hasPagination) {
        if (isXs) {
            // calcul plus précis pour xs
            const availableHeight = cardHeights.xs - headerHeight;
            const maxFieldsPerPage = Math.floor(availableHeight / fieldRowHeight);
            // minimum 2 champs par page, maximum selon l'espace disponible
            setFieldsPerPage(Math.max(2, Math.min(maxFieldsPerPage, fields.length)));
        } else {
            // pour les autres tailles, diviser en 2 pages max
            setFieldsPerPage(Math.ceil(fields.length / 2));
        }
    } else {
        // pour la section banque, tous les champs
        setFieldsPerPage(fields.length);
    }
    setPage(0); // reset page quand fieldsPerPage change
}, [isXs, fields.length, hasPagination, headerHeight]);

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
            display: 'flex',
            flexDirection: 'column', // important pour la gestion de l'espace
        }}
    >
    <CardContent
        sx={{
            fontSize: '11px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%', // prend toute la hauteur disponible
            p: 1, // padding reduit pour plus d'espace
            '&:last-child': { pb: 1 }, // override du padding-bottom par défaut
        }}
    >

{/* Header: title avec les icons */}
    <Box 
        sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: isXs ? 1 : 2, // Margin reduite en xs
            flexShrink: 0, 
            minHeight: isXs ? '60px' : '70px', // hauteur fixe pour le header
        }}
    >
        <Typography variant="subtitle2" color="text.secondary">
            {IconsType(title)}
        </Typography>

        {hasPagination && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                    size="small"
                    onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                    disabled={page === 0}
                >
                    <span className="mdi mdi-chevron-left" style={{ fontSize: '18px' }}></span>
                </IconButton>

                {/* Indicateur de page */}
                <Typography variant="caption" sx={{ mx: 1, fontSize: '10px', color: '#999' }}>
                    {page + 1}/{totalPages}
                </Typography>

                <IconButton
                    size="small"
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
                    disabled={page >= totalPages - 1}
                >
                    <span className="mdi mdi-chevron-right" style={{ fontSize: '18px' }}></span>
                </IconButton>
            </Box>
        )}

        {/* Langue ARABE pour info generale */}
        {isGeneralInfo && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography
                    variant="body2" // taille reduite en xs
                    onClick={() => setLanguage('ar')}
                    sx={{
                        cursor: 'pointer',
                        color: language === 'ar' ? '#000' : '#666',
                        fontSize: isXs ? '12px' : '14px',
                    }}
                >
                    عربية
                </Typography>

                <span className="mdi mdi-swap-horizontal" style={{ padding: '0 2px', fontSize: '14px' }}></span>

                <Typography
                    variant="body2"
                    onClick={() => setLanguage('fr')}
                    sx={{
                        cursor: 'pointer',
                        color: language === 'fr' ? '#000' : '#666',
                        fontSize: isXs ? '12px' : '14px',
                    }}
                >
                    Français
                </Typography>
            </Box>
        )}
    </Box>

{/* Container des inputs avec hauteur flexible */}
    <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        <Grid 
            container 
            spacing={isXs ? 1 : 2} // spacing réduit en xs
            sx={{ 
                height: '100%',
                alignContent: 'flex-start', // aligne les éléments en haut
            }}
        >
            {paginatedFields.map((field, index) => (
                <Grid 
                    item 
                    xs={12} 
                    sm={6} 
                    md={4} 
                    lg={4} 
                    key={index}
                    sx={{
                        display: 'flex',
                        alignItems: 'stretch', // permet aux elements de s'etendre
                    }}
                >
                    <DynamicInput
                        label={field.label}
                        value={field.value}
                        onChange={(value) => onFieldChange(index + page * fieldsPerPage, value)}
                        language={language}
                        type={field.type}
                        options={field.options || []}
                    />
                </Grid>
            ))}
        </Grid>
    </Box>

</CardContent>
</Card>
);
};
export default InfoSection;