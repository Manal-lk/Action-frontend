import { semanticTokens } from '@/theme/Colors';

/**
 * Helper function to flatten nested token objects and generate CSS variables
 * Converts semantic tokens to --chakra-colors-* CSS variables
 */
export function generateCssVariables(): Record<string, string> {
    const flatten = (obj: any, prefix = ''): Record<string, string> => {
        const result: Record<string, string> = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                const value = obj[key];
                const cssVarName = prefix ? `${prefix}-${key}` : key;
                
                // Check if it's a color token (has 'value' property with 'base' and '_dark')
                if (value && typeof value === 'object' && 'value' in value) {
                    const { base, _dark } = value.value;
                    result[`--chakra-colors-${cssVarName}`] = base || '';
                } else if (typeof value === 'string') {
                    result[`--chakra-colors-${cssVarName}`] = value;
                } else if (typeof value === 'object') {
                    Object.assign(result, flatten(value, cssVarName));
                }
            }
        }
        return result;
    };
    
    return flatten(semanticTokens);
}
