import designConfig from '../Design.json';

export const designSystem = designConfig.designSystem;

export const theme = designSystem.theme;
export const typography = designSystem.typography;
export const components = designSystem.components;
export const icons = designSystem.icons;
export const animations = designSystem.animations;
export const spacing = designSystem.spacing;
export const layout = designSystem.layout;

// Helper function to get CSS custom properties
export const getCSSVariables = () => {
  return {
    '--font-family': theme.fontFamily,
    '--font-weight-heading': theme.fontWeight.heading,
    '--font-weight-subheading': theme.fontWeight.subheading,
    '--font-weight-body': theme.fontWeight.body,
    '--border-radius': theme.borderRadius,
    '--box-shadow': theme.boxShadow,
    '--spacing-small': spacing.small,
    '--spacing-medium': spacing.medium,
    '--spacing-large': spacing.large,
    '--container-max-width': layout.containerMaxWidth,
  };
}; 