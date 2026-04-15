import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';

// Preset personalizado para ERP taller mecánico
const ErpWorkshop = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#e8f1ff',
            100: '#d4e4ff',
            200: '#a8c9ff',
            300: '#7aadff',
            400: '#4b92ff',
            500: '#1e7bff',
            600: '#155fcc',
            700: '#10499e',
            800: '#0b3573',
            900: '#07234d'
        },
        surface: {
            0: '#ffffff',
            50: '#f7f8fb',
            100: '#eef1f6',
            200: '#dde3ec',
            300: '#c8cfdc',
            400: '#a3aebf',
            500: '#7f8ba0',
            600: '#647085',
            700: '#4e596d',
            800: '#364155',
            900: '#202a3c'
        },
        success: { 500: '#28c76f' },
        info: { 500: '#3b82f6' },
        warning: { 500: '#f59e0b' },
        danger: { 500: '#ef4444' }
    },
    tokens: {
        font: {
            family: "'Manrope', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
            size: {
                root: '16px'
            }
        },
        radius: {
            sm: '8px',
            md: '12px',
            lg: '16px',
            xl: '20px'
        },
        spacing: {
            0: '0px',
            1: '4px',
            2: '8px',
            3: '12px',
            4: '16px',
            5: '20px',
            6: '24px',
            7: '28px',
            8: '32px',
            9: '40px'
        },
        shadow: {
            1: '0 1px 2px rgba(0,0,0,0.04)',
            2: '0 4px 12px rgba(0,0,0,0.08)'
        }
    },
    surface: {
        secondary: '#0f172a'
    }
});

export default ErpWorkshop;
