import { CHROMA_JITTER, LIGHTNESS_SCALE, SHADE_NUMBERS } from '~/constants'
import { hexToOklch } from '../hexToOklch'
import { clampChromaToGamut } from '../clampChromaToGamut'
import { formatOklch } from '../formatOklch'
import { oklchToHex } from '../oklchToHex'

/**
 * Generates a Tailwind color scale from a base color
 * @param {string} hex - Base HEX color
 * @param {number|null} chromaOverride - Optional chroma override
 * @param {number|null} hueOverride - Optional hue override
 * @param {number|null} lightnessOverride - Optional lightness override (0-1)
 * @returns {Array<{shade: number | undefined, oklch: {L: number, C: number, H: number}, css: string}>}
 */
export function generateScale(
  hex: string | null = null,
  chromaOverride: number | null = null,
  hueOverride: number | null = null,
  lightnessOverride: number | null = null,
): Array<{
  shade: number
  oklch: { L: number | undefined; C: number; H: number }
  css: string
  hex: string
}> {
  const base = hex ? hexToOklch(hex) : null
  const baseC = chromaOverride !== null ? chromaOverride : (base?.C ?? 0.2)
  const baseH = hueOverride !== null ? hueOverride : (base?.H ?? 0)

  // Use lightness override as direct factor (1.0 = no change)
  const lightnessFactor = lightnessOverride ?? 1

  return SHADE_NUMBERS.map((shade, index) => {
    // Apply lightness scale with optional override factor
    // For values > 1, we shift the curve; for < 1, we compress it
    let L = LIGHTNESS_SCALE[index]!
    if (lightnessFactor !== 1) {
      // Shift all values by the factor proportionally
      const shift = (lightnessFactor - 1) * 0.5
      L = Math.max(0, Math.min(1, L + shift))
    }

    // Apply chroma jitter
    let C = baseC * CHROMA_JITTER[index]!

    // Use the hue
    const H = baseH

    // Clamp chroma to gamut
    C = clampChromaToGamut(L!, C, H)

    const oklch = { L, C, H }

    return {
      shade,
      oklch,
      css: formatOklch(oklch),
      hex: oklchToHex(oklch),
    }
  })
}
