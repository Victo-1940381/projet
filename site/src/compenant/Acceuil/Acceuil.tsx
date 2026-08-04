import React, { useContext, useEffect } from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { LoginContext } from '../../contexte/loginContext';
import { useNavigate } from 'react-router-dom';

export default function Acceuil() {
   const navigate = useNavigate();
   const {isLoggedIn, isAdmin} = useContext(LoginContext);
      useEffect(() =>{
      if (!isLoggedIn) {
          navigate('/login');
      }
  }, [isLoggedIn]);
  return (
    /* 1. Conteneur principal plein écran avec image de fond */
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        color: '#f8fafc',
        backgroundImage: `linear-gradient(rgba(15,23,42,0.85), rgba(15,23,42,0.95)), url('/fond2.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* 2. Hero Section */}
      <Box
        component="section"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          px: 3,
          py: { xs: 10, md: 16 },
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.25rem', md: '3.75rem' },
              fontWeight: 900,
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              mb: 3,
            }}
          >
            Toute ton expérience gaming <br /> 
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #818cf8 0%, #c084fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              au même endroit
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1.125rem', md: '1.25rem' },
              color: '#94a3b8',
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto',
            }}
          >
            Suis tes statistiques, gère ta collection, découvre de nouvelles pépites et échange avec une communauté de passionnés.
          </Typography>
        </Container>
      </Box>

      {/* 3. Section Fonctionnalités */}
      <Container
        component="section"
        id="features"
        maxWidth="lg"
        sx={{ px: 3, py: 8 }}
      >
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '1.5rem', md: '1.875rem' },
            fontWeight: 800,
            textAlign: 'center',
            mb: 6,
          }}
        >
          Pourquoi rejoindre l'aventure ?
        </Typography>

        <Grid container spacing={4}>
          {/* Carte 1 : Bibliothèque */}
          <Grid size={{xs: 12 ,md: 6}}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                border: '1px solid #1e293b',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  borderColor: 'rgba(99, 102, 241, 0.5)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography variant="body1" sx={{ fontSize: '2.5rem', display: 'block', mb: 2 }}>
                🎮
              </Typography>
              <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 700, mb: 1, color: '#fff' }}>
                Bibliothèque Centralisée
              </Typography>
              <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>
                Rassemble tous tes jeux, tes plateformes et tes succès au même endroit sans prise de tête.
              </Typography>
            </Paper>
          </Grid>

          {/* Carte 2 : Avis & Critiques */}
          <Grid size={{xs: 12 ,md:6}} >
            <Paper
              elevation={0}
              sx={{
                p: 4,
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                border: '1px solid #1e293b',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  borderColor: 'rgba(99, 102, 241, 0.5)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography variant="body1" sx={{ fontSize: '2.5rem', display: 'block', mb: 2 }}>
                💬
              </Typography>
              <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 700, mb: 1, color: '#fff' }}>
                Avis & Critiques
              </Typography>
              <Typography variant="body2" sx={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>
                Partage tes évaluations, lis les retours de la communauté et déniche tes prochains coups de cœur.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}