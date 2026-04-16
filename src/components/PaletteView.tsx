import React from 'react';
import { Box, Text } from 'ink';

interface Props { baseColor: string; shades: number[]; }

/**
 * Renders a color palette in the terminal
 * @param {Props} props - Base color and shade numeric values
 */
export default function PaletteView({ baseColor, shades }: Props) {
  return (
    <Box flexDirection="column" marginTop={1}>
      <Text bold underline color="cyan">Generated Tailwind Palette for: {baseColor}</Text>
      <Box flexDirection="row" marginTop={1}>
        {shades.map((shade) => (
          <Box key={shade} flexDirection="column" alignItems="center" marginRight={1}>
            {/* Bloque de color usando ANSI o estilos de Ink */}
            <Box width={6} height={2} backgroundColor={baseColor} />
            <Text>{shade}</Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

