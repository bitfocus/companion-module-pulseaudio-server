import { percentToVolume, volumeToPercent } from 'pulseaudio-js'

// Pulse Audio True Maximum (+11 dB)
const MAX_VOLUME = 153
const MIN_VOLUME = 0

export function adjustedVolume(adjustmentPercentagePoints: number): (startingVolume: number) => number {
	return (startingVolume: number): number => {
		const currentPercentage = volumeToPercent(startingVolume)
		const adjustedPercentage = Math.max(
			MIN_VOLUME,
			Math.min(MAX_VOLUME, currentPercentage + adjustmentPercentagePoints),
		)
		return percentToVolume(adjustedPercentage)
	}
}
