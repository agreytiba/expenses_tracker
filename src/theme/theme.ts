import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F7F9FC', // Very light blue-grey, easier on the eyes than pure white but very light
    surface: '#FFFFFF',
    primary: '#005feeff', // Keep default or change if needed
    secondary: '#da7d03ff',
  },
};
