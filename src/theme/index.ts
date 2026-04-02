import {createSystem, defaultConfig, defineConfig} from '@chakra-ui/react';
import {semanticTokens} from "theme/Colors";
import {globalCss} from "theme/GlobalCss";
import {fontSizes, fontWeights, lineHeights, typefaces} from "theme/Fonts";

const config = defineConfig({
    theme: {
        tokens: {
            fonts: typefaces,
            fontSizes: fontSizes,
            fontWeights: fontWeights,
            lineHeights: lineHeights,
            sizes: {
                shareBoardComboboxDropdown: { value: '300px' },
            },
        },
        semanticTokens: {
            colors: semanticTokens,
        },
    },

    globalCss: globalCss,
});

export default createSystem(defaultConfig, config);