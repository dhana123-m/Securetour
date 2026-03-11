/** @type {import('tailwindcss').Config} */

import containerQueries from '@tailwindcss/container-queries'
import typography from '@tailwindcss/typography'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.02em', fontWeight: '400' }],
        sm: ['0.875rem', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '400' }],
        base: ['1rem', { lineHeight: '1.5', letterSpacing: '0.025em', fontWeight: '400' }],
        lg: ['1.125rem', { lineHeight: '1.5', letterSpacing: '0.025em', fontWeight: '400' }],
        xl: ['1.25rem', { lineHeight: '1.6', letterSpacing: '0.03em', fontWeight: '400' }],
        '2xl': ['1.5rem', { lineHeight: '1.6', letterSpacing: '0.03em', fontWeight: '600' }],
        '3xl': ['1.875rem', { lineHeight: '1.6', letterSpacing: '0.03em', fontWeight: '600' }],
        '4xl': ['2.25rem', { lineHeight: '1.6', letterSpacing: '0.03em', fontWeight: '700' }],
        '5xl': ['3rem', { lineHeight: '1.2', letterSpacing: '0.02em', fontWeight: '700' }],
        '6xl': ['3.75rem', { lineHeight: '1.2', letterSpacing: '0.02em', fontWeight: '700' }],
        '7xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '0.01em', fontWeight: '700' }],
        '8xl': ['6rem', { lineHeight: '1.1', letterSpacing: '0em', fontWeight: '700' }],
        '9xl': ['8rem', { lineHeight: '1', letterSpacing: '0em', fontWeight: '700' }],
      },

      fontFamily: {
        heading: "playfair display",
        paragraph: "madefor-display"
      },

      colors: {
        // Dark mode (SecureTour theme)
        background: '#0F1419',
        foreground: '#E0E0E0',
        primary: '#00D9FF',
        'primary-foreground': '#FFFFFF',
        secondary: '#1A1F2E',
        'secondary-foreground': '#00D9FF',
        bordersubtle: '#2A2A3E',

        softaccent: '#00D9FF',

        buttonbackground: '#FF4444',
        buttonforeground: '#FFFFFF',

        destructive: '#FF4444',
        destructiveforeground: '#FFFFFF',

        // Dark system colors
        'dark-bg': '#0F1419',
        'dark-card': '#1A1F2E',
        'dark-border': '#2A2A3E',

        success: '#00D966',
        warning: '#FFB800',
        danger: '#FF4444',
        info: '#00D9FF',

        // Light dashboard mode
        'light-bg': '#F8F9FA',
        'light-card': '#FFFFFF',
        'light-border': '#E5E7EB',
        'light-text': '#1F2937',
        'light-text-secondary': '#6B7280',

        'light-info': '#0EA5E9',
        'light-success': '#10B981',
        'light-warning': '#F59E0B',
        'light-danger': '#EF4444',
      }
    }
  },

  future: {
    hoverOnlyWhenSupported: true,
  },

  plugins: [containerQueries, typography]
}