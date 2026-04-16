import React from 'react';
import { render } from 'ink';
import PaletteView from '../components/PaletteView.tsx';
import { ColorFormat } from '../interfaces/enums/ColorFormat.ts';
import type { ICommand } from '../interfaces/ICommand.ts';

/**
 * Flags for the ui:palette command
 */
export interface IPaletteFlags {
  base: string;
  format: ColorFormat;
}

/**
 * Command to preview Tailwind-like color palettes
 */
export class PaletteCommand implements ICommand<IPaletteFlags> {
  name = 'ui:palette';
  description = 'Generates and previews a color palette (50-950)';
  usage = 'cli ui:palette --base #3b82f6 --format hex';

  flags = {
    base: {
      type: 'string' as const,
      shortFlag: 'b',
      default: '#3b82f6'
    },
    format: {
      type: 'string' as const,
      shortFlag: 'f',
      default: ColorFormat.HEX
    }
  };

  run(flags: IPaletteFlags) {
    const SHADE_NUMBERS: Array<number> = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    const LIGHTNESS_SCALE: Array<number> = [
      0.9778, 0.9356, 0.8811, 0.8267, 0.7422, 0.6478, 0.5733, 0.4689, 0.3944, 0.32, 0.2378,
    ] as const
    const CHROMA_JITTER: Array<number> = [
      0.0108, 0.0321, 0.0609, 0.0908, 0.1398, 0.1472, 0.1299, 0.1067, 0.0898, 0.0726, 0.054,
    ] as const



    render(<PaletteView baseColor={flags.base} shades={SHADE_NUMBERS} />);
  }
}
