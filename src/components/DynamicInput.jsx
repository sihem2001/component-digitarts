import React, { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { Typography, Box } from '@mui/material';

const DynamicInput = ({ value, label, onChange, language, type = "text", options }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [localValue, setLocalValue] = useState(value ?? '');

    useEffect(() => {
        setLocalValue(value ?? '');
    }, [value]);

    const handleClick = () => {
        setIsEditing(true);
    };

    const handleBlur = () => {
        setIsEditing(false);
        onChange(localValue);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleBlur();
        }
    };

    const typeChoice = () => {
        if (type === "text" || type === "number" || type === "date") {
            return (
                <TextField
                    type={type} 
                    autoFocus
                    fullWidth
                    label={label}
                    value={localValue}
                    onChange={(e) => setLocalValue(e.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    size="small"
                    margin="none"
                    variant="standard"
                    InputLabelProps={{
                    shrink: true,
                    style: {
                    fontFamily: language === 'ar' ? 'Cairo, Arial, Tahoma, sans-serif': 'Roboto, Arial, sans-serif'}
}}
                    sx={{
                        letterSpacing: '1px',
                        minWidth: '100px',
                        '& .MuiInputBase-root': {
                            transition: 'all 0.2s ease-in-out',
                            '&:before': {
                                borderBottomWidth: '1px',
                                transition: 'border-bottom-color 0.2s ease',
                            },
                            '&:after': {
                                borderBottomColor: '#555',
                                borderBottomWidth: '1px',
                                transform: 'scaleX(0)',
                                transition: 'transform 0.2s ease',
                            },
                            '&:hover:not(.Mui-disabled):before': {
                                borderBottomColor: '#555',
                                borderBottomWidth: '2px',
                                
                            },
                            '&.Mui-focused:after': {
                                transform: 'scaleX(1)',
                            }
                        },
                        '& .MuiInputBase-input': {
                            direction: language === 'ar' ? 'rtl' : 'ltr',
                            textAlign: language === 'ar' ? 'right' : 'left',
                            fontFamily: language === 'ar' ? 'Cairo, Arial, Tahoma, sans-serif' : 'Roboto, Arial, sans-serif',
                            fontSize: '13px',

                            lineHeight: '1.2',
                            color: '#333',
                            '&:focus': {
                                outline: 'none',
                            },
                        },
                        '& .MuiFormLabel-root': {
                            position: 'absolute',
                            top: '4px',
                            left: language === 'ar' ? 'auto' : '0',
                            right: language === 'ar' ? '0' : 'auto',
                            transformOrigin: language === 'ar' ? 'top right' : 'top left',
                            fontFamily: language === 'ar' ? 'Cairo, Arial, Tahoma, sans-serif' : 'Roboto, Arial, sans-serif',
                            fontSize: '13px',
                            color: '#666',
                            fontWeight: 400,
                            transition: 'all 0.2s ease',
                            '&.Mui-focused': {
                                color: '#555',
                            },
                            '&.MuiInputLabel-shrink': {
                                transform: language === 'ar'
                                    ? 'translate(0, -1.5px) scale(0.75)'
                                    : 'translate(0, -1.5px) scale(0.75)',
                                transformOrigin: language === 'ar' ? 'top right' : 'top left',
                                fontSize: '13px',
                                fontWeight: 100,
                            }
                        },
                    }}
                />
            )
        }

        if (type === "autocomplete") {
            return (
                <Autocomplete
                    sx={{
                        width: '100%',
                        '& .MuiInputBase-root': {

                            width: '100%',
                        },
                        '& .MuiAutocomplete-inputRoot': {
                            '&:before': {
                                borderBottomColor: '#e0e0e0',
                                transition: 'border-bottom-color 0.2s ease',
                            },
                            '&:after': {
                                borderBottomColor: '#555',
                                borderBottomWidth: '2px',
                            },
                            '&:hover:not(.Mui-disabled):before': {
                                borderBottomColor: '#555',
                            },
                        }
                    }}
                    id="size-small-standard"
                    size="small"
                    value={value}
                    options={options}
                    onChange={(e, newValue) => {
                        setLocalValue(newValue);
                        onChange(newValue);
                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label={label}
                            size="small"
                        />
                    )}
                />
            )
        }
    }

    return (
        <Box
            sx={{
                minWidth: "200",      
                borderRadius: 1,
                transition: 'all 0.2s ease',
                display: 'flex',
                position:'relative',
                alignItems: 'center',
                '&:hover': !isEditing ? {
                    backgroundColor: '#f8f9fa',
                    cursor: 'pointer',
                } : {},
            }}
            onClick={!isEditing ? handleClick : undefined}
        >
            {isEditing ? (
                // pour que l'input ne depasse pas la taille de card 
                <Box sx={{ width: '50%'}} >
                    {typeChoice()}
                </Box>
            ) : (
                <Box
                    sx={{
                        borderBottom: !isEditing ? '1px solid #e0e0e0' : 'none', 
                        pb: !isEditing ? 1: 0, 
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        // Animation du divider au hover seulement en mode affichage
                        '&::after': !isEditing ? {
                            content: '""',
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '1px',
                            background: '#555',
                            transform: 'scaleX(0)',
                            transition: 'transform 0.2s ease',
                        } : {},
                        '&:hover::after': !isEditing ? {
                            transform: 'scaleX(1)',
                        } : {},
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{
                            fontFamily: language === 'ar' ? 'Cairo, Arial, Tahoma, sans-serif' : 'Roboto, Arial, sans-serif',
                            direction: language === 'ar' ? 'rtl' : 'ltr',
                            textAlign: language === 'ar' ? 'right' : 'left',
                            fontSize: '10px',
                            fontWeight: 100,
                            color: '#666',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                        }}
                    >
                        {label}
                    </Typography>

                    <Typography
                        sx={{
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            direction: language === 'ar' ? 'rtl' : 'ltr',
                            textAlign: language === 'ar' ? 'right' : 'left',
                            fontFamily: language === 'ar' ? 'Cairo, Arial, Tahoma, sans-serif' : 'Roboto, Arial, sans-serif',
                            lineHeight: 1,
                            fontSize: '10px',
                            fontWeight: 200,
                            color: value ? '#333' : '#999',
                            py: 0.5,
                            transition: 'color 0.2s ease',
                            '&:hover': {
                                color: value ? '#555' : '#666',
                            }
                        }}
                    >
                        {value || '—'}
                    </Typography>
                </Box>
            )}
        </Box>
    );
}

export default DynamicInput;