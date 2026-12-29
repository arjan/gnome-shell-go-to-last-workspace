import {defineConfig} from '@eslint/config-helpers';
import gnome from 'eslint-config-gnome';

export default defineConfig([
    gnome.configs.recommended,
    {
        languageOptions: {
            globals: {global: 'readonly'},
        },
        // This repository is formatted with Prettier, not in GNOME's style.
        rules: {
            'arrow-parens': 'off',
            'comma-dangle': 'off',
            'curly': 'off',
            'indent': 'off',
            'quotes': 'off',
        },
    },
]);
