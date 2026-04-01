import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

import formsPlugin from "@tailwindcss/forms";
import headlessuiPlugin from "@headlessui/tailwindcss";

const {
    default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.tsx",
        './src/**/*.{js,ts,jsx,tsx}',
        "./node_modules/react-tailwindcss-datepicker/dist/index.esm.{js,ts}",
    ],

    theme: {
        transparent: 'transparent',
        current: 'currentColor',
        fontSize: {
            xs: ["0.75rem", { lineHeight: "1rem" }],
            sm: ["0.875rem", { lineHeight: "1.5rem" }],
            base: ["1rem", { lineHeight: "1.75rem" }],
            lg: ["1.125rem", { lineHeight: "2rem" }],
            xl: ["1.25rem", { lineHeight: "2rem" }],
            "2xl": ["1.5rem", { lineHeight: "2rem" }],
            "3xl": ["2rem", { lineHeight: "2.5rem" }],
            "4xl": ["2.5rem", { lineHeight: "3.5rem" }],
            "5xl": ["3rem", { lineHeight: "3.5rem" }],
            "6xl": ["3.75rem", { lineHeight: "1" }],
            "7xl": ["4.5rem", { lineHeight: "1.1" }],
            "8xl": ["6rem", { lineHeight: "1" }],
            "9xl": ["8rem", { lineHeight: "1" }],
        },
        extend: {
            borderRadius: {
                "4xl": "2rem",
            },
            height: {
                'min-content': 'min-content',
              },
            fontFamily: {
                sans: ["Figtree", ...defaultTheme.fontFamily.sans],
                inter: ["Inter", "sans-serif"],
                "work-sans": ["Work Sans", "sans-serif"],
            },
            maxWidth: {
                "2xl": "40rem",
            },
            animation: {
                wiggle: "wiggle 1s cubic-bezier(0.25, 0.4, 0.55, 1.4)",
            },
            boxShadow: {
                input: `0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)`,
                logoSha: 'rgb(204, 219, 232) 5px 5px 6px 0px inset, rgba(255, 255, 255, 0.5) -3px -3px 6px 1px inset'
            },
            colors : {
                logo : '#013571',
                textColor : '#033AA9',
                customRed: 'rgb(250,0,0)',
                base : {
                    darkblue : '#033aa9',
                    gold : '#fcd116',
                    black : '#01091d',
                    white : '#ffffff'
                },
                shades : {
                    100 : '#022d82',
                    200 : '#02266f',
                    300 : '#021f5b',
                    400 : '#011641',
                    500 : '#010d27'
                },
                tints : {
                    100 : '#fbfcff',
                    200 : '#f1f6ff',
                    300 : '#e3ecff',
                    400 : '#d5e3fe',
                    500 : '#bad0fe'
                },
                error : {
                    100 : '#fef2f2',
                    200 : '#f1f6ff',
                    300 : '#f87171',
                    400 : '#dc2626',
                    500 : '#991b1b'
                },
                success : {
                    100 : '#ecfdf5',
                    200 : '#a7f3d0',
                    300 : '#34d399',
                    400 : '#059669',
                    500 : '#065f46'
                },
                neutralLight : {
                    100 : '#f7f8f9',
                    200 : '#e7eaee',
                    300 : '#d0d5dd',
                    400 : '#b8c0cc',
                    500 : '#a0abbb'
                },
                neutralDark : {
                    100 : '#64748b',
                    200 : '#4b5768',
                    300 : '#323a46',
                    400 : '#191d23',
                    500 : '#0d0f11'
                },
              },
                fontSize: {
                  'tremor-label': ['0.75rem', { lineHeight: '1rem' }],
                  'tremor-default': ['0.875rem', { lineHeight: '1.25rem' }],
                  'tremor-title': ['1.125rem', { lineHeight: '1.75rem' }],
                  'tremor-metric': ['1.875rem', { lineHeight: '2.25rem' }],
                },
                backgroundColor:{
                  buttonColor : '#033AA9',
                  base : {
                      darkblue : '#033aa9',
                      gold : '#fcd116',
                      black : '#01091d',
                      white : '#ffffff'
                  },
                  shades : {
                      100 : '#022d82',
                      200 : '#02266f',
                      300 : '#021f5b',
                      400 : '#011641',
                      500 : '#010d27'
                  },
                  tints : {
                      100 : '#fbfcff',
                      200 : '#f1f6ff',
                      300 : '#e3ecff',
                      400 : '#d5e3fe',
                      500 : '#bad0fe'
                  },
                  error : {
                      100 : '#fef2f2',
                      200 : '#f1f6ff',
                      300 : '#f87171',
                      400 : '#dc2626',
                      500 : '#991b1b'
                  },
                  success : {
                      100 : '#ecfdf5',
                      200 : '#a7f3d0',
                      300 : '#34d399',
                      400 : '#059669',
                      500 : '#065f46'
                  },
                  neutralLight : {
                      100 : '#f7f8f9',
                      200 : '#e7eaee',
                      300 : '#d0d5dd',
                      400 : '#b8c0cc',
                      500 : '#a0abbb'
                  },
                  neutralDark : {
                      100 : '#64748b',
                      200 : '#4b5768',
                      300 : '#323a46',
                      400 : '#191d23',
                      500 : '#0d0f11'
                  }
            },
            animation: {
                loader: 'loader 0.6s infinite alternate'
              },
            keyframes: {
              loader: {
                to: {
                  opacity: 0.5,
                  transform: 'translate3d(0, -.2rem, 0)'
                }
              }
            }
        },
    },

    plugins: [forms, formsPlugin, headlessuiPlugin, addVariablesForColors],
};

// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }) {
    let allColors = flattenColorPalette(theme("colors"));
    let newVars = Object.fromEntries(
        Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
    );

    addBase({
        ":root": newVars,
    });
}
