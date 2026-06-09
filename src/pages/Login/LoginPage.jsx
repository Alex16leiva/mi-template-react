import { Box, Button, CircularProgress, Divider, IconButton, InputAdornment, Paper, TextField, Typography } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { RestClient } from '../../services/RestClient';
import { login } from '../../features/auth/authSlice';
import { useDispatch } from 'react-redux';

export const LoginPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [form, setForm] = useState({ usuarioId: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (!form.usuarioId || !form.password) {
            setLoading(false);
            toast.warning('Please enter a valid username and password.');
            return;
        }
        const lastPath = localStorage.getItem('lastPath') || '/';
        RestClient.GetTokenAuthentication('user/login', 
            { usuarioId: form.usuarioId, password: form.password })
            .then((response) => {
                setLoading(false);
                
                console.log(response);
                

                if (response && response.error) {
                    return;
                }

                if (!response.usuarioAutenticado) {
                    console.log('Aqui');
                    
                    return;
                }

                sessionStorage.access_token = response.token;
                const requestUserInfo = {
                    usuarioId: response.usuarioId,
                };

                sessionStorage.usuarioId = response.usuarioId;
                sessionStorage.requestUserInfo = JSON.stringify(requestUserInfo);
                dispatch(login(response));
                navigate(lastPath, { replace: true });
            })
    };
  return (
    <Paper
      elevation={24}
      sx={{
        width: '100%',
        maxWidth: 420,
        borderRadius: 3,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1565C0 0%, #0d47a1 60%, #00695C 100%)',
          px: 4, py: 4,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid rgba(255,255,255,0.3)',
          }}
        >
          <LockOutlinedIcon sx={{ color: '#fff', fontSize: 30 }} />
        </Box>
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, textAlign: 'center' }}>
          Enterprise App
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', textAlign: 'center' }}>
          Ingresa tus credenciales para continuar
        </Typography>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
       
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            fullWidth
            name="usuarioId"
            label="Usuario"
            value={form.usuarioId}
            onChange={handleChange}
            disabled={loading}
            inputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlinedIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            name="password"
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            disabled={loading}
            inputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlinedIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((p) => !p)} edge="end" size="small">
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              mt: 1,
              py: 1.5,
              background: 'linear-gradient(135deg, #1565C0, #00897B)',
              fontSize: 15,
              '&:hover': { background: 'linear-gradient(135deg, #0d47a1, #00695C)' },
            }}
          >
            {loading ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={18} sx={{ color: 'rgba(255,255,255,0.8)' }} />
                Iniciando sesión...
              </Box>
            ) : (
              'Iniciar sesión'
            )}
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
          Enterprise App &copy; {new Date().getFullYear()}
        </Typography>
      </Box>
    </Paper>
  );
}
